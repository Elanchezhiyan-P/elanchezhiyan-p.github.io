import React, { useState } from "react";
import {
  ArrowRight,
  Boxes,
  Check,
  Cloud,
  Cog,
  Database,
  Github,
  Linkedin,
  Mail,
  Plug,
  Send,
  Wrench,
  Clock,
  ShieldCheck,
  Code2,
  Sparkles,
  KanbanSquare,
} from "lucide-react";
import emailjs from "emailjs-com";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { calculateYearsOfExperience } from "@/utils/dateUtils";
import { topmateServices } from "@/data/topmateServices";

const EMAIL = "elanche97@gmail.com";
const LINKEDIN = "https://linkedin.com/in/elanchezhiyan";
const GITHUB = "https://github.com/Elanchezhiyan-P";

const services = [
  {
    icon: Boxes,
    title: "Custom Web Application Development",
    description: "Business applications tailored to specific workflows.",
    items: [
      "ASP.NET Core applications",
      "React and Next.js applications",
      "Admin dashboards",
      "Business management systems",
    ],
  },
  {
    icon: Plug,
    title: "API Development & Integration",
    description: "Connect applications and services through secure, reliable APIs.",
    items: [
      "REST API development",
      "Third-party API integration",
      "Payment gateway integration",
      "Authentication and authorization",
      "Webhooks",
    ],
  },
  {
    icon: Database,
    title: "Database Development & Optimization",
    description: "Improve data management and application performance.",
    items: [
      "SQL Server and PostgreSQL",
      "MongoDB",
      "Database design",
      "Query optimization",
      "Data migration",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud, Hosting & DevOps",
    description: "Deploy and maintain applications on the hosting platform that fits your budget.",
    items: [
      "Azure, AWS, DigitalOcean and Hostinger hosting",
      "VPS, shared and managed hosting setup",
      "Linux server configuration",
      "CI/CD pipelines and Docker",
      "Nginx, IIS, domains and SSL configuration",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Microsoft 365 & Azure Admin Setup",
    description: "Get your organisation's accounts, mail and access set up properly.",
    items: [
      "Microsoft 365 tenant and user setup",
      "Exchange Online mail and domain configuration",
      "Entra ID (Azure AD) and access policies",
      "Azure subscription and resource setup",
      "Domain, DNS and email authentication (SPF, DKIM, DMARC)",
    ],
  },
  {
    icon: KanbanSquare,
    title: "Project Management & DevOps Tooling Setup",
    description: "Set up the tools your team uses to plan, track and ship work.",
    items: [
      "Jira (Kanban/Scrum) projects, workflows and permissions",
      "ClickUp workspaces, spaces and automations",
      "Azure DevOps / Azure Boards, repos and pipelines",
      "Asana, Monday.com and Basecamp setup",
      "GitLab / GitHub repository and CI/CD setup",
      "Team onboarding and migration between tools",
    ],
  },
  {
    icon: Code2,
    title: "PHP & ColdFusion Development",
    description: "New builds and upkeep for PHP and Adobe ColdFusion sites.",
    items: [
      "PHP websites and business portals",
      "Adobe ColdFusion application support",
      "MySQL and SQL Server back ends",
      "Feature additions and bug fixes",
      "Migration to modern stacks",
    ],
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description: "Add practical AI features to the software you already run.",
    items: [
      "Azure OpenAI / OpenAI API integration",
      "Chatbots and document Q&A",
      "AI-assisted workflows and summarisation",
      "Prompt design and cost control",
    ],
  },
  {
    icon: Wrench,
    title: "Application Maintenance & Modernization",
    description: "Improve existing software instead of rebuilding everything.",
    items: [
      "Bug fixing",
      "Performance improvements",
      "Legacy .NET migration",
      "Code refactoring",
      "Application troubleshooting",
    ],
  },
  {
    icon: Cog,
    title: "Business Automation & Integrations",
    description: "Reduce repetitive work through custom automation.",
    items: [
      "Excel and database automation",
      "Automated reports",
      "PDF and invoice generation",
      "Email notifications",
      "Scheduled background jobs",
    ],
  },
];

const packages = [
  {
    tag: "Starter package",
    title: "Bug Fix & Code Troubleshooting",
    price: { inr: "₹2,999", usd: "$39" },
    turnaround: "2–3 working days",
    items: [
      "One small bug investigation and fix",
      "Testing and verification",
      "Delivery documentation",
    ],
  },
  {
    tag: "Popular package",
    title: "REST API Development",
    price: { inr: "₹6,999", usd: "$89" },
    turnaround: "4–5 working days",
    featured: true,
    items: [
      "One small API feature",
      "Database integration",
      "Validation and error handling",
      "Swagger documentation",
    ],
  },
  {
    tag: "Cloud package",
    title: ".NET Application Deployment",
    price: { inr: "₹4,999", usd: "$59" },
    turnaround: "2–3 working days",
    items: [
      "One application deployment",
      "Nginx configuration",
      "SSL setup",
      "Deployment verification",
    ],
  },
];

const techStack = [
  {
    category: "Backend",
    items: [
      "C#", ".NET Core", ".NET Framework", "ASP.NET Core", ".NET MVC", ".NET MAUI",
      "NHibernate", "Windows Services", "Node.js", "Nest.js", "PHP", "ColdFusion",
      "Python", "Flask API",
    ],
  },
  {
    category: "Frontend & Mobile",
    items: ["React", "Next.js", "Angular", "Chart.js", "AmChart", "CanvasJs", "Android & iOS"],
  },
  {
    category: "AI",
    items: [
      "OpenAI / Azure OpenAI", "Groq", "LangChain", "RAG", "Vector DB (FAISS)",
      "Prompt Engineering", ".NET with AI/ML",
    ],
  },
  {
    category: "Database",
    items: [
      "SQL Server", "Azure SQL", "PostgreSQL", "MySQL", "MongoDB", "CosmosDB",
      "Azure Storage Table", "Oracle", "SQLite", "Firebird", "AS400",
    ],
  },
  {
    category: "Cloud & Hosting",
    items: ["Microsoft Azure", "AWS", "DigitalOcean", "Hostinger", "Firebase"],
  },
  { category: "Microsoft 365", items: ["Exchange Online", "Entra ID", "M365 Admin"] },
  { category: "DevOps", items: ["Docker", "GitHub Actions", "Azure DevOps", "GitLab", "Linux", "Nginx"] },
  {
    category: "Integration",
    items: [
      "REST APIs", "OAuth2", "SSO", "Webhooks", "Stripe", "NetSuite", "HubSpot",
      "ConnectWise", "ServiceNow", "EverFi", "Zego Cloud", "ProcessMaker", "QuestionPro",
    ],
  },
  {
    category: "Data & Reporting",
    items: ["Power BI", "Power Automate", "SSRS", "SSIS", "ETL", "Aspose", "Redis Cache"],
  },
  {
    category: "Automation",
    items: ["Selenium", "PhantomJS", "SignalR", "Hangfire", "PLC / RFID integration"],
  },
  {
    category: "Project Tools",
    items: ["Jira", "Azure Boards", "ClickUp", "Basecamp", "Asana", "Monday.com"],
  },
];

// Logos from the open-source Devicon set (pinned version). Items without an
// entry fall back to a gradient dot.
const ICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const logoSlug: Record<string, string> = {
  "C#": "csharp/csharp-original",
  ".NET Core": "dotnetcore/dotnetcore-original",
  ".NET Framework": "dotnetcore/dotnetcore-original",
  "ASP.NET Core": "dotnetcore/dotnetcore-original",
  ".NET MVC": "dotnetcore/dotnetcore-original",
  ".NET MAUI": "dotnetcore/dotnetcore-original",
  "Node.js": "nodejs/nodejs-original",
  "Nest.js": "nestjs/nestjs-original",
  PHP: "php/php-original",
  Python: "python/python-original",
  "Flask API": "flask/flask-original",
  React: "react/react-original",
  "Next.js": "nextjs/nextjs-original",
  Angular: "angular/angular-original",
  "SQL Server": "microsoftsqlserver/microsoftsqlserver-original",
  PostgreSQL: "postgresql/postgresql-original",
  MySQL: "mysql/mysql-original",
  MongoDB: "mongodb/mongodb-original",
  Oracle: "oracle/oracle-original",
  SQLite: "sqlite/sqlite-original",
  "Microsoft Azure": "azure/azure-original",
  AWS: "amazonwebservices/amazonwebservices-original-wordmark",
  DigitalOcean: "digitalocean/digitalocean-original",
  Firebase: "firebase/firebase-original",
  Docker: "docker/docker-original",
  "GitHub Actions": "githubactions/githubactions-original",
  "Azure DevOps": "azuredevops/azuredevops-original",
  GitLab: "gitlab/gitlab-original",
  Linux: "linux/linux-original",
  Nginx: "nginx/nginx-original",
  Jira: "jira/jira-original",
  "Redis Cache": "redis/redis-original",
  Selenium: "selenium/selenium-original",
};

const techRows = [
  techStack.slice(0, 3),
  techStack.slice(3, 7),
  techStack.slice(7),
];

const process = [
  {
    title: "Requirement Discussion",
    description: "Understand your business problem and requirements.",
  },
  {
    title: "Scope & Estimation",
    description: "Define deliverables, cost and timeline.",
  },
  {
    title: "Development",
    description: "Build and test the solution with regular updates.",
  },
  {
    title: "Delivery",
    description: "Deliver source code, documentation and agreed deployment.",
  },
  {
    title: "Post-Delivery Support",
    description: "Provide support according to the agreed terms.",
  },
];

const faqs = [
  {
    q: "Do you work with international clients?",
    a: "Yes. I accept development projects from India, the US, UK and other international markets, subject to project and scheduling requirements.",
  },
  {
    q: "Can you work on existing applications?",
    a: "Yes. I can help with existing .NET applications, bug fixes, enhancements, API integrations and maintenance.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. Monthly maintenance and development support can be arranged.",
  },
  {
    q: "How do payments work?",
    a: "For fixed-scope projects, payment is generally split into an advance and a final milestone payment.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Yes, subject to reviewing and agreeing to the terms.",
  },
];

const serviceOptions = [
  ...services.map((s) => s.title),
  ...packages.map((p) => `Package: ${p.title}`),
  "Not sure yet",
];

const budgetOptions = {
  inr: [
    "Under ₹10,000",
    "₹10,000 – ₹50,000",
    "₹50,000 – ₹2,00,000",
    "₹2,00,000+",
    "Not decided",
  ],
  usd: [
    "Under $200",
    "$200 – $1,000",
    "$1,000 – $5,000",
    "$5,000+",
    "Not decided",
  ],
};

// Visitors in India see INR, everyone else sees USD.
const detectIsIndia = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return true;
  } catch {
    /* ignore */
  }
  return typeof navigator !== "undefined" && /-IN$/i.test(navigator.language);
};

