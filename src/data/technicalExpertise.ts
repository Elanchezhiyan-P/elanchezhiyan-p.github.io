/**
 * Data for the "Technical Expertise" section (About page).
 *
 * Every skill name here is carried over verbatim from the pre-redesign
 * `SKILL_CATEGORIES` lists in About.tsx (12 categories, ~104 items after
 * removing 3 literal duplicate names — "Zego Cloud", "ProcessMaker", and
 * "QuestionPro" each appeared twice). Nothing was invented: no new
 * technologies, no skill-level percentages, no fabricated tools. "C#" is
 * the one addition, and it's not new content — it already appears as a
 * technology tag on real shipped projects (see src/data/projects.json,
 * e.g. Netimobiledevice, HeicJpegToolkit) but was missing as its own entry
 * in the old skills list even though every ".NET ..." item implies it.
 *
 * Also includes real, user-confirmed additions from the TeleMEDix project
 * that weren't in the original skill lists: Stedi and Healthie (healthcare
 * clearinghouse/claims APIs, core in API & Integration), Medplum (FHIR
 * platform evaluation, supporting), self-hosted/hardened MongoDB, and PMM
 * (Percona Monitoring and Management) for MongoDB query optimization.
 *
 * Later additions, and every `work` example, come from the published resume
 * (public/resume) and src/data/projects.json. Keep figures in step with them.
 *
 * Regrouped from the original 12 flat categories into 6 capability domains
 * that mirror how the work actually breaks down (cloud, backend, APIs,
 * data, reliability, architecture) instead of how the tools happened to be
 * bucketed originally (e.g. "Tools & Technologies" mixed BI, charting,
 * scraping and cloud storage together).
 *
 * Each domain splits its skills into `core` (the handful that define this
 * person's professional identity — shown larger/first) and `supporting`
 * (real, used technologies that are secondary — shown smaller). This is a
 * presentation-only split; it is not a percentage or proficiency score.
 */

export interface Skill {
  name: string;
}

/** A real example of the area in use, taken from the resume, projects or blog. */
export interface WorkExample {
  title: string;
  detail: string;
  /** A site path or a full article address; the label follows "See". */
  link?: { label: string; to: string };
}

