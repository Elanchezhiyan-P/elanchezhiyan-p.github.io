import React, { useEffect, useRef, useState } from "react";
import { BookOpen, ExternalLink, Github, Filter, LogIn, Star, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyFeature, CaseStudyLink } from "@/components/CaseStudyLinks";
import { ReviewQuote } from "@/components/ReviewQuote";
import { ExpertiseScene } from "@/components/ExpertiseScene";
import { caseStudies, caseStudyFor } from "@/data/caseStudies";
import { sentenceForProject } from "@/data/relatedTestimonials";
import { FilterSelect } from "@/components/FilterSelect";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import projectsData from "../data/projects.json";
import SeahorseImage from "@/assets/project/Seahorse.webp";
import MpsImage from "@/assets/project/MPS.webp";
import QueryBuilderImage from "@/assets/project/Querybuilder.webp";
import IcsImage from "@/assets/project/ICS.webp";
import ScoutImage from "@/assets/project/Scout.webp";
import IOSBackupToolImage from "@/assets/project/Scout-iOS.webp";
import Qliq1sImage from "@/assets/project/Qliq1s.webp";
import ExpertConnectImage from "@/assets/project/expertconnectlegal.webp";
import AnjaneyasAssociatesImage from "@/assets/project/anjaneyas-associates.webp";
import KuralInsightsImage from "@/assets/project/kural-insights.webp";
import GitHubUserSearchImage from "@/assets/project/github-user-search.webp";
import WorldCountryExplorerImage from "@/assets/project/WorldCountryExplorer.webp";
import TamilSongDownloaderImage from "@/assets/project/tamilsongdownloader.webp";
import BlogSubscriptionImage from "@/assets/project/BlogSubscriptionSystem.webp";
import SSOIntegrationImage from "@/assets/project/SSOIntegration.webp";
import NetimobiledeviceImage from "@/assets/project/Netimobiledevice.webp";
import HeicJpegToolkitImage from "@/assets/project/HeicJpegToolkit.webp";
import ArcticCodeImage from "@/assets/project/arctic-code.webp";
import TeleMedixImage from "@/assets/project/telemedix.webp";
import InvoicePilotImage from "@/assets/project/invoice-pdf-image.webp";
import GoHighLevelImage from "@/assets/project/GoHighLevelImage.webp";
import ClinicalDischargePdfImage from "@/assets/project/ClinicalDischargePdf.webp";
import SmartFinanceSystemImage from "@/assets/project/SmartFinanceSystem.webp";
import PythonPackageVisualizerImage from "@/assets/project/python-package-visualizer.webp";
import MathKangarooImage from "@/assets/project/Mathkangaroo.webp";
import MathKangarooTeamImage from "@/assets/project/Mathkangaroo-Team.webp";
import ScantronImage from "@/assets/project/Scantron.webp";
import AiDocumentChatbotImage from "@/assets/project/AiDocumentChatbot.webp";
import TitaniumWebProxyImage from "@/assets/project/TitaniumWebProxy.webp";
import Html2CanvasImage from "@/assets/project/Html2Canvas.webp";
import ClassClimateParityImage from "@/assets/project/ClassClimateParity.webp";
import PenvascImage from "@/assets/project/Penvasc.webp";
import TessaImage from "@/assets/project/tessa.webp";
import SeahorsePreview from "@/assets/project/preview/Seahorse.webp";
import ScoutPreview from "@/assets/project/preview/Scout.webp";
import TelemedixPreview from "@/assets/project/preview/telemedix.webp";
import SmartFinanceSystemPreview from "@/assets/project/preview/SmartFinanceSystem.webp";
import ClinicalDischargePdfPreview from "@/assets/project/preview/ClinicalDischargePdf.webp";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PhoneCarousel } from "@/components/ui/phone-mockups-1-utils/phone-carousel";
import { motion, useReducedMotion } from "@/lib/motion";
const MotionCard = motion.create(Card);

interface ProjectLinksProps {
  links: { github?: string; live?: string; liveRequiresSignIn?: boolean };
  /** The card already has a case study button, so these links step back. */
  secondary?: boolean;
}

/** Says which links exist without guessing why the others do not. */
const linkNote = ({ github, live, liveRequiresSignIn }: ProjectLinksProps["links"]) => {
  if (!github && !live) return "No code or live demo link is available for this project.";
  return [
    liveRequiresSignIn && "The live site opens a sign-in page and needs an account.",
    !github && "No code link is available.",
    !live && "No live demo link is available.",
  ]
    .filter(Boolean)
    .join(" ");
};

