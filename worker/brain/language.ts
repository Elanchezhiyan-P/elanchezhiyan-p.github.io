/** Which language a visitor's message is in. The Worker and the chat window both use it. */
export type ChatLanguage = "ta" | "thanglish" | "en";

// Everyday Tamil words as typed in English letters; none of them is an English word.
const THANGLISH =
  /\b(enna|epdi|eppadi|evlo|irukk?a|irukku|iruku|theriyuma|theriyum|sollunga|sollu|pathi|patri|panna|pannunga|pannraru|pannuvaru|pannirukaru|kudunga|venum|venuma|mudiyuma|avaru|avaroda|avar|unga|enakku|inga|ille|illa|aama|yaaru|enga|eppo|yen|romba|nalla|vela|velai)\b/i;

export const detectLanguage = (text: string): ChatLanguage => {
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  return THANGLISH.test(text) ? "thanglish" : "en";
};