export interface ExpertiseDomain {
  id: string;
  title: string;
  /** Short name for the area picker. */
  label: string;
  /** One line explaining what this domain means in practice — not a tech list. */
  description: string;
  work: WorkExample[];
  core: Skill[];
  supporting: Skill[];
}

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: "cloud-azure",
    title: "Cloud & Azure Architecture",
    label: "Azure",
    description:
      "Designing and running cloud-native services on Azure — data, storage, and integration with the rest of the stack.",
    work: [
      {
        title: "Lower Azure bills",
        detail:
          "Cut infrastructure costs by up to 40% with serverless databases, SQL Elastic Pools, storage tiers, right-sized App Service plans and scheduled VMs.",
      },
      {
        title: "Scaling with demand",
        detail:
          "Service Bus, Event Grid and Functions handle 10K+ assessments a month, with Container Apps scaling automatically.",
        link: { label: "Scantron", to: "/projects/?search=Scantron" },
      },
      {
        title: "Ballot image portal",
        detail:
          "Built on .NET 10 and Azure SQL, with AzCopy batch uploads to Blob Storage and processing triggered by Event Grid.",
        link: { label: "Scantron", to: "/projects/?search=Scantron" },
      },
      {
        title: "Cosmos DB tuning",
        detail:
          "Investigated hot partitions and throttling in a graph database, and planned its move to serverless capacity.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
    ],
    core: [
      { name: "Azure SQL" },
      { name: "Azure Storage Table" },
      { name: ".NET MVC with Azure" },
      { name: "Azure App Service" },
      { name: "Azure Functions" },
      { name: "Azure Container Apps" },
      { name: "Azure Service Bus" },
      { name: "Azure Event Grid" },
      { name: "Azure API Management" },
    ],
    supporting: [
      { name: "CosmosDB" },
      { name: "Azure Blob Storage" },
      { name: "Application Insights" },
      { name: "Azure Key Vault" },
      { name: "Azure Front Door" },
      { name: "Barracuda Firewall" },
      { name: "AWS (EC2, S3, RDS, Cognito)" },
      { name: "Firebase" },
      { name: "Zego Cloud" },
      { name: "SQL Elastic Pools" },
      { name: "AzCopy" },
      { name: "Azure Cost Optimization" },
    ],
  },
  {
    id: "dotnet-backend",
    title: ".NET & Backend Engineering",
    label: ".NET",
    description:
      "Building and maintaining backend services and applications across the .NET ecosystem, from Web APIs to desktop and mobile.",
    work: [
      {
        title: "APIs under daily load",
        detail:
          "ASP.NET Core APIs serving 50K+ requests a day, with response times cut by about 30% using Redis caching and async processing.",
      },
      {
        title: "From 8 seconds to 200 ms",
        detail:
          "How I tracked down a slow .NET API and fixed it, step by step.",
        link: {
          label: "the article",
          to: "https://elanchezhiyan-p.medium.com/our-net-api-was-taking-8-seconds-to-respond-heres-how-i-brought-it-down-to-200ms-850e064a59f2",
        },
      },
      {
        title: "A published NuGet package",
        detail:
          "HeicJpegToolkit converts HEIC photos to JPEG and has 1.4K+ downloads.",
        link: { label: "HeicJpegToolkit", to: "/projects/?search=HeicJpegToolkit" },
      },
      {
        title: "Software that controls hardware",
        detail:
          "Remote control of lockers in hospitals and banks from web and mobile, through PLCs.",
        link: { label: "ICS", to: "/projects/?search=ICS" },
      },
    ],
    core: [
      { name: "C#" },
      { name: ".NET 8 and .NET 10" },
      { name: "ASP.NET MVC" },
      { name: "Entity Framework Core" },
      { name: ".NET Core Web Applications" },
      { name: "ASP.NET Core Web API" },
      { name: ".NET Core API Development" },
      { name: ".NET Framework Applications" },
    ],
    supporting: [
      { name: ".NET MAUI" },
      { name: "Android & iOS Development" },
      { name: ".NET with NHibernate" },
      { name: ".NET with IoC Pattern" },
      { name: "Windows Applications" },
      { name: "Windows Services" },
      { name: "Node.js (TypeScript) Services" },
      { name: "Node.js" },
      { name: "Python" },
      { name: "FastAPI" },
      { name: "React" },
      { name: "Angular" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Environment-Based Configuration" },
      { name: ".NET with AI/ML Integration" },
      { name: "Adobe ColdFusion" },
      { name: "PHP" },
      { name: ".NET Core with PLC Integration" },
      { name: ".NET Core with RFID Readers" },
      { name: ".NET Core with iOS" },
      { name: ".NET with ReactJS" },
      { name: "Angular with .NET" },
      { name: "React with .NET" },
      { name: "Next.Js" },
      { name: "Nest.Js" },
      { name: "Hangfire" },
      { name: "SignalR" },
    ],
  },
  {
    id: "api-integration",
    title: "API & Integration Engineering",
    label: "APIs",
    description:
      "Designing REST APIs and connecting systems together — CRM platforms, healthcare clearinghouses, auth, and third-party services.",
    work: [
      {
        title: "CRM and lead forms",
        detail:
          "A .NET Core Web API that connects GoHighLevel forms and leads with FreshSales.",
        link: { label: "GoHighLevel", to: "/projects/?search=GoHighLevel" },
      },
      {
        title: "Claims and eligibility",
        detail:
          "Evaluated and integrated Stedi, Healthie and Medplum for eligibility checks and claims workflows.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Course data from Canvas",
        detail:
          "A connector that syncs course data between Canvas LMS and a course evaluation product.",
        link: { label: "Class Climate Parity", to: "/projects/?search=Class%20Climate%20Parity" },
      },
      {
        title: "Documented, multi-tenant API",
        detail:
          "An invoicing API in NestJS with JWT sign-in, role checks and Swagger documentation.",
        link: { label: "InvoicePilot", to: "/projects/?search=InvoicePilot" },
      },
    ],
    core: [
      { name: "RESTful API Design & Versioning" },
      { name: "JWT & Role-Based Access Control" },
      { name: "SSO Integration" },
      { name: "Middleware & Request Pipelines" },
      { name: "Stedi (Healthcare Clearinghouse API)" },
      { name: "Healthie (GraphQL / Claims)" },
    ],
    supporting: [
      { name: ".NET API Applications" },
      { name: "Medplum (FHIR Platform)" },
      { name: "NetSuite" },
      { name: "HubSpot" },
      { name: "ConnectWise" },
      { name: "EverFi" },
      { name: "ServiceNow" },
      { name: "ProcessMaker" },
      { name: "QuestionPro" },
      { name: "HubSpot Forms & Lead Tracking" },
      { name: ".NET with Selenium Automation" },
      { name: ".NET with PhantomJS Scraping" },
      { name: "Selenium Automation" },
      { name: "PhantomJS Scraping" },
      { name: "HTML2Canvas" },
      { name: "NetiMobileDevice" },
      { name: "Aspose Document Editors" },
      { name: "GoHighLevel" },
      { name: "FreshSales" },
      { name: "Canvas LMS" },
      { name: "Swagger / OpenAPI" },
    ],
  },
  {
    id: "data-persistence",
    title: "Data & Persistence",
    label: "Data",
    description:
      "Relational and NoSQL data stores, caching, and the reporting/BI tooling built on top of them.",
    work: [
      {
        title: "Reports in minutes",
        detail:
          "A Power BI star schema cut report preparation from about 2 hours to under 15 minutes.",
        link: { label: "Scantron", to: "/projects/?search=Scantron" },
      },
      {
        title: "Less manual reporting",
        detail:
          "SSIS and SSRS pipelines and tuned stored procedures raised reporting efficiency by about 25% and removed 15+ hours of manual work a week.",
      },
      {
        title: "Clinical knowledge graph",
        detail:
          "Guideline sections, recommendations and the links between them, stored in Cosmos DB Gremlin.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Faster EF Core queries",
        detail:
          "The Entity Framework Core mistakes that made our queries up to 100 times slower, and how to avoid them.",
        link: {
          label: "the article",
          to: "https://elanchezhiyan-p.medium.com/our-ef-core-queries-were-100-slower-than-they-should-be-heres-every-pitfall-we-hit-b0057cf9de0c",
        },
      },
    ],
    core: [
      { name: "SQL Server" },
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "Redis Cache" },
    ],
    supporting: [
      { name: "SQL Server Profiler" },
      { name: "AS400" },
      { name: "SQLite" },
      { name: "MongoDB (Self-Hosted, Hardened)" },
      { name: "Cosmos DB Gremlin" },
      { name: "Graph Databases" },
      { name: "Firebird" },
      { name: "Oracle" },
      { name: "PowerBI" },
      { name: "SSRS" },
      { name: "SSIS" },
      { name: "ETL Process" },
      { name: "Power Automate" },
      { name: "AmChart" },
      { name: "CanvasJs" },
      { name: "Chart.js" },
      { name: "Star-Schema Modelling" },
      { name: "Stored Procedure Tuning" },
      { name: "Query Optimization" },
    ],
  },
  {
    id: "devops-reliability",
    title: "DevOps, Reliability & Observability",
    label: "DevOps",
    description:
      "Shipping safely and keeping production systems healthy — pipelines, monitoring, and verification.",
    work: [
      {
        title: "Safer releases",
        detail:
          "Blue-green deployments that reduced release downtime, with SAST and DAST checks as quality gates.",
        link: { label: "Scantron", to: "/projects/?search=Scantron" },
      },
      {
        title: "Problems seen early",
        detail:
          "Prometheus, Grafana and Percona PMM watch the application and its databases, and send alerts to Slack.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Build and test pipelines",
        detail:
          "CI/CD in Azure DevOps and GitHub Actions, so every change is built and checked the same way.",
      },
      {
        title: "A production memory leak",
        detail:
          "How I found and fixed a leak in a live .NET application.",
        link: {
          label: "the article",
          to: "https://elanchezhiyan-p.medium.com/our-net-app-was-leaking-memory-and-one-line-of-code-took-down-production-996a98e79a66",
        },
      },
    ],
    core: [
      { name: "CI/CD Pipelines" },
      { name: "Azure DevOps" },
      { name: "GitHub Actions" },
      { name: "Blue-Green Deployments" },
      { name: "Prometheus and Grafana" },
      { name: "Dockerized Backend Services" },
      { name: "Distributed Tracing" },
      { name: "Performance Profiling" },
      { name: "PMM (Percona Monitoring & Management)" },
    ],
    supporting: [
      { name: "MongoDB Query Optimization (WiredTiger)" },
      { name: "Sentry" },
      { name: "SonarCloud" },
      { name: "SAST/DAST" },
      { name: "Slack Alerting" },
      { name: "Secrets & Config Management" },
      { name: "Production Rollouts & Hotfixes" },
      { name: "Incident Response & Postmortems" },
      { name: "New Relic APM for .NET" },
      { name: "Centralized Logging" },
      { name: "Production Debugging" },
      { name: "API Testing (Postman)" },
      { name: "Integration Testing" },
      { name: "Analytics Validation & Event QA" },
      { name: "Production vs Staging Verification" },
      { name: "Regression Testing" },
      { name: "Application Insights" },
      { name: "Container Auto-Scaling" },
    ],
  },
  {
    id: "architecture-practices",
    title: "Architecture & Engineering Practices",
    label: "Architecture",
    description:
      "How the systems are put together — the patterns and tradeoffs behind scalable, resilient platforms.",
    work: [
      {
        title: "Many customers, one platform",
        detail:
          "Multi-tenant SaaS with tenant-aware access, role checks and row-level data isolation.",
      },
      {
        title: "Work that runs in the background",
        detail:
          "Submissions and scoring run asynchronously through Service Bus and Functions.",
        link: { label: "Scantron", to: "/projects/?search=Scantron" },
      },
      {
        title: "Direction for six products",
        detail:
          "I set architecture direction, engineering standards and code reviews for a team of 20+ engineers.",
      },
      {
        title: "Apps that work offline",
        detail:
          "Windows services that store data locally in SQLite first, then sync with the server.",
        link: { label: "RemoteCOM", to: "/projects/?search=RemoteCOM" },
      },
    ],
    core: [
      { name: "SaaS Application Architecture" },
      { name: "Scalable API Design" },
      { name: "Event-Driven Architecture" },
      { name: "Microservices vs Modular Monolith" },
      { name: "Clean Architecture" },
      { name: "Domain-Driven Design (DDD)" },
      { name: "Multi-Tenant SaaS" },
    ],
    supporting: [
      { name: "High-Availability & Fault Tolerance" },
      { name: "Tenant Data Isolation" },
      { name: "Asynchronous Processing" },
      { name: "Caching Strategy" },
      { name: "Offline-First Design" },
      { name: "Solution Proposals & Estimates" },
    ],
  },
  {
    id: "ai-llm",
    title: "AI & LLM Engineering",
    label: "AI",
    description:
      "Production AI features on Azure: retrieval, tool access for models, and evaluating what the model says.",
    work: [
      {
        title: "Answers from your documents",
        detail:
          "A production RAG chatbot with streamed answers, Redis caching and cost tracking per feature. Low-confidence answers go to a person.",
        link: { label: "AI Document Chatbot", to: "/projects/?search=AI%20Document%20Chatbot" },
      },
      {
        title: "Checked before it is shown",
        detail:
          "Clinical recommendations are tested against rules, guidelines and a knowledge graph before anyone sees them.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Safe database access for AI",
        detail:
          "Custom MCP servers that let AI tools read data but never change it.",
        link: { label: "Scantron", to: "/projects/?search=Scantron" },
      },
      {
        title: "Scanned answer sheets",
        detail:
          "A vision model reads marked answers into structured data, with checks for poor scans and doubtful answers.",
        link: { label: "Math Kangaroo", to: "/projects/?search=Math%20Kangaroo" },
      },
    ],
    core: [
      { name: "RAG Pipelines" },
      { name: "Azure OpenAI" },
      { name: "Microsoft Semantic Kernel" },
      { name: "MCP Server Development" },
      { name: "Vector Search and Embeddings" },
    ],
    supporting: [
      { name: "Azure Content Understanding (Microsoft Foundry)" },
      { name: "Azure AI Search" },
      { name: "Knowledge Graphs" },
      { name: "Prompt Engineering" },
      { name: "LLM Evaluation" },
      { name: "Rule-Based Validation" },
      { name: "Vision Model Extraction" },
      { name: "Google Gemini" },
      { name: "Ollama (Local Models)" },
      { name: "Streaming Responses" },
      { name: "Human Review Workflows" },
      { name: "LLM Cost Tracking" },
    ],
  },
  {
    id: "identity-security",
    title: "Identity & Security",
    label: "Security",
    description:
      "Authentication, authorization and hardening for multi-tenant SaaS platforms.",
    work: [
      {
        title: "Single sign-on for institutions",
        detail:
          "SAML 2.0, OpenID Connect and Entra ID sign-in for a course evaluation product.",
        link: { label: "Class Climate Parity", to: "/projects/?search=Class%20Climate%20Parity" },
      },
      {
        title: "Sign-in for SaaS products",
        detail:
          "OAuth 2.0, OpenID Connect and MFA with Entra ID, Azure AD B2C and AWS Cognito.",
      },
      {
        title: "Patient data protection",
        detail:
          "HIPAA-aligned handling of health and personal data, with five access roles.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Hardened production systems",
        detail:
          "Azure Front Door and Barracuda firewall in front, with SAST and DAST checks before release.",
      },
    ],
    core: [
      { name: "OAuth 2.0" },
      { name: "OpenID Connect (OIDC)" },
      { name: "SAML 2.0" },
      { name: "RBAC" },
      { name: "MFA" },
    ],
    supporting: [
      { name: "Azure Key Vault" },
      { name: "Entra ID" },
      { name: "Azure AD B2C" },
      { name: "AWS Cognito" },
      { name: "JWT" },
      { name: "Row-Level Data Isolation" },
      { name: "PHI & PII Handling" },
      { name: "Azure Front Door" },
      { name: "Barracuda Firewall" },
      { name: "SAST/DAST" },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare Interoperability",
    label: "Healthcare",
    description:
      "Standards-based clinical data exchange and decision support.",
    work: [
      {
        title: "One medical record",
        detail:
          "Records from Kno2, Epic and Fasten Health, plus data from Apple Health, Fitbit, Garmin and Strava, brought together for each patient.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Sharing between organizations",
        detail:
          "Record retrieval across healthcare organizations through TEFCA and Individual Access Services.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Support for clinical decisions",
        detail:
          "Decision support across 19 clinical domains, and AI-assisted checks before a visit.",
        link: { label: "TeleMEDix", to: "/projects/?search=TeleMEDix" },
      },
      {
        title: "Discharge summaries as PDFs",
        detail:
          "Reads C-CDA discharge files and turns them into clean, printable summaries.",
        link: { label: "Clinical Discharge PDF Engine", to: "/projects/?search=Clinical%20Discharge%20PDF%20Engine" },
      },
    ],
    core: [
      { name: "FHIR" },
      { name: "HL7" },
      { name: "C-CDA" },
      { name: "SMART on FHIR" },
      { name: "CDSS" },
    ],
    supporting: [
      { name: "TEFCA / Carequality" },
      { name: "SNOMED CT" },
      { name: "ICD-10" },
      { name: "UMLS" },
      { name: "HIPAA" },
      { name: "Kno2" },
      { name: "Epic" },
      { name: "Fasten Health" },
      { name: "Apple HealthKit" },
      { name: "Google Health Connect" },
      { name: "Fitbit, Garmin and Strava" },
      { name: "Individual Access Services (IAS)" },
      { name: "Terminology Mapping" },
    ],
  },
];

