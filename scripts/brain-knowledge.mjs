// Writes worker/brain/knowledge.txt: everything Brain, the chat assistant, is
// told about Elanchezhiyan. It is built only from data the site already
// publishes, so read that file to see exactly what Brain can say.
// Run with `npm run brain:knowledge`; `npm run build` runs it too.
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const site = "https://codebyelan.in";
const out = "worker/brain/knowledge.txt";

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  logLevel: "error",
});
const load = (path) => vite.ssrLoadModule(path);
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

const { experiences } = await load("/src/data/experience.ts");
const { caseStudies } = await load("/src/data/caseStudies.ts");
const { offers } = await load("/src/data/offers.ts");
const { certifications } = await load("/src/data/certifications.ts");
const { EXPERTISE_DOMAINS, ADDITIONAL_SKILLS } = await load("/src/data/technicalExpertise.ts");
const { calculateYearsOfExperience } = await load("/src/utils/dateUtils.ts");
await vite.close();

const projects = readJson("src/data/projects.json");
const testimonials = readJson("src/data/testimonials.json");

const list = (items) => items.join(", ");
const names = (skills) => list(skills.map((skill) => skill.name));

const sections = [
  [
    "PROFILE",
    "Name: Elanchezhiyan P, also called Elan.",
    "Role: Team Lead and Full Stack .NET Developer.",
    "Based in: Coimbatore, Tamil Nadu, India.",
    `Experience: ${calculateYearsOfExperience()}+ years.`,
    "Education: B.E. in Electrical and Electronics Engineering, Anna University, Chennai (2015 to 2019).",
    "Availability: open for freelance projects. Visitors can book a 15-minute call to agree a time.",
  ],
  [
    "CONTACT AND PAGES",
    `Contact form: ${site}/contact/`,
    "Email: info@codebyelan.in",
    "Mobile number: +91 9942644999 (also on WhatsApp: https://wa.me/919942644999)",
    "Book a 15-minute call: https://topmate.io/elanchezhiyan_poosamani/1648346",
    "GitHub: https://github.com/Elanchezhiyan-P",
    "LinkedIn: https://linkedin.com/in/Elanchezhiyan-P",
    `Resume: ${site}/resume/Elanchezhiyan_P.pdf`,
    `About: ${site}/about/  Projects: ${site}/projects/  Services: ${site}/services/  Blog: ${site}/blog/  Testimonials: ${site}/testimonials/`,
  ],
  [
    "WORK HISTORY",
    ...experiences.map(
      (job) => `- From ${job.year}: ${job.title}, ${job.company}, ${job.location}. ${job.description}`,
    ),
  ],
  [
    "SKILLS",
    ...EXPERTISE_DOMAINS.map(
      (domain) => `- ${domain.title}: main: ${names(domain.core)}. Also: ${names(domain.supporting)}.`,
    ),
    `- Other: ${names(ADDITIONAL_SKILLS)}.`,
  ],
  [
    "CASE STUDIES",
    ...caseStudies.map((study) =>
      [
        `- ${study.name}: ${study.headline}. ${site}/projects/${study.slug}/`,
        `  ${study.summary}`,
        `  Role: ${study.role}. Stack: ${list(study.stack)}.`,
        `  Results: ${study.results.map((r) => `${r.value}: ${r.detail}`).join("; ")}.`,
        `  Key decisions: ${study.decisions.map((d) => d.title).join("; ")}.`,
      ].join("\n"),
    ),
  ],
  [
    "PROJECTS",
    ...projects.map((project) => {
      const links = ["live", "github", "medium"]
        .filter((key) => project.links?.[key])
        .map((key) => project.links[key]);
      return `- ${project.title} (${project.type}): ${project.description} Stack: ${list(project.technologies)}.${links.length ? ` Links: ${links.join(" ")}` : ""}`;
    }),
  ],
  [
    "SERVICES (no prices are published)",
    ...offers.map(
      (offer) => `- ${offer.name}: ${offer.tagline} Duration: ${offer.duration}. For: ${offer.forWho}`,
    ),
  ],
  [
    "CERTIFICATIONS",
    ...certifications.map((c) => `- ${c.name}, ${c.issuer}, ${c.date}.`),
  ],
  [
    "TESTIMONIALS",
    ...testimonials.map((t) => `- ${t.name}, ${t.role}, ${t.company}: "${t.quote}"`),
  ],
];

const text = `${sections.map((lines) => `## ${lines.join("\n")}`).join("\n\n")}\n`;
writeFileSync(out, text.replace(/\r\n/g, "\n"));
console.log(`Wrote ${out} (${text.length} characters)`);
