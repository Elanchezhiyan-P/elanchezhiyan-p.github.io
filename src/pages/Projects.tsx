import React, { useState } from "react";
import { ExternalLink, Github, Filter, Star, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Helmet } from "react-helmet-async";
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
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PhoneCarousel } from "@/components/ui/phone-mockups-1-utils/phone-carousel";
import { motion, useReducedMotion } from "motion/react";
const MotionCard = motion.create(Card);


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
  const [search, setSearch] = useState("");
  const [projects] = useState(() => projectsData.filter((p) => !p.hidden));

  const quickLookIds = [
    "seahorse-analytics",
    "remotecom",
    "telemedix",
    "smart-finance-system",
    "clinical-discharge-pdf-engine",
  ];
  const quickLookImages = quickLookIds
    .map((id) => {
      const project = projects.find((p) => p.id === id);
      return project ? { src: imageMap[id], alt: project.title } : null;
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
  const filteredProjects = query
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

      {/* Quick Look + Filters */}
      <div className="mb-8 md:mb-12 glass rounded-2xl md:rounded-3xl p-4 md:p-8 border border-white/20 backdrop-blur-xl">
        <h2 className="text-center text-lg md:text-xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 theme-green:from-green-600 theme-green:dark:from-green-400 theme-green:to-emerald-600 theme-green:dark:to-emerald-400 bg-clip-text text-transparent">
          Quick Look
        </h2>
        <PhoneCarousel images={quickLookImages} variant="tablet" />

        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
          <div className="relative max-w-md mx-auto mb-4 md:mb-6">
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

                    <div className="space-y-2 sm:hidden"><span className="block text-sm font-semibold text-gray-700 dark:text-gray-200">Filter projects</span><Select value={filter} onValueChange={setFilter}><SelectTrigger aria-label="Filter projects" className="h-auto min-h-12 gap-2 rounded-xl [&>span]:line-clamp-2 border-blue-200 theme-green:border-green-200 bg-white px-3 font-medium shadow-sm transition-colors hover:border-blue-400 theme-green:hover:border-green-400 focus:ring-blue-500 theme-green:focus:ring-green-500 dark:border-blue-900 theme-green:dark:border-green-900 dark:bg-gray-900 [&>span]:flex-1 [&>span]:text-left"><Filter className="h-4 w-4 shrink-0 text-blue-600 theme-green:text-green-700 dark:text-blue-400 theme-green:dark:text-green-400" /><SelectValue /></SelectTrigger><SelectContent position="popper" sideOffset={6} className="max-h-[50vh] w-[var(--radix-select-trigger-width)] rounded-xl border-blue-100 theme-green:border-green-100 bg-white p-1 shadow-xl dark:border-blue-900 theme-green:dark:border-green-900 dark:bg-gray-900"><SelectItem value="all" className="my-0.5 rounded-lg py-3 font-medium focus:bg-blue-50 theme-green:focus:bg-green-50 focus:text-blue-700 theme-green:focus:text-green-700 data-[state=checked]:bg-blue-50 theme-green:data-[state=checked]:bg-green-50 data-[state=checked]:text-blue-700 theme-green:data-[state=checked]:text-green-700 dark:focus:bg-blue-950 theme-green:dark:focus:bg-green-950 dark:focus:text-blue-200 theme-green:dark:focus:text-green-200 dark:data-[state=checked]:bg-blue-950 theme-green:dark:data-[state=checked]:bg-green-950 dark:data-[state=checked]:text-blue-200 theme-green:dark:data-[state=checked]:text-green-200">All Projects</SelectItem>{allprojectType.slice(0, 100).sort((a, b) => a.localeCompare(b)).map((tech) => <SelectItem key={tech} value={tech} className="my-0.5 rounded-lg py-3 font-medium focus:bg-blue-50 theme-green:focus:bg-green-50 focus:text-blue-700 theme-green:focus:text-green-700 data-[state=checked]:bg-blue-50 theme-green:data-[state=checked]:bg-green-50 data-[state=checked]:text-blue-700 theme-green:data-[state=checked]:text-green-700 dark:focus:bg-blue-950 theme-green:dark:focus:bg-green-950 dark:focus:text-blue-200 theme-green:dark:focus:text-green-200 dark:data-[state=checked]:bg-blue-950 theme-green:dark:data-[state=checked]:bg-green-950 dark:data-[state=checked]:text-blue-200 theme-green:dark:data-[state=checked]:text-green-200">{tech}</SelectItem>)}</SelectContent></Select></div>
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
      </div>

      {/* All Projects Grid */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16 text-gray-500 dark:text-gray-400">
          No projects match "{search}". Try a different keyword.
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredProjects.map((project, index) => (
          <MotionCard
            key={project.id}
            className={`group overflow-hidden hover:shadow-xl transition-shadow duration-500 relative ${
              project.featured
                ? "ring-2 ring-blue-500 ring-opacity-50 dark:ring-blue-400 theme-green:ring-green-500 theme-green:dark:ring-green-400 shadow-lg"
                : ""
            }`}
            initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-32px" }} transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : (index % 3) * 0.08 }}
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
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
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

              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant={project.links?.github ? "outline" : "secondary"}
                  asChild={!!project.links?.github}
                  disabled={!project.links?.github}
                  className={`flex-1 group/btn transition-all duration-300 ${
                    project.links?.github
                      ? "hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                      : "opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {project.links?.github ? (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 justify-center py-2.5"
                    >
                      <Github className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" />
                      <span className="font-semibold text-gray-700 dark:text-gray-300">
                        View Code
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 justify-center py-2.5">
                      <Github className="h-4 w-4" />
                      <span className="font-semibold">View Code</span>
                    </div>
                  )}
                </Button>

                <Button
                  size="sm"
                  variant={project.links?.live ? "default" : "secondary"}
                  asChild={!!project.links?.live}
                  disabled={!project.links?.live}
                  className={`flex-1 transition-all duration-300 ${
                    project.links?.live
                      ? "bg-blue-600 hover:bg-blue-700 theme-green:bg-green-600 theme-green:hover:bg-green-700 text-white shadow-sm hover:shadow-md transform hover:scale-105"
                      : "opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {project.links?.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 justify-center py-2.5 font-semibold"
                    >
                      <ExternalLink className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 justify-center py-2.5 font-semibold">
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </div>
                  )}
                </Button>
              </div>
            </CardContent>
          </MotionCard>
        ))}
      </div>
    </div>
    </>
  );
};

export default Projects;
