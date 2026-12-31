import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { calculateYearsOfExperience } from "@/utils/dateUtils";
import { normalizePath } from "@/utils/routePath";

const BASE_URL = "https://codebyelan.in";

const breadcrumbMap: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/projects": "Projects",
  "/projects/scantron": "Scantron case study",
  "/projects/clinical-discharge-pdf-engine": "Clinical Discharge PDF Engine case study",
  "/projects/dotnet-api-speed": ".NET API Speed Fix case study",
  "/projects/math-kangaroo": "Math Kangaroo case study",
  "/projects/cadem": "CADEM case study",
  "/projects/telemedix": "TeleMEDix case study",
  "/projects/ai-document-chatbot": "AI Document Chatbot case study",
  "/services": "Services",
  "/blog": "Blog",
  "/blog/app-service-access-restrictions": "Deploying to a restricted App Service",
  "/testimonials": "Testimonials",
  "/contact": "Contact",
};

export const JsonLd = () => {
  const location = useLocation();
  const currentPath = normalizePath(location.pathname);
  // "/projects/scantron" gives "/projects" then "/projects/scantron".
  const trail = currentPath
    .split("/")
    .filter(Boolean)
    .map((_, index, parts) => `/${parts.slice(0, index + 1).join("/")}`);
  const yearsOfExperience = calculateYearsOfExperience();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Elanchezhiyan P",
    url: BASE_URL,
    image: `${BASE_URL}/Elan.jpg`,
    jobTitle: "Team Lead",
    description: `Team Lead and Full Stack .NET Developer with ${yearsOfExperience}+ years of experience in C#, ASP.NET Core, React, Angular, Microsoft Azure, distributed systems and AI engineering. B.E. in Electrical & Electronics Engineering, Anna University.`,
    email: "info@codebyelan.in",
    telephone: "+919942644999",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs: [
      "https://github.com/Elanchezhiyan-P",
      "https://linkedin.com/in/Elanchezhiyan-P",
      "https://medium.com/@elanchezhiyan-p",
    ],
    knowsAbout: [
      ".NET Core",
      "ASP.NET Core",
      "Azure",
      "Azure OpenAI",
      "Semantic Kernel",
      "RAG",
      "Distributed Systems",
      "Microservices",
      "React",
      "TypeScript",
      "SQL Server",
      "Docker",
      "DevOps",
      "Cloud Architecture",
      "CRM Integration",
      "Healthcare Interoperability (FHIR)",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Anna University, Chennai",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Elanchezhiyan P - Portfolio",
    url: BASE_URL,
    description: `Portfolio of Elanchezhiyan P, a Team Lead and Full Stack .NET Developer with ${yearsOfExperience}+ years of experience specializing in .NET, Azure cloud, distributed systems and AI engineering.`,
    author: {
      "@type": "Person",
      name: "Elanchezhiyan P",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      ...trail.map((path, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: breadcrumbMap[path] || "Page",
        item: `${BASE_URL}${path}/`,
      })),
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(personSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
    </Helmet>
  );
};
