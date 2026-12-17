/**
 * Fixed-scope offers. Single source of truth for the /services page and the
 * calls-to-action at the end of blog posts.
 *
 * NOTE: no prices are listed on purpose — add a `price` string here once you
 * have decided on them and the Services page will render it.
 *
 * ORDER MATTERS for `offerForPost`: the first offer whose keywords match a
 * post wins, so keep specific offers ahead of broad ones.
 */
export type OfferId =
  | "performance-audit"
  | "azure-security"
  | "azure-cloud"
  | "healthcare-integration"
  | "code-review"
  | "api-integration"
  | "react-web"
  | "react-native";

export type OfferCategory = "azure" | "backend" | "frontend";

export interface Offer {
  id: OfferId;
  category: OfferCategory;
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
    category: "backend",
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
    id: "azure-security",
    category: "azure",
    name: "Azure Security & Private Networking Review",
    tagline:
      "Find what is publicly exposed in your Azure setup, and lock it down with private endpoints and least-privilege access.",
    duration: "1–2 weeks, fixed scope",
    forWho:
      "Teams running App Service, Azure SQL or Storage that are reachable from the public internet, or preparing for a security or compliance review.",
    deliverables: [
      "Review of what is exposed: public endpoints, firewall rules, open ports and storage access",
      "Private networking plan: VNet integration, private endpoints and private DNS for your data services",
      "Identity and secrets review: managed identities, Key Vault, Azure AD roles and RBAC",
      "Prioritised findings with fixes ranked by risk and effort",
      "Hardening changes applied, or step-by-step instructions your team can follow",
    ],
    outcome:
      "Builds on my work running .NET services on Azure with Azure SQL, storage and Azure AD.",
    keywords: [
      "security",
      "private endpoint",
      "private link",
      "vnet",
      "key vault",
      "managed identity",
      "firewall",
      "rbac",
      "network",
    ],
  },
  {
    id: "azure-cloud",
    category: "azure",
    name: "Azure Cloud Build & Deployment",
    tagline:
      "Get an application running reliably on Azure, with a repeatable deployment pipeline.",
    duration: "1–3 weeks, fixed scope",
    forWho:
      "Teams moving an app to Azure, or running one there without a clean deployment, configuration or storage setup.",
    deliverables: [
      "Architecture review and a written plan for Azure App Service, Azure SQL and storage (Blob or Table)",
      "Environment setup with secure configuration and secrets handling",
      "CI/CD pipeline (for example GitHub Actions) with Docker where it fits",
      "Azure AD sign-in or Cosmos DB integration, if your scope needs it",
      "Deployment notes and a handover walkthrough with your team",
    ],
    outcome:
      "Builds on my day-to-day work designing and running .NET services on Azure.",
    keywords: [
      "azure",
      "cloud",
      "deploy",
      "app service",
      "ci/cd",
      "devops",
      "docker",
      "cosmos",
      "storage",
    ],
  },
  {
    id: "healthcare-integration",
    category: "backend",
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
  {
    id: "code-review",
    category: "backend",
    name: "Code & Architecture Review",
    tagline:
      "An independent review of your codebase and system design, with a prioritised list of risks and fixes.",
    duration: "3–7 days, fixed scope",
    forWho:
      "Teams about to scale, hand over or inherit a codebase, or who want a second opinion before a big change. Covers .NET, Node.js, PHP and React.",
    deliverables: [
      "Code review of the areas you choose: structure, readability, error handling, tests and security basics",
      "Architecture review: how the parts fit together, where it will break as you grow",
      "Written report with findings ranked by impact and effort",
      "A walkthrough call to discuss the findings and next steps",
    ],
    outcome:
      "A low-commitment way to start: a clear picture of where you stand, before you decide what to fix.",
    keywords: [
      "review",
      "architecture",
      "refactor",
      "clean code",
      "best practices",
      "design pattern",
      "solid",
    ],
  },
  {
    id: "api-integration",
    category: "backend",
    name: "API & Integration Sprint",
    tagline:
      "Build or fix the API and third-party integrations your product depends on, in .NET, Node.js or PHP.",
    duration: "1–3 weeks, fixed scope",
    forWho:
      "Teams that need a reliable API, a CRM or payment integration, or webhooks delivered without a long engagement.",
    deliverables: [
      "Scoping call and written spec with acceptance criteria",
      "API or integration built in .NET, Node.js or PHP, with error handling and retries",
      "CRM, payment, messaging or webhook connections, as scoped",
      "Tests, documentation and handover notes",
    ],
    outcome:
      "Builds on API and integration work across stacks: a multi-tenant Node.js (NestJS) invoicing API for InvoicePilot, a PHP site for Anjaneya, and .NET integrations.",
    keywords: [
      "api",
      "integration",
      "webhook",
      "crm",
      "rest",
      "node",
      "php",
      "payment",
    ],
  },
  {
    id: "react-native",
    category: "frontend",
    name: "React Native Mobile App Support",
    tagline:
      "Build features, fix bugs and prepare releases for your React Native app on iOS and Android.",
    duration: "2–4 weeks, fixed scope",
    forWho:
      "Teams with a React Native app that needs new screens, API integration, bug fixes or help getting a release out.",
    deliverables: [
      "Scoping call and written spec with acceptance criteria",
      "Feature or screen work, API integration and bug fixes, as scoped",
      "Performance and stability pass on the slowest or crashiest screens",
      "Release preparation notes for the App Store and Google Play",
    ],
    outcome:
      "Builds on my work on the TeleMEDix React Native mobile app, backed by .NET and Azure services.",
    keywords: ["react native", "mobile", "android", "ios", "expo"],
  },
  {
    id: "react-web",
    category: "frontend",
    name: "React App Fixes & Optimisation",
    tagline:
      "Fix slow pages, state bugs and messy components in your React app, and make it faster to ship.",
    duration: "1–2 weeks, fixed scope",
    forWho:
      "Teams with a React app that feels slow, has tricky bugs, or has become hard to change.",
    deliverables: [
      "Audit of rendering performance, bundle size and Lighthouse scores",
      "Fixes for state, effect and data-fetching bugs",
      "Component and folder cleanup so the code is easier to extend",
      "Accessibility and responsive-layout fixes, as scoped",
      "Before/after measurements and a short walkthrough",
    ],
    outcome:
      "Builds on my work building and tuning React frontends, including this site's Lighthouse and accessibility work.",
    keywords: [
      "react",
      "hook",
      "render",
      "frontend",
      "lighthouse",
      "accessibility",
      "vite",
      "typescript",
    ],
  },
];

export const offerCategories: {
  id: OfferCategory;
  title: string;
  blurb: string;
}[] = [
  {
    id: "azure",
    title: "Azure & Cloud",
    blurb: "Secure, private and repeatable cloud setups on Azure.",
  },
  {
    id: "backend",
    title: "Backend, Integration & Code Quality",
    blurb: "APIs, integrations, performance and independent reviews.",
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    blurb: "React web apps and React Native mobile apps.",
  },
];

export const offerForPost = (title: string, tags: string[]): Offer => {
  const haystack = `${title} ${tags.join(" ")}`.toLowerCase();
  return (
    offers.find((o) => o.keywords.some((k) => haystack.includes(k))) ??
    offers[0]
  );
};
