/** Work history, shown on the About page and given to Brain, the chat assistant. */
export interface Experience {
  year: string;
  title: string;
  company: string;
  location: string;
  type: "job" | "promotion";
  intro?: string;
  description: string;
  companyWebsite?: string;
}

export const experiences: Experience[] = [
  {
    year: "2018 May",
    title: "Android Developer (Internship)",
    company: "LepoCube Technologies",
    location: "Erode, Tamilnadu, India",
    type: "job" as const,
    intro:
      "Built real-world Android apps as part of a hands-on internship, focusing on code quality and performance.",
    description:
      "Designed and optimized Android applications across diverse domains, enhancing performance, compatibility, and user experience through efficient coding, third-party integrations, and data-driven improvements.",
    companyWebsite: "https://lepocube-assistech.in",
  },
  {
    year: "2019 Aug",
    title: "Technical Associate",
    company: "Encore Theme Technologies Pvt Ltd (now Uncia)",
    location: "Chennai, India",
    type: "job" as const,
    intro:
      "Joined a growing tech team, contributing to enterprise support systems, reporting and client-facing integrations.",
    description:
      "Delivered end-to-end technical support, built ETL pipelines that raised reporting efficiency by 25% and removed 15+ hours of weekly manual effort, collaborated cross-functionally to enhance product performance, and enabled client success through troubleshooting, training, and documentation. Left in April 2021.",
    companyWebsite: "https://uncia.ai",
  },
  {
    year: "2021 Apr",
    title: ".NET Developer",
    company: "App Innovation Technologies Pvt Ltd",
    location: "Coimbatore, Tamil Nadu, India",
    type: "job" as const,
    intro:
      "Focused on .NET and Azure to develop scalable web applications and REST APIs for business clients.",
    description:
      "Developed web applications and REST APIs in C#, ASP.NET Core and ASP.NET MVC with SQL Server and Entity Framework Core, built SSIS data pipelines, and optimized stored procedures for reporting workloads.",
    companyWebsite: "https://aitechindia.com",
  },
  {
    year: "2023 Feb",
    title: "Senior Software Developer",
    company: "App Innovation Technologies Pvt Ltd",
    location: "Coimbatore, Tamil Nadu, India",
    type: "promotion" as const,
    intro:
      "Elevated to a senior role, specializing in cloud architecture, performance optimization, and DevOps practices.",
    description:
      "Built REST APIs serving 50K+ daily requests and cut response times by about 30%, architected multi-tenant SaaS with OAuth 2.0, OIDC and MFA, built event-driven processing on Azure Service Bus, Event Grid and Functions, led feature delivery for a small team, and mentored junior developers.",
    companyWebsite: "https://aitechindia.com",
  },
  {
    year: "2025 Jul",
    title: "Team Lead",
    company: "App Innovation Technologies Pvt Ltd",
    location: "Coimbatore, Tamil Nadu, India",
    type: "promotion" as const,
    intro:
      "Leads a 20+ engineer cross-functional team delivering six concurrent products for international clients, and mentored 8 developers.",
    description:
      "Sets architecture direction and engineering standards across REST APIs on .NET 8/10, multi-tenant SaaS and identity, event-driven processing on Service Bus, Event Grid and Functions, and production AI (RAG, Semantic Kernel, MCP servers). Runs CI/CD with quality gates and blue-green releases, and supports pre-sales solutioning (proposals, estimates, SOWs, RFPs).",
    companyWebsite: "https://aitechindia.com",
  },
];