/**
 * Real, used skills that don't belong to the 6 engineering/architecture
 * domains above — marketing-analytics tooling and collaboration/delivery
 * practices from the original "Analytics, Tracking & Marketing Tech",
 * "Collaboration & Soft Skills", and "Product, Client & Ownership Skills"
 * categories. Kept (not deleted) but moved out of the main capability
 * grid so they don't dilute the Azure/.NET/architecture positioning —
 * still one click away via "View complete technology inventory".
 */
export const ADDITIONAL_SKILLS: Skill[] = [
  { name: "Google Analytics 4 (GA4)" },
  { name: "Google Tag Manager (GTM)" },
  { name: "Event-Based Analytics Design" },
  { name: "Funnel & User Journey Tracking" },
  { name: "Cross-Domain Tracking" },
  { name: "Client Interaction" },
  { name: "Team Leadership" },
  { name: "Continuous Learning" },
  { name: "Open Source Contributions" },
  { name: "Technical Documentation" },
  { name: "Agile/Scrum Methodologies" },
  { name: "Client Requirement Analysis" },
  { name: "Stakeholder Communication" },
  { name: "End-to-End Feature Ownership" },
  { name: "Cross-Functional Collaboration" },
];

export interface BuildCapability {
  title: string;
  description: string;
}

