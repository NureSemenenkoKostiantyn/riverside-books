import "dotenv/config";

import { writeFile } from "node:fs/promises";

import { FAQService } from "../services/FAQService.js";
import { OpenAIEmbeddingProvider } from "../providers/OpenAIEmbeddingProvider.js";

async function main() {
  const faqService = new FAQService();
  const embeddingProvider = new OpenAIEmbeddingProvider();

  const faqs = faqService.getAll();

  const embeddedFaqs = await Promise.all(
    faqs.map(async (faq) => ({
      ...faq,
      embeddingQuestion: await embeddingProvider.embed(`${faq.question}`),
      embeddingAnswer: await embeddingProvider.embed(`${faq.answer}`),
    })),
  );

  await writeFile(
    "src/data/faqs-embeddings.json",
    JSON.stringify(embeddedFaqs, null, 2),
  );

  console.log(`Indexed ${embeddedFaqs.length} FAQ entries`);
}

main().catch((error) => {
  const message =
    error instanceof Error ? error.message : "Unknown indexing error";

  console.error(`Indexing failed: ${message}`);
  process.exit(1);
});
