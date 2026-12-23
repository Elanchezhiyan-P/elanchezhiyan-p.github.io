import type { OfferId } from "@/data/offers";

/**
 * Case studies, served at /projects/<slug>/. Every fact and figure comes from
 * the published resume (public/resume) or projects.json: keep them in step, and
 * do not add numbers that neither of them has.
 */
export interface CaseStudy {
  slug: string;
  /** Matches an id in projects.json. */
  projectId: string;
  name: string;
  headline: string;
  summary: string;
  seo: { title: string; description: string };
  role: string;
  /** Drawing from ExpertiseScene. */
  scene: string;
  /** What the system had to do before the work could be called done. */
  need: string[];
  /** The path one piece of work takes through the system. */
  flow: { title: string; detail: string }[];
  decisions: { title: string; detail: string }[];
  /** `value` is short enough to set large: a figure, or a plain word. */
  results: { value: string; detail: string }[];
  stack: string[];
  offer: OfferId;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "scantron",
    projectId: "scantron",
    name: "Scantron",
    headline: "Scoring 10,000+ assessments a month, with reports ready in minutes",
    summary:
      "An assessment, survey and data capture platform. I worked on how submissions are scored, how paper forms become data, and how results reach reports.",
    seo: {
      title: "Scantron Case Study - Event-Driven Scoring on Azure | Elanchezhiyan P",
      description:
        "How an assessment platform scores 10,000+ submissions a month with .NET, Azure Service Bus and Container Apps, and cut report preparation from 2 hours to under 15 minutes.",
    },
    role: "Design and development, .NET and Azure",
    scene: "scantron",
    need: [
      "Score more than 10,000 submissions a month, with room to grow.",
      "Turn scanned forms into data that can be searched and reported on.",
      "Shorten report preparation, which took about 2 hours.",
      "Release new versions with less downtime.",
    ],
    flow: [
      { title: "Submission", detail: "An assessment or scanned form arrives" },
      { title: "Service Bus", detail: "It joins a queue" },
      { title: "Functions and Container Apps", detail: "Scoring runs, and capacity scales automatically" },
      { title: "Azure SQL", detail: "Results are stored" },
      { title: "Power BI", detail: "Reports are ready to read" },
    ],
    decisions: [
      {
        title: "Accept first, score after",
        detail:
          "Submissions go onto Azure Service Bus and are scored in the background by Azure Functions and Container Apps. Receiving work and processing it are separate, so each can scale on its own.",
      },
      {
        title: "Read forms with AI",
        detail: "Azure Content Understanding extracts the fields from forms, so their contents become data the platform can use.",
      },
      {
        title: "Let AI look, but not touch",
        detail:
          "A custom MCP server lets AI tools query the database. It is read-only, so a wrong question can never change data.",
      },
      {
        title: "Model the data for reports",
        detail: "A star schema in Power BI gives reports one clear structure to read from.",
      },
      {
        title: "Release beside the live version",
        detail:
          "Blue-green deployments bring the new version up next to the current one, then move traffic across.",
      },
    ],
    results: [
      { value: "10,000+", detail: "assessments scored every month" },
      { value: "Under 15 min", detail: "to prepare reports, down from about 2 hours" },
      { value: "Less downtime", detail: "during releases, with blue-green deployments" },
    ],
    stack: [
      ".NET 8 and .NET 10",
      "ASP.NET Core",
      "EF Core",
      "Azure Service Bus",
      "Azure Functions",
      "Azure Container Apps",
      "Azure SQL",
      "Azure Content Understanding",
      "MCP",
      "Power BI",
      "Angular",
      "Docker",
    ],
    offer: "azure-cloud",
  },
  // Election work: keep this one general. No volumes, dates, storage layout,
  // access design or security details.
  {
    slug: "cadem",
    projectId: "cadem",
    name: "CADEM",
    headline: "Finding one paper ballot among many scanned images",
    summary:
      "A portal for election paper-ballot images. I designed how scanned images are uploaded in batches, processed and searched. This page stays general because it is election work.",
    seo: {
      title: "CADEM Case Study - Ballot Image Portal on .NET 10 | Elanchezhiyan P",
      description:
        "An overview of the CADEM election paper-ballot image portal: batch uploads, automatic processing and image search, designed with .NET 10 and Azure.",
    },
    role: "Portal design, .NET and Azure",
    scene: "cadem",
    need: [
      "Take in scanned ballot images in batches.",
      "Process each batch without someone starting it by hand.",
      "Let people search for the image they need.",
      "Run a batch again when needed.",
    ],
    flow: [
      { title: "Scans", detail: "Paper ballots become images" },
      { title: "Batch upload", detail: "Images are sent together" },
      { title: "Processing", detail: "It starts when images arrive" },
      { title: "Portal", detail: "Images are ready to look up" },
      { title: "Search", detail: "People find the image they need" },
    ],
    decisions: [
      {
        title: "Upload in batches",
        detail: "Scanned images arrive in groups, so the portal takes them in as batches, not one file at a time.",
      },
      {
        title: "Let arrival start the work",
        detail: "New images trigger the processing, so nobody has to watch for them.",
      },
      {
        title: "Make a batch repeatable",
        detail: "A batch can be processed again without starting the whole job over.",
      },
      {
        title: "Put search first",
        detail: "Images are only useful if people can find the right one, so image search is part of the portal.",
      },
    ],
    results: [
      { value: "In batches", detail: "images uploaded together" },
      { value: "Automatic", detail: "processing when images arrive" },
      { value: "Searchable", detail: "ballot images in one portal" },
    ],
    stack: [".NET 10", "Azure", "Azure SQL"],
    offer: "azure-cloud",
  },
  // Client confidentiality: keep this one general. No partner or vendor names,
  // figures, data model, access design, incidents or infrastructure.
  {
    slug: "telemedix",
    projectId: "telemedix",
    name: "TeleMEDix",
    headline: "Bringing patient information together, with care",
    summary:
      "A healthcare platform that brings patient information together and supports clinical decisions. I managed the project and worked on its design and development. This page stays general to respect client confidentiality.",
    seo: {
      title: "TeleMEDix Case Study - Healthcare Platform on .NET and Azure | Elanchezhiyan P",
      description:
        "An overview of my work on TeleMEDix, a healthcare platform built with .NET, React and Azure: project management, design and development.",
    },
    role: "Project manager, design and development",
    scene: "healthcare",
    need: [
      "Bring patient information together in one place.",
      "Support clinical decisions with AI.",
      "Handle health information in line with HIPAA requirements.",
    ],
    flow: [
      { title: "Information", detail: "Health information arrives" },
      { title: "Standards", detail: "Common healthcare formats are used" },
      { title: "One view", detail: "It is brought together for each patient" },
      { title: "Support", detail: "AI helps with clinical decisions" },
      { title: "Checks", detail: "Suggestions are checked before use" },
    ],
    decisions: [
      {
        title: "Use open standards",
        detail:
          "Healthcare standards such as FHIR make it easier for systems to exchange information.",
      },
      {
        title: "Check AI before people rely on it",
        detail: "AI suggestions are validated before they are shown.",
      },
      {
        title: "Protect health information",
        detail: "Health and personal information is handled in line with HIPAA requirements.",
      },
      {
        title: "Keep the team aligned",
        detail:
          "I managed delivery and priorities for a distributed team, and coordinated the technical work with the client.",
      },
    ],
    results: [
      { value: "One view", detail: "of a patient's information" },
      { value: "Checked AI", detail: "suggestions validated before they are shown" },
      { value: "Web and mobile", detail: "built with React and React Native" },
    ],
    stack: ["C# and .NET", "React", "React Native", "Azure", "FHIR"],
    offer: "healthcare-integration",
  },
  {
    slug: "ai-document-chatbot",
    projectId: "ai-document-chatbot",
    name: "AI Document Chatbot",
    headline: "Answers from your own documents, with a person behind the doubtful ones",
    summary:
      "A production chatbot that answers questions from an organization's documents. I designed and built it end to end, from reading documents to streaming the answer.",
    seo: {
      title: "AI Document Chatbot Case Study - RAG on Azure OpenAI | Elanchezhiyan P",
      description:
        "How a production RAG chatbot on Azure OpenAI answers from company documents, sends low-confidence answers to a person, and tracks what each AI feature costs.",
    },
    role: "End-to-end design and development",
    scene: "ai-llm",
    need: [
      "Answer questions from the documents themselves, not from what a model happens to know.",
      "Catch weak answers before someone relies on them.",
      "Show the answer as it is written, so people are not left waiting.",
      "Know what each AI feature costs to run.",
    ],
    flow: [
      { title: "Documents", detail: "Split into short passages" },
      { title: "Search index", detail: "Each passage is stored by meaning" },
      { title: "Question", detail: "The closest passages are found" },
      { title: "Azure OpenAI", detail: "Writes an answer from those passages" },
      { title: "Confidence check", detail: "Doubtful answers go to a person" },
    ],
    decisions: [
      {
        title: "Search by meaning",
        detail:
          "Documents are split, turned into embeddings and kept in a vector index, so a question finds the right passage even when the words differ.",
      },
      {
        title: "People decide the unclear cases",
        detail: "Answers below a confidence level are sent to a person for review.",
      },
      {
        title: "Do not pay twice",
        detail: "Redis keeps repeated work, which cuts repeated calls to the model.",
      },
      {
        title: "A cost for every feature",
        detail: "AI spending is recorded per feature, so it is clear which ones are worth their price.",
      },
    ],
    results: [
      { value: "Reviewed", detail: "low-confidence answers go to a person" },
      { value: "Fewer calls", detail: "to the AI model, thanks to caching" },
      { value: "Clear costs", detail: "tracked for each AI feature" },
    ],
    stack: ["Azure OpenAI", "RAG", "Embeddings", "Vector search", "Node.js", "REST APIs", "Redis"],
    offer: "ai-documents",
  },
];

export const caseStudyFor = (projectId: string) =>
  caseStudies.find((study) => study.projectId === projectId);
