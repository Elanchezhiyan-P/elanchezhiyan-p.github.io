/** Questions Brain offers to answer: opening ones for the page being read, then follow-ups. */
import { caseStudies } from "@/data/caseStudies";
import { detectLanguage, type ChatLanguage } from "../../worker/brain/language";

const PAGES: [RegExp, string[]][] = [
  [/^\/projects\/?$/, ["Which projects used Azure?", "Show me a healthcare project", "Show me an AI project"]],
  [/^\/services/, ["Which services does Elan offer?", "Can Elan modernise an old .NET app?", "Is Elan open to freelance work?"]],
  [/^\/certifications/, ["Which certifications does Elan have?", "Is Elan good at Azure?", "What does Elan do?"]],
  [/^\/about/, ["How much experience does Elan have?", "What are Elan's main skills?", "Is Elan open to freelance work?"]],
];

const DEFAULTS = ["What does Elan do?", "Show me a healthcare project", "Is Elan open to freelance work?"];

export const openingSuggestions = (pathname: string): string[] => {
  const slug = /^\/projects\/([\w-]+)/.exec(pathname)?.[1];
  const study = caseStudies.find((item) => item.slug === slug);
  if (study) {
    return [
      `What problem did ${study.name} solve?`,
      `What was Elan's role on ${study.name}?`,
      `Which stack does ${study.name} use?`,
    ];
  }
  return PAGES.find(([page]) => page.test(pathname))?.[1] ?? DEFAULTS;
};

// The Thanglish wordings each keep a word that detectLanguage recognises, so the reply matches.
const FOLLOW_UPS: Record<string, Record<ChatLanguage, string>> = {
  azure: {
    en: "Which projects used Azure?",
    thanglish: "Azure use panna projects enna?",
    ta: "Azure பயன்படுத்திய projects எவை?",
  },
  experience: {
    en: "How much experience does Elan have?",
    thanglish: "Elan ku evlo experience irukku?",
    ta: "எலனுக்கு எவ்வளவு அனுபவம் உள்ளது?",
  },
  ai: {
    en: "Show me an AI project",
    thanglish: "AI project pathi sollunga",
    ta: "AI project ஒன்று சொல்லுங்கள்",
  },
  healthcare: {
    en: "Show me a healthcare project",
    thanglish: "Healthcare project pathi sollunga",
    ta: "Healthcare project ஒன்று சொல்லுங்கள்",
  },
  services: {
    en: "What services does Elan offer?",
    thanglish: "Elan enna services pannuvaru?",
    ta: "எலன் என்ன services வழங்குகிறார்?",
  },
  freelance: {
    en: "Is Elan open to freelance work?",
    thanglish: "Elan freelance work panna mudiyuma?",
    ta: "எலன் freelance வேலை செய்வாரா?",
  },
};

const TOPICS: [RegExp, string[]][] = [
  [/azure|cloud|அஸூர்/i, ["azure", "experience", "services"]],
  [/health|clinic|patient|மருத்துவ/i, ["ai", "azure", "freelance"]],
  [/\bai\b|chatbot|document/i, ["healthcare", "services", "freelance"]],
  [/freelance|hire|available|service|வேலை/i, ["services", "freelance", "experience"]],
  [/project|case stud/i, ["ai", "healthcare", "azure"]],
];

const same = (a: string, b: string) => a.toLowerCase().replace(/\W/g, "") === b.toLowerCase().replace(/\W/g, "");

/** Up to two further questions, in the visitor's language, that they have not asked yet. */
export const followUps = (question: string, reply: string, asked: string[]): string[] => {
  // Brain asked something back: the visitor should answer that first.
  if (reply.trim().endsWith("?")) return [];
  const language = detectLanguage(question);
  const ids =
    TOPICS.find(([topic]) => topic.test(question))?.[1] ??
    TOPICS.find(([topic]) => topic.test(reply))?.[1] ??
    ["experience", "services", "freelance"];
  return ids
    .map((id) => FOLLOW_UPS[id][language])
    .filter((text) => !asked.some((earlier) => same(earlier, text)))
    .slice(0, 2);
};
