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
      {
        title: "Handle ballot images in batches",
        detail:
          "The CADEM election paper-ballot portal, on .NET 10, takes batch uploads with AzCopy. Event Grid starts the processing, and images can be searched or a batch run again.",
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
      "Event Grid",
      "Azure SQL",
      "Blob Storage",
      "Azure Content Understanding",
      "MCP",
      "Power BI",
      "Angular",
      "Docker",
    ],
    offer: "azure-cloud",
  },
  {
    slug: "telemedix",
    projectId: "telemedix",
    name: "TeleMEDix",
    headline: "One medical record from eight health data sources",
    summary:
      "A healthcare platform that brings a patient's records together and supports clinical decisions. I managed the project for an India and US team, and worked on its design and development.",
    seo: {
      title: "TeleMEDix Case Study - Healthcare Records and AI on Azure | Elanchezhiyan P",
      description:
        "How TeleMEDix combines eight health data sources into one medical record, supports decisions in 19 clinical domains, and checks AI recommendations before anyone sees them.",
    },
    role: "Project manager, design and development",
    scene: "healthcare",
    need: [
      "Bring records from hospitals, health networks and personal devices into one place for each patient.",
      "Support clinical decisions with AI, without showing advice that has not been checked.",
      "Handle health and personal data in line with HIPAA.",
      "Keep the platform healthy and its Azure costs under control.",
    ],
    flow: [
      { title: "Sources", detail: "Kno2, Epic, Fasten Health and five wearable and health apps" },
      { title: "FHIR and C-CDA", detail: "Records are read and their clinical terms matched" },
      { title: "One medical record", detail: "Everything about a patient, over time" },
      { title: "Decision support", detail: "AI suggests, using a graph of clinical guidelines" },
      { title: "Checks", detail: "Rules and guidelines test it before it is shown" },
    ],
    decisions: [
      {
        title: "One record, many sources",
        detail:
          "Kno2, Epic and Fasten Health bring in clinical records. Apple HealthKit, Google Health Connect, Strava, Fitbit and Garmin add what patients record themselves. Records held by other organizations come through TEFCA and Individual Access Services.",
      },
      {
        title: "Guidelines as a graph",
        detail:
          "Azure Content Understanding reads clinical guidelines, and their sections, recommendations and links are stored in a Cosmos DB Gremlin graph.",
      },
      {
        title: "No unchecked advice",
        detail:
          "Semantic Kernel runs the AI steps. Each recommendation is tested against set rules, the guidelines and the graph before a patient or provider sees it.",
      },
      {
        title: "Fix the cause, not the size",
        detail:
          "Database throttling looked like a capacity limit. I traced it to a hot partition, which avoided paying for an upgrade that was not needed.",
      },
      {
        title: "Test insurance options before building",
        detail:
          "I compared Stedi, Healthie and Medplum as build-or-buy options, checked real-time eligibility, and connected Healthie for payer selection and claims.",
      },
      {
        title: "See problems early",
        detail:
          "Prometheus, Grafana and Percona PMM watch the platform, and Slack alerts flag slow database queries.",
      },
    ],
    results: [
      { value: "8 sources", detail: "combined into one medical record" },
      { value: "19 domains", detail: "of clinical decision support" },
      { value: "Lower spend", detail: "on Azure, with serverless SQL, storage tiers and right-sized plans" },
    ],
    stack: [
      "C# and .NET",
      "React",
      "React Native",
      "Azure",
      "Cosmos DB Gremlin",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Semantic Kernel",
      "Azure Content Understanding",
      "MCP",
      "FHIR, HL7 and C-CDA",
      "Prometheus and Grafana",
    ],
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
