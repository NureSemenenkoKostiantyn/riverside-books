import faqs from "../data/faqs.json" with { type: "json" };
import embeddedFaqs from "../data/faqs-embeddings.json" with { type: "json" };

import { FAQ, EmbeddedFAQ } from "../types/FAQ.js";

export class FAQService {
  getAll(): FAQ[] {
    return faqs as FAQ[];
  }

  getEmbedded(): EmbeddedFAQ[] {
    return embeddedFaqs as EmbeddedFAQ[];
  }
}
