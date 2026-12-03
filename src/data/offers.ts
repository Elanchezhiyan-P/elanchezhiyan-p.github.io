/**
 * Fixed-scope offers. Single source of truth for the /services page and the
 * calls-to-action at the end of blog posts.
 *
 * NOTE: no prices are listed on purpose — add a `price` string here once you
 * have decided on them and the Services page will render it.
 */
export interface Offer {
  id: "performance-audit" | "healthcare-integration";
  name: string;
  tagline: string;
  duration: string;
  price?: string;
  forWho: string;
  deliverables: string[];
  outcome: string;
  /** Lower-case words; a blog post whose title/tags contain one maps to this offer. */
  keywords: string[];
}

export const offers: Offer[] = [
  {
    id: "performance-audit",
    name: ".NET Performance Audit",
    tagline:
      "Find what is making your .NET API or database slow, and get a prioritised fix list.",
    duration: "1–2 weeks, fixed scope",
    forWho:
      "Teams with a slow API, a memory leak, or a database that struggles under write load.",
    deliverables: [
      "Profiling of your slowest endpoints and queries (traces, query plans, memory snapshots)",
      "Root-cause report ranked by impact vs. effort",
      "Fixes for the top issues implemented, or a ready-to-ship change list",
      "Before/after measurements so the gain is provable",
      "A short walkthrough call with your team",
    ],
    outcome:
      "The same kind of work behind my write-ups on cutting an API from 8 seconds to 200 ms, tracking down a production memory leak, and sustaining 50,000 inserts a minute.",
    keywords: [
      "performance",
      "memory",
      "leak",
      "ef core",
      "query",
      "async",
      "insert",
      "database",
      "latency",
      "200ms",
      "new relic",
      "logging",
    ],
  },
  {
    id: "healthcare-integration",
    name: "Healthcare .NET Integration Sprint",
    tagline:
      "A scoped build or integration for a healthcare product on .NET and Azure.",
    duration: "2–4 weeks, fixed scope",
    forWho:
      "Healthcare product teams that need a reliable integration, document workflow or API delivered without a long engagement.",
    deliverables: [
      "Scoping call and written spec with acceptance criteria",
      "Implementation in .NET / Azure with tests and documentation",
      "Clinical document / PDF generation or system integration, as scoped",
      "Deployment and handover notes",
    ],
    outcome:
      "Builds on my experience shipping telehealth and clinical-document systems.",
    keywords: ["healthcare", "clinical", "pdf", "telehealth", "hl7", "fhir"],
  },
];

export const offerForPost = (title: string, tags: string[]): Offer => {
  const haystack = `${title} ${tags.join(" ")}`.toLowerCase();
  return (
    offers.find((o) => o.keywords.some((k) => haystack.includes(k))) ??
    offers[0]
  );
};
