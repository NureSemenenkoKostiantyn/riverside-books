import { EmbeddedFAQ } from "../types/FAQ.js";

export class VectorStore {
  constructor(private readonly items: EmbeddedFAQ[]) {}

  search(queryEmbedding: number[]): { faq: EmbeddedFAQ | null; score: number } {
    let bestMatch: EmbeddedFAQ | null = null;
    let bestScore = -1;

    for (const item of this.items) {
      const questionScore = this.cosineSimilarity(
        queryEmbedding,
        item.embeddingQuestion,
      );
      const answerScore = this.cosineSimilarity(
        queryEmbedding,
        item.embeddingAnswer,
      );

      // Match against both the stored question and answer, then keep the stronger signal.
      const score = Math.max(answerScore, questionScore);

      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    return {
      faq: bestMatch,
      score: bestScore,
    };
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) {
      throw new Error("Embedding vectors must have the same length.");
    }

    let dot = 0;
    let magA = 0;
    let magB = 0;

    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      magA += a[i] * a[i];
      magB += b[i] * b[i];
    }

    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
  }
}