/**
 * "What I Build" — phrasing pulled directly from the existing Professional
 * Journey / About copy already on this page (scalable cloud solutions,
 * REST APIs, cloud-native applications, CRM integrations), not new claims.
 */
export const WHAT_I_BUILD: BuildCapability[] = [
  {
    title: "Production AI Features",
    description:
      "RAG, Semantic Kernel and custom MCP servers on Azure OpenAI, with confidence-based human review and per-feature cost tracking.",
  },
  {
    title: "Cloud-Native Applications",
    description:
      "Scalable, secure backend systems on .NET Core and Azure — the focus of my work as Team Lead.",
  },
  {
    title: "Enterprise APIs & Web Applications",
    description:
      "REST APIs and web applications built for business clients on .NET Core.",
  },
  {
    title: "CRM & Third-Party Integrations",
    description:
      "Connecting platforms like NetSuite, HubSpot, and ServiceNow into existing business systems.",
  },
  {
    title: "Reliable Production Systems",
    description:
      "Architecture decisions, CI/CD, and observability that keep shipped systems stable under real usage.",
  },
  {
    title: "Healthcare Interoperability & Claims",
    description:
      "Evaluating and integrating clearinghouse and FHIR platforms (Stedi, Healthie, Medplum) for eligibility checks and claims workflows on TeleMEDix.",
  },
];
