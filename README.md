# Riverside Books Chatbot

A simple command-line chatbot for Riverside Books built with Node.js and TypeScript.

The bot answers user questions using the provided FAQ data and semantic search with OpenAI embeddings.

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_api_key
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
```

Generate FAQ embeddings:

```bash
npm run index
```

Run the chatbot:

```bash
npm run dev
```

Or build and run:

```bash
npm run build
npm start
```

Type `exit` to quit the chatbot.

## Approach

I chose an embeddings-based semantic search approach.

Each FAQ question and answer is converted into an embedding vector using the OpenAI API. These generated embeddings are stored in a local JSON file. When a user asks a question, the chatbot generates an embedding for the user query and compares it with the stored FAQ embeddings using cosine similarity.

For this task, the number of FAQ entries is small, and the project is intended to be completed quickly, so storing the indexed data in a JSON file is a simple and practical solution. It keeps the implementation lightweight and easy to review.

For a larger production project, I would use a dedicated vector database such as Pinecone, Weaviate, Qdrant, or PostgreSQL with pgvector instead of JSON storage. I would also move embedding generation into a more robust indexing pipeline, especially if the FAQ data changed often or needed to be processed in larger batches.

## Why Embeddings Instead of an LLM

I chose embeddings instead of sending every question directly to an LLM because this task is mainly about matching a user question to an existing FAQ answer.

Embeddings are cheaper, faster, and more predictable for this use case. They also reduce hallucination risk because the chatbot only returns answers that already exist in the FAQ data, rather than generating new information.

An LLM-based solution could be more flexible, but it would also be more expensive and less deterministic. Since the requirement is to return predefined FAQ answers, embeddings are a better fit for this small chatbot.

## No Match Handling

The chatbot uses a confidence threshold.

If the best similarity score is below the threshold, the chatbot does not return the matched FAQ answer. Instead, it returns:

```text
Sorry, I don't know that one - please ask a member of staff.
```

This helps avoid confidently returning an incorrect answer when the user asks something unrelated or when the match is too weak.

## Trade-offs

### Pros

* Handles different user phrasings better than keyword matching.
* Lower hallucination risk than an LLM-generated answer.
* Simple and suitable for a small FAQ dataset.
* Indexed FAQ embeddings can be reused after generation.
* Easy to understand and review for a short technical task.

### Cons

* Requires OpenAI API access.
* Adds a small cost per user query.
* Depends on a confidence threshold that may need tuning.
* JSON storage is not suitable for large datasets.
* In-memory search would not scale well for a large production system.

## Future Improvements

One improvement would be to generate additional alternative questions for each FAQ entry using an LLM. For example, each FAQ could have around five semantically similar question variants. These variants could also be embedded and included in the search index, which would improve coverage and make the chatbot more likely to match different user phrasings correctly.

Another possible improvement would be a retrieval-augmented approach. The embeddings search could first retrieve the top 3–5 most relevant FAQ entries, and then an LLM could choose the best answer or generate a response based only on those results. However, this is not the approach I used because the task asks the chatbot to return existing FAQ answers rather than generate new ones.
