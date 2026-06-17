export type FAQ = {
  id: number;
  question: string;
  answer: string;
};

export type EmbeddedFAQ = FAQ & {
  embeddingAnswer: number[];
  embeddingQuestion: number[];
};
