import type { OfferId } from "@/data/offers";
import testimonials from "@/data/testimonials.json";

/**
 * One sentence from a review, shown beside the work it speaks to. Each sentence
 * is copied word for word from testimonials.json (scripts/check-site.mjs checks
 * this), and nothing is shown where no review fits.
 */
const SENTENCES = {
  anjaneyas: { id: 1, text: "The website is user-friendly, informative, and perfectly reflects the nature of our services." },
  dotnet: { id: 2, text: "I recommend Elanchezhiyan for his exceptional skills in .NET development." },
  scale: { id: 3, text: "Elanchezhiyan's ability to architect scalable solutions is remarkable." },
  complexity: { id: 4, text: "His ability to turn complex requirements into elegant solutions in .NET was invaluable." },
  architecture: { id: 6, text: "His deep understanding of the .NET ecosystem, combined with strong architectural thinking, consistently drives the delivery of scalable, high-quality solutions." },
  mentoring: { id: 7, text: "His ability to guide the team, share knowledge, and approach challenges with a practical mindset made a significant difference in my professional growth." },
};
type SentenceKey = keyof typeof SENTENCES;

const BY_OFFER: Partial<Record<OfferId, SentenceKey>> = {
  "performance-audit": "scale",
  "azure-cloud": "architecture",
  "code-review": "architecture",
  "legacy-modernisation": "dotnet",
  "api-integration": "scale",
  "healthcare-integration": "complexity",
};
const BY_PROJECT: Record<string, SentenceKey> = {
  "anjaneyas-associates": "anjaneyas",
  // Matched to the project each person worked on.
  scantron: "architecture",
  ghl: "scale",
  telemedix: "mentoring",
};

export interface Sentence {
  text: string;
  name: string;
  role: string;
  avatar?: string;
}

const find = (key?: SentenceKey): Sentence | undefined => {
  if (!key) return undefined;
  const { id, text } = SENTENCES[key];
  const { name, role, company, avatar } = testimonials.find((t) => t.id === id)!;
  return {
    text,
    name,
    role: role.includes(company) ? role : `${role}, ${company}`,
    // Only photos supplied by the reviewer are shown.
    avatar: avatar.startsWith("/") ? avatar : undefined,
  };
};

export const sentenceForOffer = (id: OfferId) => find(BY_OFFER[id]);
export const sentenceForProject = (id: string) => find(BY_PROJECT[id]);
export const allSentences = Object.values(SENTENCES);
