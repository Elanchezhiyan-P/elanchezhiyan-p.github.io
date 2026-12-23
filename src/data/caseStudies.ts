import {
  Activity,
  BarChart3,
  Database,
  FileText,
  Files,
  Gauge,
  Inbox,
  Layers,
  MessageCircleQuestion,
  Monitor,
  ScanLine,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  UserCheck,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { OfferId } from "@/data/offers";

/**
 * Case studies, served at /projects/<slug>/. Every fact and figure comes from
 * the published resume (public/resume), projects.json, or the code and article
 * in `links`: keep them in step, and do not add numbers that none of them has.
 */
export interface CaseStudy {
  slug: string;
  /** Matches an id in projects.json. */
  projectId: string;
  /** Other project cards that this page also covers. */
  alsoFor?: string[];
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
  flowTitle?: string;
  flow: { title: string; detail: string; icon: LucideIcon }[];
  /** `without` is what tends to go wrong when the choice is skipped, in general. */
  decisions: { title: string; detail: string; without: string }[];
  /** `value` is short enough to set large: a figure, or a plain word. */
  results: { value: string; detail: string }[];
  /** Real measurements, drawn to scale within each group. */
  measures?: { title: string; note?: string; groups: { label?: string; bars: Bar[] }[] };
  /** Made-up content that shows the behaviour; the page labels it as an illustration. */
  example?: { title: string; cases: { question: string; steps: { label: string; text: string }[]; handedOver: boolean }[] };
  /** General advice, not facts about this system; the page says so. */
  guide: { suits: string[]; simpler: string[]; questions: { ask: string; why: string }[] };
  stack: string[];
  /** Public code or writing about the work. */
  links?: { label: string; href: string }[];
  offer: OfferId;
  /** Slugs to read next, closest match first. */
  related: [string, string, string];
}

interface Bar {
  label: string;
  value: string;
  /** Length in percent of the longest bar in the group. */
  share: number;
  best?: boolean;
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
      { title: "Submission", detail: "An assessment or scanned form arrives", icon: Send },
      { title: "Service Bus", detail: "It joins a queue", icon: Inbox },
      { title: "Functions and Container Apps", detail: "Scoring runs, and capacity scales automatically", icon: Server },
      { title: "Azure SQL", detail: "Results are stored", icon: Database },
      { title: "Power BI", detail: "Reports are ready to read", icon: BarChart3 },
    ],
    decisions: [
      {
        title: "Accept first, score after",
        detail:
          "Submissions go onto Azure Service Bus and are scored in the background by Azure Functions and Container Apps. Receiving work and processing it are separate, so each can scale on its own.",
        without: "A busy hour slows the site for everyone, and a scoring error can lose the submission with it.",
      },
      {
        title: "Read forms with AI",
        detail: "Azure Content Understanding extracts the fields from forms, so their contents become data the platform can use.",
        without: "Someone retypes each form, or the scans sit in a folder that nobody can search.",
      },
      {
        title: "Let AI look, but not touch",
        detail:
          "A custom MCP server lets AI tools query the database. It is read-only, so a wrong question can never change data.",
        without: "One badly worded request to an AI tool could change or delete real records.",
      },
      {
        title: "Model the data for reports",
        detail: "A star schema in Power BI gives reports one clear structure to read from.",
        without: "Every report works out its own numbers, and two reports can disagree.",
      },
      {
        title: "Release beside the live version",
        detail:
          "Blue-green deployments bring the new version up next to the current one, then move traffic across.",
        without: "Users wait while the new version starts, and going back means deploying again.",
      },
    ],
    results: [
      { value: "10,000+", detail: "assessments scored every month" },
      { value: "Under 15 min", detail: "to prepare reports, down from about 2 hours" },
      { value: "Less downtime", detail: "during releases, with blue-green deployments" },
    ],
    measures: {
      title: "Time to prepare a report",
      groups: [
        {
          bars: [
            { label: "Before", value: "About 2 hours", share: 100 },
            { label: "After", value: "Under 15 minutes", share: 12.5, best: true },
          ],
        },
      ],
    },
    guide: {
      suits: [
        "Work arrives in bursts, such as exam days or deadlines.",
        "Each item takes more than a moment to process.",
        "People can wait a little for the result, but not to submit.",
      ],
      simpler: [
        "You handle a small, steady number of requests a day.",
        "The person needs the final answer on the same screen, straight away.",
      ],
      questions: [
        { ask: "How fast must a result be ready?", why: "It decides how much capacity to keep running, which decides most of the cost." },
        { ask: "What happens when one item fails?", why: "Agree how often to retry, and who sees the items that still fail." },
        { ask: "Can the same item arrive twice?", why: "Queues can deliver a message more than once, so scoring twice must give one result." },
        { ask: "Who defines the numbers in a report?", why: "Settle each definition once, before anyone draws a chart." },
      ],
    },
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
    related: ["math-kangaroo", "cadem", "dotnet-api-speed"],
  },
  {
    slug: "clinical-discharge-pdf-engine",
    projectId: "clinical-discharge-pdf-engine",
    name: "Clinical Discharge PDF Engine",
    headline: "Turning a hospital discharge file into a PDF people can read",
    summary:
      "Hospitals exchange discharge summaries as long XML files. I built an open-source engine that turns one into a clean PDF, then measured two PDF libraries on the same document.",
    seo: {
      title: "Clinical PDF Case Study - QuestPDF vs IronPDF in .NET 8 | Elanchezhiyan P",
      description:
        "How I turn C-CDA discharge files into readable PDFs with .NET 8, with measured time, memory and file size for QuestPDF and IronPDF.",
    },
    role: "Design and development, personal open-source project",
    scene: "clinical-pdf",
    need: [
      "Read a C-CDA discharge file and keep its meaning.",
      "Produce a clear document with the same sections every time.",
      "Compare two PDF libraries fairly, on the same content.",
      "Make it easy to add another library later.",
    ],
    flow: [
      { title: "Discharge file", detail: "A C-CDA document in XML", icon: FileText },
      { title: "Parser", detail: "Turns it into one clear data model", icon: Layers },
      { title: "AI wording", detail: "Optional: Gemini improves the narrative", icon: Sparkles },
      { title: "PDF libraries", detail: "Each one draws the same layout", icon: Files },
      { title: "Benchmark", detail: "Time, memory and size are recorded", icon: Gauge },
    ],
    decisions: [
      {
        title: "One model in the middle",
        detail:
          "The parser fills a single discharge summary model, and everything after it reads only that. The PDF code never touches the XML.",
        without: "Every layout change means working through hospital XML again.",
      },
      {
        title: "Libraries behind one interface",
        detail:
          "QuestPDF and IronPDF both implement the same small interface, so adding a third means writing one class and registering it.",
        without: "The choice of library spreads through the code, and changing it later becomes a rewrite.",
      },
      {
        title: "Keep AI optional",
        detail: "Gemini can improve the clinical narrative, but the engine produces a full PDF without it.",
        without: "No API key or no connection means no document.",
      },
      {
        title: "Measure under the same conditions",
        detail:
          "Each library gets a warm-up run that is not counted, and memory is cleared before every measured run.",
        without: "The first run carries the start-up cost, and the comparison punishes whichever library goes first.",
      },
    ],
    results: [
      { value: "90 ms", detail: "average per PDF with QuestPDF" },
      { value: "About 10 times", detail: "faster than IronPDF in this test" },
      { value: "2nd place", detail: "in the IronPDF Developer Challenge" },
    ],
    measures: {
      title: "What I measured",
      note: "Averages of 5 runs on .NET 8 with one sample discharge summary. Your documents will give different numbers.",
      groups: [
        {
          label: "Time per PDF",
          bars: [
            { label: "IronPDF", value: "920.8 ms", share: 100 },
            { label: "QuestPDF", value: "90.2 ms", share: 9.8, best: true },
          ],
        },
        {
          label: "Memory",
          bars: [
            { label: "IronPDF", value: "4.10 MB", share: 100 },
            { label: "QuestPDF", value: "2.71 MB", share: 66.1, best: true },
          ],
        },
        {
          label: "File size",
          bars: [
            { label: "IronPDF", value: "0.42 MB", share: 100 },
            { label: "QuestPDF", value: "0.15 MB", share: 35.7, best: true },
          ],
        },
      ],
    },
    guide: {
      suits: [
        "You create many documents with the same structure.",
        "The source is structured data, such as XML, JSON or a database.",
        "Speed or file size matters, so a library built in code is worth the effort.",
      ],
      simpler: [
        "You already have a good HTML page. An HTML-to-PDF library such as IronPDF can reuse it.",
        "You need a few documents a month. Pick the library your team finds easiest.",
      ],
      questions: [
        { ask: "Who changes the layout?", why: "Designers can edit an HTML template. A layout written in code needs a developer." },
        { ask: "What happens when data is missing?", why: "Real files have gaps. Decide whether to show a blank, a note or an error." },
        { ask: "What does the licence cost?", why: "Commercial terms differ between PDF libraries, so check them before you build." },
        { ask: "Does AI wording need approval?", why: "In clinical documents, agree who reviews generated text before it is used." },
      ],
    },
    stack: [".NET 8", "C#", "C-CDA", "QuestPDF", "IronPDF", "Google Gemini"],
    links: [
      { label: "View the code", href: "https://github.com/Elanchezhiyan-P/clinical-discharge-pdf-engine" },
      { label: "Read the article", href: "https://elanchezhiyan-p.medium.com/benchmarking-healthcare-pdf-generation-in-net-535cdfb00f86" },
    ],
    offer: "healthcare-integration",
    related: ["telemedix", "ai-document-chatbot", "dotnet-api-speed"],
  },
  {
    slug: "dotnet-api-speed",
    projectId: "dotnet-api-speed",
    name: ".NET API Speed Fix",
    headline: "From 8 seconds to 200 milliseconds, one cause at a time",
    summary:
      "A dashboard API took about 8 seconds to answer. Over three weeks I measured it, fixed the causes in order of impact, and measured again after each step.",
    seo: {
      title: ".NET API Performance Case Study - 8 Seconds to 200 ms | Elanchezhiyan P",
      description:
        "How I cut a slow ASP.NET Core API from 8.2 seconds to 195 ms by fixing N+1 queries, adding indexes, running queries in parallel and caching, with timings for each step.",
    },
    role: "Finding and fixing the causes",
    scene: "api-speed",
    need: [
      "Find out where the 8 seconds went, instead of guessing.",
      "Make the page feel instant without rewriting the system.",
      "Hold up when many people use it at once.",
      "Prove each fix with a measurement.",
    ],
    flowTitle: "How I fixed it",
    flow: [
      { title: "Measure", detail: "One request was sending 47 database queries", icon: Search },
      { title: "Fewer queries", detail: "Related data is loaded together", icon: Layers },
      { title: "Indexes", detail: "The database stops reading whole tables", icon: Database },
      { title: "In parallel", detail: "Independent queries run together", icon: Activity },
      { title: "Cache", detail: "Repeated data is kept ready", icon: Zap },
    ],
    decisions: [
      {
        title: "Measure before touching code",
        detail:
          "MiniProfiler, SQL Server Profiler and Application Insights showed 47 queries in one request, plus blocking calls and no caching.",
        without: "Weeks go into code that looks slow, while the real cause stays.",
      },
      {
        title: "Ask for everything once",
        detail:
          "EF Core was sending an extra query for every related record. Selecting only the needed fields in one query brought the count down to 5.",
        without: "Each new record adds more queries, so the page gets slower as the data grows.",
      },
      {
        title: "Index what the page looks up",
        detail:
          "One table had more than 850,000 rows and no index for this lookup. A two-column index took that query from 250 ms to 12 ms.",
        without: "The database reads the whole table to find a handful of rows.",
      },
      {
        title: "Stop making threads wait",
        detail:
          "Database calls became asynchronous and independent ones ran in parallel, each with its own database context. The server then handled 3 times as many users at once.",
        without: "Under load, requests queue for a free thread, and a fast page turns slow.",
      },
      {
        title: "Cache what rarely changes",
        detail:
          "Lists stay in memory and shared data in Redis, and the cached copy is removed when the data changes. Database load fell by 60%.",
        without: "The database answers the same question all day.",
      },
    ],
    results: [
      { value: "8.2 s to 195 ms", detail: "for the same request, with caching" },
      { value: "47 to 5 queries", detail: "after the first fix" },
      { value: "60% less", detail: "load on the database" },
    ],
    measures: {
      title: "Response time after each fix",
      note: "Each step includes the ones before it. The last one is measured with the data already cached.",
      groups: [
        {
          bars: [
            { label: "At the start", value: "8,200 ms", share: 100 },
            { label: "Fewer queries", value: "2,100 ms", share: 25.6 },
            { label: "Indexes", value: "850 ms", share: 10.4 },
            { label: "Async and parallel", value: "380 ms", share: 4.6 },
            { label: "Caching", value: "195 ms", share: 2.4, best: true },
          ],
        },
      ],
    },
    guide: {
      suits: [
        "One page or endpoint is much slower than the rest.",
        "It gets slower as your data or number of users grows.",
        "You use EF Core or another tool that writes queries for you.",
      ],
      simpler: [
        "Everything is slow at the same time. Check the server and network first.",
        "It is slow only on the first request of the day. Look at start-up settings.",
      ],
      questions: [
        { ask: "How fast is fast enough?", why: "Agree a target first, or the work never has an end." },
        { ask: "How old may the data be?", why: "Caching is easy when a few minutes are fine, and hard when they are not." },
        { ask: "Can you test with real amounts of data?", why: "Missing indexes do not show up on a small test database." },
        { ask: "Who will notice if it slows down again?", why: "Keep one measurement running, so the next problem is found early." },
      ],
    },
    stack: ["ASP.NET Core 8", "EF Core 8", "SQL Server", "Redis", "Azure App Service", "MiniProfiler", "Application Insights"],
    links: [
      { label: "Read the full article", href: "https://elanchezhiyan-p.medium.com/our-net-api-was-taking-8-seconds-to-respond-heres-how-i-brought-it-down-to-200ms-850e064a59f2" },
    ],
    offer: "performance-audit",
    related: ["scantron", "clinical-discharge-pdf-engine", "ai-document-chatbot"],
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
      { title: "Scans", detail: "Paper ballots become images", icon: ScanLine },
      { title: "Batch upload", detail: "Images are sent together", icon: UploadCloud },
      { title: "Processing", detail: "It starts when images arrive", icon: Activity },
      { title: "Portal", detail: "Images are ready to look up", icon: Monitor },
      { title: "Search", detail: "People find the image they need", icon: Search },
    ],
    decisions: [
      {
        title: "Upload in batches",
        detail: "Scanned images arrive in groups, so the portal takes them in as batches, not one file at a time.",
        without: "People send files one by one, and nobody can tell whether the whole set arrived.",
      },
      {
        title: "Let arrival start the work",
        detail: "New images trigger the processing, so nobody has to watch for them.",
        without: "Someone has to notice new files and start the job, so work waits for that person.",
      },
      {
        title: "Make a batch repeatable",
        detail: "A batch can be processed again without starting the whole job over.",
        without: "One bad batch means starting over, or fixing records by hand.",
      },
      {
        title: "Put search first",
        detail: "Images are only useful if people can find the right one, so image search is part of the portal.",
        without: "The images are stored safely, but finding one means opening them in turn.",
      },
    ],
    results: [
      { value: "In batches", detail: "images uploaded together" },
      { value: "Automatic", detail: "processing when images arrive" },
      { value: "Searchable", detail: "ballot images in one portal" },
    ],
    guide: {
      suits: [
        "Files arrive in large groups, not one at a time.",
        "The same steps run on every file.",
        "People need to find one file later, among many.",
      ],
      simpler: [
        "You receive a few files a day. A normal upload page is enough.",
        "Nobody needs to search them. Plain storage costs less.",
      ],
      questions: [
        { ask: "What will people search by?", why: "The search fields decide what has to be captured when a file arrives." },
        { ask: "How do you know a batch is complete?", why: "Compare the number sent with the number received before you rely on it." },
        { ask: "Who may see the images, and who may not?", why: "Decide on access and a record of who viewed what before the first upload." },
        { ask: "How long must the files be kept?", why: "Retention rules affect storage cost, and how files are deleted." },
      ],
    },
    stack: [".NET 10", "Azure", "Azure SQL"],
    offer: "azure-cloud",
    related: ["scantron", "math-kangaroo", "dotnet-api-speed"],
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
      { title: "Information", detail: "Health information arrives", icon: Files },
      { title: "Standards", detail: "Common healthcare formats are used", icon: Layers },
      { title: "One view", detail: "It is brought together for each patient", icon: UserRound },
      { title: "Support", detail: "AI helps with clinical decisions", icon: Sparkles },
      { title: "Checks", detail: "Suggestions are checked before use", icon: ShieldCheck },
    ],
    decisions: [
      {
        title: "Use open standards",
        detail:
          "Healthcare standards such as FHIR make it easier for systems to exchange information.",
        without: "Every new connection needs its own custom format, and each one has to be maintained.",
      },
      {
        title: "Check AI before people rely on it",
        detail: "AI suggestions are validated before they are shown.",
        without: "A confident but wrong suggestion looks the same as a correct one.",
      },
      {
        title: "Protect health information",
        detail: "Health and personal information is handled in line with HIPAA requirements.",
        without: "Privacy gets added at the end, when it is slowest and most expensive to change.",
      },
      {
        title: "Keep the team aligned",
        detail:
          "I managed delivery and priorities for a distributed team, and coordinated the technical work with the client.",
        without: "Teams in different places build to different assumptions and find out late.",
      },
    ],
    results: [
      { value: "One view", detail: "of a patient's information" },
      { value: "Checked AI", detail: "suggestions validated before they are shown" },
      { value: "Web and mobile", detail: "built with React and React Native" },
    ],
    guide: {
      suits: [
        "Patient information sits in more than one system.",
        "The other systems support standards such as FHIR or HL7.",
        "AI output will be read by people making real decisions.",
      ],
      simpler: [
        "You only need to read data from one system. A single integration will do.",
        "A rule or a checklist already answers the question. Start without AI.",
      ],
      questions: [
        { ask: "Which system is right when two disagree?", why: "Decide this for each kind of information before you combine records." },
        { ask: "Who may see what?", why: "Access rules are easier to design first than to add later." },
        { ask: "How will an AI suggestion be checked?", why: "Agree who approves the checks, and what happens when one fails." },
        { ask: "What must be recorded for an audit?", why: "Health data rules often ask who saw or changed a record, and when." },
      ],
    },
    stack: ["C# and .NET", "React", "React Native", "Azure", "FHIR"],
    offer: "healthcare-integration",
    related: ["clinical-discharge-pdf-engine", "ai-document-chatbot", "dotnet-api-speed"],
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
      { title: "Documents", detail: "Split into short passages", icon: FileText },
      { title: "Search index", detail: "Each passage is stored by meaning", icon: Database },
      { title: "Question", detail: "The closest passages are found", icon: MessageCircleQuestion },
      { title: "Azure OpenAI", detail: "Writes an answer from those passages", icon: Sparkles },
      { title: "Confidence check", detail: "Doubtful answers go to a person", icon: UserCheck },
    ],
    decisions: [
      {
        title: "Search by meaning",
        detail:
          "Documents are split, turned into embeddings and kept in a vector index, so a question finds the right passage even when the words differ.",
        without: 'A search for "time off" misses the page that says "annual leave".',
      },
      {
        title: "People decide the unclear cases",
        detail: "Answers below a confidence level are sent to a person for review.",
        without: "A guess reaches the reader looking just as certain as a well-supported answer.",
      },
      {
        title: "Do not pay twice",
        detail: "Redis keeps repeated work, which cuts repeated calls to the model.",
        without: "The same question costs the same money every time somebody asks it.",
      },
      {
        title: "A cost for every feature",
        detail: "AI spending is recorded per feature, so it is clear which ones are worth their price.",
        without: "The AI bill arrives as one number, and nobody knows which feature caused it.",
      },
    ],
    results: [
      { value: "Reviewed", detail: "low-confidence answers go to a person" },
      { value: "Fewer calls", detail: "to the AI model, thanks to caching" },
      { value: "Clear costs", detail: "tracked for each AI feature" },
    ],
    example: {
      title: "Two questions, two outcomes",
      cases: [
        {
          question: "Do I need a receipt for a taxi?",
          steps: [
            { label: "Passage found", text: "Travel policy, section 4: receipts are needed for all taxi fares." },
            { label: "Confidence", text: "High. The passage answers the question directly." },
            { label: "Result", text: "Yes. The travel policy asks for a receipt for every taxi fare." },
          ],
          handedOver: false,
        },
        {
          question: "Can I claim a flight I booked for a colleague?",
          steps: [
            { label: "Passage found", text: "Travel policy, section 2: employees may claim their own flights." },
            { label: "Confidence", text: "Low. The passage is related, but does not cover this case." },
            { label: "Result", text: "Sent to a person, who gives the answer." },
          ],
          handedOver: true,
        },
      ],
    },
    guide: {
      suits: [
        "Answers already exist in your documents, but are slow to find.",
        "People ask the same things in different words.",
        "Someone can review the answers the system is unsure about.",
      ],
      simpler: [
        "You have a few pages of answers. A good FAQ page is cheaper.",
        "The answer is a number from a database. A normal report is more reliable.",
      ],
      questions: [
        { ask: "Are the documents current?", why: "The chatbot repeats what it finds, so old versions give old answers." },
        { ask: "Who is allowed to read which document?", why: "Search must follow the same access rules as the documents themselves." },
        { ask: "What counts as a good answer?", why: "Collect real questions with correct answers first, so you can measure quality." },
        { ask: "Who reviews the doubtful answers?", why: "Without a named person, they pile up unanswered." },
      ],
    },
    stack: ["Azure OpenAI", "RAG", "Embeddings", "Vector search", "Node.js", "REST APIs", "Redis"],
    offer: "ai-documents",
    related: ["math-kangaroo", "clinical-discharge-pdf-engine", "telemedix"],
  },
  {
    slug: "math-kangaroo",
    projectId: "math-kangaroo",
    alsoFor: ["math-kangaroo-team"],
    name: "Math Kangaroo",
    headline: "Reading scanned answer sheets with AI, and flagging the unclear ones",
    summary:
      "An assessment platform for students who take the Math Kangaroo competition, alone or as a team. I built the part that turns scanned answer sheets into data ready for scoring.",
    seo: {
      title: "Math Kangaroo Case Study - AI Answer-Sheet Scoring | Elanchezhiyan P",
      description:
        "How scanned answer sheets become structured, checked data with Python, FastAPI and a vision model, with a flag on every unclear answer.",
    },
    role: "AI answer-sheet pipeline",
    scene: "answer-sheet",
    need: [
      "Read marked answers from scanned sheets.",
      "Read the details at the top of the sheet too.",
      "Notice poor scans before they affect a result.",
      "Work with more than one sheet layout.",
    ],
    flow: [
      { title: "Scanned PDF", detail: "Answer sheets arrive as a file", icon: ScanLine },
      { title: "Images", detail: "Each page becomes a picture", icon: Files },
      { title: "Vision model", detail: "Reads the header and the marks", icon: Sparkles },
      { title: "Structured data", detail: "Answers come back as strict JSON", icon: Database },
      { title: "Checks", detail: "Unclear answers and poor scans are flagged", icon: ShieldCheck },
    ],
    example: {
      title: "Two answers, two outcomes",
      cases: [
        {
          question: "Question 7 has one clear mark",
          steps: [
            { label: "What the scan shows", text: "B is filled in. The other options are empty." },
            { label: "Check", text: "Valid. Exactly one option is marked." },
            { label: "Result", text: "Answer B is recorded." },
          ],
          handedOver: false,
        },
        {
          question: "Question 8 has two marks",
          steps: [
            { label: "What the scan shows", text: "B and D both look filled in." },
            { label: "Check", text: "Not valid. There is no single clear answer." },
            { label: "Result", text: "Recorded with a flag, not as a guess." },
          ],
          handedOver: true,
        },
      ],
    },
    decisions: [
      {
        title: "Ask for data, not a description",
        detail: "The vision model must return its reading in a fixed JSON format, and the format is checked before anything uses it.",
        without: "Replies arrive in a different shape each time, and the scoring code breaks on the odd one.",
      },
      {
        title: "A flag on every answer",
        detail: "Each question carries its own validity flag, so one unclear mark does not put the whole sheet in doubt.",
        without: "A guess looks the same as a clear answer, and nobody knows which ones to check.",
      },
      {
        title: "Check the scan first",
        detail: "Scan-quality checks catch pages that are too poor to read.",
        without: "A crooked or faint page produces wrong answers that look normal.",
      },
      {
        title: "One template per layout",
        detail: "Each sheet layout has its own template, so a new layout does not change how the others are read.",
        without: "Every new sheet design risks breaking the ones that already work.",
      },
    ],
    results: [
      { value: "Scan to data", detail: "answers read from scanned sheets" },
      { value: "Flagged", detail: "unclear answers marked, not guessed" },
      { value: "Several layouts", detail: "supported through templates" },
    ],
    guide: {
      suits: [
        "People fill in paper forms, and someone types them in later.",
        "The forms come in a few known layouts.",
        "You can check a sample by hand to measure accuracy.",
      ],
      simpler: [
        "People can answer online. That removes the scanning step completely.",
        "You already own a scanner made for marked sheets, and it works well.",
      ],
      questions: [
        { ask: "How accurate must it be?", why: "Compare the AI with a set of sheets marked by hand before you rely on it." },
        { ask: "What counts as a marked answer?", why: "Crossed-out and half-filled marks need a rule that everyone agrees on." },
        { ask: "Who looks at the flagged answers?", why: "A flag only helps if someone has the time to act on it." },
        { ask: "Whose data is on the sheet?", why: "Names of children need care, including where the images are sent and stored." },
      ],
    },
    stack: ["Python", "FastAPI", "Vision model", "ASP.NET Core", "SQL Server", "Azure"],
    offer: "ai-documents",
    related: ["scantron", "ai-document-chatbot", "cadem"],
  },
];

export const caseStudyFor = (projectId: string) =>
  caseStudies.find((study) => study.projectId === projectId || study.alsoFor?.includes(projectId));