const fieldClass =
  "w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 transition-colors text-sm";

const Services = () => {
  const { toast } = useToast();
  const currency: "inr" | "usd" = detectIsIndia() ? "inr" : "usd";
  const years = Math.floor(calculateYearsOfExperience());
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });

  const whyMe = [
    `${years}+ years of professional software development experience.`,
    "Experience with enterprise-grade applications.",
    "Strong backend and full-stack development capabilities.",
    "Cloud deployment and production troubleshooting experience.",
    "Experience working with international clients and distributed teams.",
    "Focus on maintainable, secure and scalable solutions.",
  ];

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const requestQuote = (service: string) => {
    setForm((f) => ({ ...f, service: `Package: ${service}` }));
    scrollTo("inquiry");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    emailjs
      .send(
        "elan_serviceId",
        "template_contactus",
        {
          from_name: form.name,
          from_email: form.email,
          subject: `Project inquiry: ${form.service}`,
          message: `Service: ${form.service}\nBudget: ${form.budget}\n\n${form.message}`,
        },
        "FYZYdf1_r-enWrKCY"
      )
      .then(
        () => {
          toast({
            title: "Inquiry sent!",
            description: "Thanks — I'll get back to you within 24 hours.",
          });
          setForm({ name: "", email: "", service: "", budget: "", message: "" });
          setSubmitting(false);
        },
        () => {
          toast({
            title: "Failed to send inquiry.",
            description: `Please try again or email ${EMAIL} directly.`,
            variant: "destructive",
          });
          setSubmitting(false);
        }
      );
  };

  const card =
    "rounded-2xl bg-white dark:bg-gray-900 border border-blue-100 dark:border-blue-900 shadow";

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 relative z-10"
      role="main"
      aria-label="Software development services"
    >
      <div className="container mx-auto px-4 py-12 space-y-20">
        {/* 1. Hero */}
        <section className="text-center max-w-3xl mx-auto">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 tracking-widest">
            SOFTWARE DEVELOPMENT SERVICES
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Turning Business Ideas Into Reliable Software Solutions.
          </h1>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 mb-5">
            I help startups, businesses and software companies build, improve
            and maintain scalable applications through reliable development
            services.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {[".NET Development", "API Integration", "Cloud Solutions"].map(
              (t) => (
                <Badge key={t} variant="outline" className="px-3 py-1">
                  {t}
                </Badge>
              )
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => scrollTo("inquiry")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              Get a Free Consultation
            </Button>
            <Button variant="outline" onClick={() => scrollTo("services")}>
              Explore Services <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
          <p className="mt-6 text-sm font-medium text-gray-500 dark:text-gray-400">
            Experienced Development. Practical Solutions. Reliable Delivery.
          </p>
          <button
            type="button"
            onClick={() => scrollTo("book-session")}
            className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Looking for mentoring or a resume review? Book a session →
          </button>
        </section>

        {/* 2. Core services */}
        <section id="services" className="max-w-6xl mx-auto scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
            What I Build
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            Ten service areas covering the full life of your application.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div
                key={s.title}
                data-particle-mask className={`${card} p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <s.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-xs font-semibold text-gray-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  {s.description}
                </p>
                <ul className="space-y-1.5">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Packages */}
        <section id="packages" className="max-w-5xl mx-auto scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
            Specialized Development Packages
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            Fixed-scope work with a clear price and turnaround.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((p) => (
              <div
                key={p.title}
                data-particle-mask className={`${card} p-6 flex flex-col ${
                  p.featured
                    ? "ring-2 ring-blue-500 md:-translate-y-2"
                    : ""
                }`}
              >
                <Badge
                  className={`self-start mb-3 ${
                    p.featured
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                  }`}
                >
                  {p.tag}
                </Badge>
                <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                <div className="mb-4">
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    Starting from
                  </span>
                  <span className="text-3xl font-bold">{p.price[currency]}</span>
                </div>
                <ul className="space-y-2 mb-4 flex-1">
                  {p.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <Clock className="h-3.5 w-3.5" />
                  Estimated turnaround: {p.turnaround}
                </p>
                <Button
                  onClick={() => requestQuote(p.title)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Request a Quote
                </Button>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-5">
            Illustrative introductory pricing in {currency === "inr" ? "INR" : "USD"}. Final quotations depend on scope,
            complexity and infrastructure.
          </p>
        </section>

        {/* 3b. Book a session (merged from the old /book page) */}
        <section id="book-session" className="max-w-6xl mx-auto scroll-mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
            Book a Session
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Mentoring, reviews and consultations by the hour. Bookings are
            handled securely through Topmate (prices in INR).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topmateServices.map((service) => (
              <div
                key={service.id}
                className={`${card} p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  {service.badge && (
                    <Badge className="shrink-0 bg-blue-600 text-white">
                      {service.badge}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 flex-1">
                  {service.description}
                </p>
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  {service.type}
                  {service.duration ? ` • ${service.duration}` : ""}
                </div>
                <div className="mb-4">
                  {service.price === 0 ? (
                    <span className="text-lg font-bold text-green-600">Free</span>
                  ) : service.discountPrice ? (
                    <>
                      <span className="text-lg font-bold text-blue-700 dark:text-blue-400 mr-2">
                        ₹{service.discountPrice}
                      </span>
                      <span className="line-through text-gray-400">
                        ₹{service.price}
                      </span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-blue-700 dark:text-blue-400">
                      ₹{service.price}
                    </span>
                  )}
                </div>
                <Button asChild className="w-full">
                  <a href={service.link} target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Tech stack */}
        <section className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Technology Stack
          </h2>
          <style>{`
            @keyframes tech-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            @keyframes tech-marquee-rev { from { transform: translateX(-50%); } to { transform: translateX(0); } }
            .tech-track { display: flex; width: max-content; gap: 0.75rem; animation: tech-marquee var(--dur, 60s) linear infinite; }
            .tech-track.rev { animation-name: tech-marquee-rev; }
            .tech-row:hover .tech-track, .tech-row:focus-within .tech-track { animation-play-state: paused; }
            @media (prefers-reduced-motion: reduce) { .tech-track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; } .tech-dup { display: none; } }
          `}</style>
          <div className="space-y-4">
            {techRows.map((row, ri) => {
              const chips = row.flatMap((g) =>
                g.items.map((t) => ({ t, c: g.category }))
              );
              return (
                <div
                  key={ri}
                  className="tech-row overflow-hidden py-1"
                  style={{
                    maskImage:
                      "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                  }}
                >
                  <div
                    className={`tech-track ${ri % 2 ? "rev" : ""}`}
                    style={{ ["--dur" as string]: `${chips.length * 3.2}s` }}
                  >
                    {[0, 1].map((copy) => (
                      <div
                        key={copy}
                        className={`flex gap-3 ${copy ? "tech-dup" : ""}`}
                        aria-hidden={copy ? true : undefined}
                      >
                        {chips.map(({ t, c }) => (
                          <div
                            key={`${c}-${t}`}
                            className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-900 border border-blue-100 dark:border-blue-900 shadow-sm"
                          >
                            {logoSlug[t] ? (
                              <img
                                src={`${ICON_BASE}/${logoSlug[t]}.svg`}
                                alt=""
                                loading="lazy"
                                className="h-6 w-6 object-contain rounded bg-white p-0.5 shrink-0"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            ) : (
                              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
                            )}
                            <span className="text-sm font-medium whitespace-nowrap">
                              {t}
                            </span>
                            <span className="text-[10px] uppercase tracking-wide text-gray-400 whitespace-nowrap">
                              {c}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
            Hover to pause.
          </p>
        </section>

        {/* 5. Process */}
        <section className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            How We Work
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {process.map((step, i) => (
              <li key={step.title} data-particle-mask className={`${card} p-5`}>
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold flex items-center justify-center mb-3">
                  {i + 1}
                </div>
                <h3 className="font-semibold mb-1 text-sm">{step.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 6. Why me */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Why Work With Me?
          </h2>
          <ul data-particle-mask className={`${card} p-6 space-y-3`}>
            {whyMe.map((w) => (
              <li key={w} className="flex items-start gap-3 text-sm md:text-base">
                <Check className="h-5 w-5 mt-0.5 shrink-0 text-green-500" />
                {w}
              </li>
            ))}
          </ul>
          <p className="text-center text-sm text-gray-600 dark:text-gray-300 mt-4">
            You work directly with an experienced engineer — not a layer of
            account managers.
          </p>
        </section>

        {/* 7. FAQ */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible data-particle-mask className={`${card} px-6`}>
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-gray-600 dark:text-gray-300">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* 8. Contact */}
        <section id="inquiry" className="max-w-4xl mx-auto scroll-mt-24">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Have a project in mind?
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Let's discuss your requirements and find the right technical
              solution for your business.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <form
              onSubmit={handleSubmit}
              data-particle-mask className={`${card} p-6 space-y-4 md:col-span-3`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sv-name" className="block text-xs font-medium mb-1">
                    Name *
                  </label>
                  <input
                    id="sv-name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="sv-email" className="block text-xs font-medium mb-1">
                    Email *
                  </label>
                  <input
                    id="sv-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sv-service" className="block text-xs font-medium mb-1">
                    Service required *
                  </label>
                  <select
                    id="sv-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="sv-budget" className="block text-xs font-medium mb-1">
                    Budget
                  </label>
                  <select
                    id="sv-budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={fieldClass}
                  >
                    <option value="">Select a range</option>
                    {budgetOptions[currency].map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="sv-message" className="block text-xs font-medium mb-1">
                  Project description *
                </label>
                <textarea
                  id="sv-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${fieldClass} resize-none`}
                  placeholder="What are you looking to build or fix?"
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                {submitting ? "Sending..." : "Start a conversation"}
              </Button>
            </form>
            <div data-particle-mask className={`${card} p-6 md:col-span-2 space-y-4 h-fit`}>
              <h3 className="font-semibold">Or reach me directly</h3>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 text-sm hover:text-blue-600"
              >
                <Mail className="h-5 w-5 text-blue-600" /> {EMAIL}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm hover:text-blue-600"
              >
                <Linkedin className="h-5 w-5 text-blue-600" /> LinkedIn
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm hover:text-blue-600"
              >
                <Github className="h-5 w-5 text-blue-600" /> GitHub
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
