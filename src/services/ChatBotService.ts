import { VectorStore } from "./VectorStore.js";
import { OpenAIEmbeddingProvider } from "../providers/OpenAIEmbeddingProvider.js";

export class ChatbotService {
  private readonly confidenceThreshold = 0.6;

  constructor(
    private readonly embeddingProvider: OpenAIEmbeddingProvider,
    private readonly vectorStore: VectorStore,
  ) {}

  async answer(question: string): Promise<string> {
    const embedding = await this.embeddingProvider.embed(question);

    const result = this.vectorStore.search(embedding);

    if (!result.faq || result.score < this.confidenceThreshold) {
      return "Sorry, I don't know that one - please ask a member of staff.";
    }

    return result.faq.answer;
  }
}
