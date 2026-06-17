import "dotenv/config";

import readline from "node:readline/promises";
import { OpenAIEmbeddingProvider } from "./providers/OpenAIEmbeddingProvider.js";
import { ChatbotService } from "./services/ChatBotService.js";
import { VectorStore } from "./services/VectorStore.js";
import { FAQService } from "./services/FAQService.js";

async function main() {
  const vectorStore = new VectorStore(new FAQService().getEmbedded());
  const chatBotService = new ChatbotService(
    new OpenAIEmbeddingProvider(),
    vectorStore,
  );
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Riverside Books Chatbot");
  console.log("Type your question or 'exit' to quit.\n");

  while (true) {
    const question = await rl.question("> ");

    if (question.trim().toLowerCase() === "exit") {
      break;
    }

    try {
      const answer = await chatBotService.answer(question);
      console.log(`${answer}\n`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown application error";

      console.error(`Could not answer that question: ${message}\n`);
    }
  }

  rl.close();
}

main().catch((error) => {
  console.error("Application failed:", error);
  process.exit(1);
});