const ProjectLinks: React.FC<ProjectLinksProps> = ({ links, secondary }) => {
  const note = secondary && !links.liveRequiresSignIn ? "" : linkNote(links);
  return (
    <>
      {(links.github || links.live) && (
        <div className="flex gap-3">
          {links.github && (
            <Button
              size="sm"
              variant="outline"
              asChild
              className="flex-1 group/btn transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
            >
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 justify-center py-2.5"
              >
                <Github className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" />
                <span className="font-semibold text-gray-700 dark:text-gray-300">
                  View Code
                </span>
              </a>
            </Button>
          )}
          {links.live && (
            <Button
              size="sm"
              asChild
              variant={secondary ? "outline" : "default"}
              className={`flex-1 transition-all duration-300 ${
                secondary
                  ? "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-800"
                  : "bg-blue-600 hover:bg-blue-700 theme-green:bg-green-700 theme-green:hover:bg-green-800 text-white shadow-sm hover:shadow-md"
              }`}
            >
              <a
                href={links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 justify-center py-2.5 font-semibold"
              >
                {links.liveRequiresSignIn ? <LogIn className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                <span>{links.liveRequiresSignIn ? "Live Site (Sign-in)" : "Live Demo"}</span>
              </a>
            </Button>
          )}
        </div>
      )}
      {note && (
        <p className="mt-3 text-xs leading-relaxed text-gray-600 dark:text-gray-300">{note}</p>
      )}
    </>
  );
};

const Projects = () => {
  const reduce = useReducedMotion();
  const imageMap = {
    "seahorse-analytics": SeahorseImage,
    "mps-finance": MpsImage,
    "query-builder": QueryBuilderImage,
    ics: IcsImage,
    remotecom: ScoutImage,
    "ios-backup-tool": IOSBackupToolImage,
    qliq1s: Qliq1sImage,
    "expert-connect-legal": ExpertConnectImage,
    "anjaneyas-associates": AnjaneyasAssociatesImage,
    "kural-insights": KuralInsightsImage,
    "gitHub-user-search": GitHubUserSearchImage,
    "world-country-explorer": WorldCountryExplorerImage,
    "tamil-song-downloader": TamilSongDownloaderImage,
    "blog-subscription-system": BlogSubscriptionImage,
    SSOIntegrationSolution: SSOIntegrationImage,
    Netimobiledevice: NetimobiledeviceImage,
    HeicJpegToolkit: HeicJpegToolkitImage,
    ArcticCodeVaultContributor: ArcticCodeImage,
    telemedix: TeleMedixImage,
    "invoice-pilot": InvoicePilotImage,
    ghl: GoHighLevelImage,
    "clinical-discharge-pdf-engine": ClinicalDischargePdfImage,
    "smart-finance-system": SmartFinanceSystemImage,
    "python-package-visualizer": PythonPackageVisualizerImage,
    "math-kangaroo": MathKangarooImage,
    "math-kangaroo-team": MathKangarooTeamImage,
    penvasc: PenvascImage,
    "class-climate-parity": ClassClimateParityImage,
    scantron: ScantronImage,
    "ai-document-chatbot": AiDocumentChatbotImage,
    "titanium-web-proxy": TitaniumWebProxyImage,
    html2canvas: Html2CanvasImage,
    "tessa-windows-assistant": TessaImage,
  };

  const [filter, setFilter] = useState("all");
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const searchRef = useRef<HTMLDivElement>(null);
  const openedFromLink = searchParams.has("search");
  useEffect(() => {
    // A link such as /projects/?search=TeleMEDix should land on the result.
    if (!openedFromLink) return;
    const timer = setTimeout(
      () => searchRef.current?.scrollIntoView({ block: "start" }),
      100,
    );
    return () => clearTimeout(timer);
  }, [openedFromLink]);
  const caseStudiesRef = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash !== "#case-studies") return;
    const timer = setTimeout(
      () => caseStudiesRef.current?.scrollIntoView({ block: "start" }),
      100,
    );
    return () => clearTimeout(timer);
  }, [hash]);
  const [projects] = useState(() => projectsData.filter((p) => !p.hidden));

  // Smaller copies: these frames are at most 380px wide and load first.
  const quickLookPreviews = {
    "seahorse-analytics": SeahorsePreview,
    remotecom: ScoutPreview,
    telemedix: TelemedixPreview,
    "smart-finance-system": SmartFinanceSystemPreview,
    "clinical-discharge-pdf-engine": ClinicalDischargePdfPreview,
  };
  const quickLookImages = Object.entries(quickLookPreviews)
    .map(([id, src]) => {
      const project = projects.find((p) => p.id === id);
      return project ? { src, alt: project.title } : null;
    })
    .filter((item): item is { src: string; alt: string } => item !== null);

  // Extract unique technologies from the projects
  const allprojectType = Array.from(
    new Set(projects.flatMap((p) => p.projectType))
  );

  // Filter projects by selected technology or show all
  const typeFilteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.projectType.includes(filter));

  // Then narrow further by a free-text search across title, description, and tech stack
  const query = search.trim().toLowerCase();
  // A full project title shows just that project, so "ICS" does not also match "analytics".
  const exactMatches = typeFilteredProjects.filter(
    (p) => p.title.toLowerCase() === query,
  );
  const filteredProjects = exactMatches.length
    ? exactMatches
    : query
    ? typeFilteredProjects.filter((p) =>
        [p.title, p.description, ...p.technologies].some((field) =>
          field.toLowerCase().includes(query)
        )
      )
    : typeFilteredProjects;

  return (
    <>
      <Helmet>
        <title>Projects - Elanchezhiyan P | Portfolio & Case Studies</title>
        <meta
          name="description"
          content="Explore Elanchezhiyan P's portfolio of enterprise-grade applications including .NET applications, Azure cloud solutions, CRM integrations, and modern web technologies. 30+ projects completed."
        />
        <meta
          name="keywords"
          content="Elanchezhiyan P, Projects, Portfolio, .NET Projects, Azure Projects, CRM Integration, Web Applications, Software Development"
        />
        <meta
          property="og:title"
          content="Projects - Elanchezhiyan P | Portfolio & Case Studies"
        />
        <meta
          property="og:description"
          content="Explore a portfolio of enterprise-grade applications built for scalability, performance, and impact."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://codebyelan.in/projects/" />
      </Helmet>
      <div className="container mx-auto px-4 py-8 md:py-20">
        <div className="text-center mb-8 md:mb-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">Projects</h1>
        <p className="text-base md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore a portfolio of enterprise-grade applications built for
          scalability, performance, and impact.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="mb-6 md:mb-8 glass rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/20 backdrop-blur-xl">
        <div ref={searchRef} className="relative max-w-md mx-auto mb-4 scroll-mt-24 md:mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects"
            className="w-full pl-9 pr-9 py-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 theme-green:dark:focus:ring-green-500 theme-green:focus:ring-green-400 transition-shadow"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <FilterSelect
          label="Filter projects"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All Projects" },
            ...[...allprojectType]
              .sort((a, b) => a.localeCompare(b))
              .map((type) => ({ value: type, label: type })),
          ]}
        />
        <div className="hidden sm:flex flex-wrap gap-2 justify-center">
          <div className="group relative">
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-t-blue-500 group-hover:border-l-blue-500 theme-green:group-hover:border-t-green-500 theme-green:group-hover:border-l-green-500 transition-all duration-300 rounded-md" />
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              size="sm"
              className={`relative z-10 transition-all duration-300 ${
                filter === "all"
                  ? "bg-blue-600 text-white shadow-sm hover:bg-blue-700 theme-green:bg-green-700 theme-green:hover:bg-green-800"
                  : "hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300 hover:border-blue-300 dark:hover:border-blue-600 theme-green:hover:bg-green-50 theme-green:hover:text-green-700 theme-green:dark:hover:bg-green-950 theme-green:dark:hover:text-green-300 theme-green:hover:border-green-300 theme-green:dark:hover:border-green-600"
              }`}
            >
              <Filter className="h-4 w-4" />
              All Projects
            </Button>
          </div>
          {allprojectType
            .slice(0, 100)
            .sort((a, b) => a.localeCompare(b))
            .map((tech) => (
              <div key={tech} className="group relative">
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-t-blue-500 group-hover:border-l-blue-500 theme-green:group-hover:border-t-green-500 theme-green:group-hover:border-l-green-500 transition-all duration-300 rounded-md" />
                <Button
                  variant={filter === tech ? "default" : "outline"}
                  onClick={() => setFilter(tech)}
                  size="sm"
                  className={`relative z-10 transition-all duration-300 ${
                    filter === tech
                      ? "bg-blue-600 text-white shadow-sm hover:bg-blue-700 theme-green:bg-green-700 theme-green:hover:bg-green-800"
                      : "hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300 hover:border-blue-300 dark:hover:border-blue-600 theme-green:hover:bg-green-50 theme-green:hover:text-green-700 theme-green:dark:hover:bg-green-950 theme-green:dark:hover:text-green-300 theme-green:hover:border-green-300 theme-green:dark:hover:border-green-600"
                  }`}
                >
                  {tech}
                </Button>
              </div>
            ))}
        </div>
      </div>

      {!query && filter === "all" && (
        <section
          ref={caseStudiesRef}
          id="case-studies"
          aria-labelledby="case-studies-title"
          className="mb-10 scroll-mt-24 md:mb-14"
        >
          <h2 id="case-studies-title" className="font-plex text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Case studies
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-300">What the problem was, what I did and why.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li className="sm:col-span-2">
              <CaseStudyFeature study={caseStudyFor("dotnet-api-speed")!} />
            </li>
            {caseStudies
              .filter((study) => study.slug !== "dotnet-api-speed")
              .map((study) => (
                <li key={study.slug}>
                  <CaseStudyLink study={study} layout="card" />
                </li>
              ))}
          </ul>
        </section>
      )}

      {/* Quick Look steps aside during a search or filter, so the results follow the controls. */}
      {!query && filter === "all" && (
        <div className="mb-8 md:mb-12 glass rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/20 backdrop-blur-xl">
          <h2 className="text-center text-lg md:text-xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 theme-green:from-green-600 theme-green:dark:from-green-400 theme-green:to-emerald-600 theme-green:dark:to-emerald-400 bg-clip-text text-transparent">
            Quick Look
          </h2>
          <PhoneCarousel images={quickLookImages} variant="tablet" />
        </div>
      )}

      {/* All Projects Grid */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-gray-500 dark:text-gray-400">
          No projects match "{search}". Try a different keyword.
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredProjects.map((project, index) => {
          const caseStudy = caseStudyFor(project.id);
          // The case study page carries the review for projects that have one.
          const review = caseStudy ? undefined : sentenceForProject(project.id);
          return (
          <MotionCard
            key={project.id}
            className={`group overflow-hidden hover:shadow-xl transition-shadow duration-500 relative ${
              project.featured
                ? "ring-2 ring-blue-500 ring-opacity-50 dark:ring-blue-400 theme-green:ring-green-500 theme-green:dark:ring-green-400 shadow-lg"
                : ""
            }`}
            initial={reduce || openedFromLink ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-32px" }} transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : (index % 3) * 0.08 }}
          >
            {project.featured && (
              <div className="absolute top-3 right-3 z-10">
                <div className="bg-blue-500 theme-green:bg-green-500 text-white rounded-full p-1.5 shadow-lg">
                  <Star className="h-4 w-4 fill-current" />
                </div>
              </div>
            )}
            <div className="relative overflow-hidden aspect-video">
              {imageMap[project.id] ? (
                <img
                  src={imageMap[project.id]}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : caseStudy ? (
                <div className="h-full bg-blue-100 p-3 dark:bg-slate-800 theme-green:bg-green-100 theme-green:dark:bg-slate-800">
                  <ExpertiseScene id={caseStudy.scene} />
                </div>
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-700 theme-green:from-green-600 theme-green:to-emerald-700 px-4 text-center text-lg font-bold text-white"
                  role="img"
                  aria-label={project.title}
                >
                  {project.title}
                </div>
              )}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-t-blue-500 group-hover:border-l-blue-500 theme-green:group-hover:border-t-green-500 theme-green:group-hover:border-l-green-500 transition-all duration-300" />
            </div>

            <CardContent className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <Badge variant="secondary" className="text-xs whitespace-nowrap">
                  {project.projectType}
                </Badge>
                {project.featured && (
                  <Badge
                    variant="default"
                    className="text-xs text-white bg-blue-600 hover:bg-blue-700 theme-green:bg-green-700 theme-green:hover:bg-green-800"
                  >
                    Featured
                  </Badge>
                )}
              </div>

              <h3 className="font-bold mb-3 group-hover:text-blue-600 theme-green:group-hover:text-green-600 transition-colors line-clamp-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {project.technologies.slice(0, 3).map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
                {project.technologies.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{project.technologies.length - 3}
                  </Badge>
                )}
              </div>

              {caseStudy && (
                <Link
                  to={`/projects/${caseStudy.slug}/`}
                  className="mb-3 flex min-h-11 items-center justify-center gap-2 rounded-md bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 theme-green:bg-green-700 theme-green:hover:bg-green-800 theme-green:focus-visible:ring-green-600"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Read the case study
                </Link>
              )}

              <ProjectLinks links={project.links} secondary={Boolean(caseStudy)} />
              {review && <ReviewQuote review={review} className="mt-5" />}
            </CardContent>
          </MotionCard>
          );
        })}
      </div>
    </div>
    </>
  );
};

export default Projects;
