import React, { useState } from "react";
import { ArrowRight, ExternalLink, Github, Star, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { calculateYearsOfExperience } from "@/utils/dateUtils";
import { Button } from "@/components/ui/button";
import projectsData from "../data/projects.json";
import SeahorseImage from "@/assets/project/Seahorse.webp";
import MpsImage from "@/assets/project/MPS.webp";
import QueryBuilderImage from "@/assets/project/Querybuilder.webp";
import IcsImage from "@/assets/project/ics_temp.webp";
import ScoutImage from "@/assets/project/Scout.webp";
import IOSBackupToolImage from "@/assets/project/Scout-iOS.webp";
import Qliq1sImage from "@/assets/project/Qliq1s.webp";
import ExpertConnectImage from "@/assets/project/expertconnectlegal.webp";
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
import AnjaneyasAssociatesImage from "@/assets/project/AnjaneyasAssociates.webp";
import ChatbotPdfImage from "@/assets/project/chatbot-pdf.webp";
import TessaImage from "@/assets/project/tessa-windows-assistant.svg";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FanGrid } from "@/components/FanGrid";
import { SplitReveal } from "@/components/SplitReveal";
import { PhoneCarousel } from "@/components/ui/phone-mockups-1-utils/phone-carousel";

const Projects = () => {
  const imageMap = {
    "seahorse-analytics": SeahorseImage,
    "mps-finance": MpsImage,
    "query-builder": QueryBuilderImage,
    ics: IcsImage,
    remotecom: ScoutImage,
    "ios-backup-tool": IOSBackupToolImage,
    qliq1s: Qliq1sImage,
    "expert-connect-legal": ExpertConnectImage,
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
    "anjaneyas-associates": AnjaneyasAssociatesImage,
    "chatbot-pdf": ChatbotPdfImage,
    "tessa-windows-assistant": TessaImage,
  };

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [projects] = useState(projectsData);
  const featuredProjects = projects.filter((p) => p.featured);

  const quickLookIds = [
    "seahorse-analytics",
    "remotecom",
    "telemedix",
    "mps-finance",
    "invoice-pilot",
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
  const query = search.trim().toLowerCase();
  const filteredProjects = projects.filter(
    (p) =>
      (filter === "all" || p.projectType.includes(filter)) &&
      (query === "" ||
        [p.title, p.description, ...p.technologies].some((field) =>
          field.toLowerCase().includes(query)
        ))
  );

  const renderProject = (
    project: (typeof projectsData)[number],
    index: number
  ) => (
        <Card
          data-particle-mask
          key={project.id}
          className={`group overflow-hidden hover:shadow-xl transition-all duration-500 relative ${
            project.featured
              ? "ring-2 ring-blue-500 ring-opacity-50 dark:ring-blue-400 theme-green:ring-green-500 theme-green:dark:ring-green-400 shadow-lg"
              : ""
          }`}
          style={{ animationDelay: `${index * 100}ms` }}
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
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 text-white text-3xl font-bold">
                {project.title.charAt(0)}
              </div>
            )}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-t-blue-500 group-hover:border-l-blue-500 theme-green:group-hover:border-t-green-500 theme-green:group-hover:border-l-green-500 transition-all duration-300" />
          </div>

          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <Badge variant="secondary" className="text-xs">
                {project.projectType[0]}
              </Badge>
              <div className="flex gap-2">
                {project.featured && (
                  <Badge
                    variant="default"
                    className="text-xs bg-blue-500 hover:bg-blue-600 theme-green:bg-green-500 theme-green:hover:bg-green-600"
                  >
                    Featured
                  </Badge>
                )}
              </div>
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
        </Card>
  );

  const browsing = showAll || filter !== "all" || query !== "";

  return (
    <div
      className="container mx-auto px-4 py-20 relative z-10"
      role="main"
      aria-label="Elanchezhiyan's .NET and AI Projects Portfolio"
    >
      {/* Hero: intro on the left, Quick Look carousel on the right */}
      <section
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-12"
        aria-labelledby="projects-heading"
      >
        <div className="text-center lg:text-left">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 tracking-widest">
            PORTFOLIO
          </Badge>
          <h1
            id="projects-heading"
            className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 theme-green:from-green-600 theme-green:to-emerald-600 bg-clip-text text-transparent"
          >
            .NET + AI Projects
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 mb-6">
            Enterprise-grade solutions across healthcare, finance, AI and
            desktop, built for scalability, performance and real-world impact.
          </p>
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 mb-6">
            {[
              { value: `${projects.length}+`, label: "Projects" },
              { value: `${calculateYearsOfExperience()}+`, label: "Years" },
              { value: `${allprojectType.length}`, label: "Project types" },
            ].map((stat) => (
              <div
                key={stat.label}
                data-particle-mask
                className="rounded-xl bg-white dark:bg-gray-900 border border-blue-100 dark:border-blue-900 px-3 py-4 text-center shadow-sm"
              >
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 theme-green:text-green-600">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600 theme-green:from-green-600 theme-green:to-emerald-600 text-white">
              <Link to="/services">
                Start a project
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative min-w-0 overflow-hidden py-4">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-blue-400/20 to-purple-400/20 blur-3xl"
          />
          <div className="scale-[0.75] xl:scale-90 origin-center">
            <PhoneCarousel images={quickLookImages} variant="tablet" />
          </div>
        </div>
      </section>

      {/* Toolbar: search + horizontally scrollable category tabs */}
      <div
        className="mb-12 rounded-2xl bg-white dark:bg-gray-900 border border-blue-100 dark:border-blue-900 shadow-sm p-4 space-y-4"
        data-particle-mask
        role="region"
        aria-label="Project search and filters"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by name, tech, or keyword…"
            aria-label="Search projects"
            className="w-full pl-9 pr-9 py-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 theme-green:focus:ring-green-400"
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
        <div
          className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Project categories"
        >
          {["all", ...[...allprojectType].sort((x, y) => x.localeCompare(y))].map(
            (tech) => {
              const active = filter === tech;
              const count =
                tech === "all"
                  ? projects.length
                  : projects.filter((p) => p.projectType.includes(tech)).length;
              return (
                <button
                  key={tech}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tech)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
                    active
                      ? "bg-blue-600 theme-green:bg-green-600 border-transparent text-white"
                      : "border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                  }`}
                >
                  {tech === "all" ? "All Projects" : tech}
                  <span
                    className={`text-xs rounded-full px-1.5 ${
                      active
                        ? "bg-white/20"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            }
          )}
        </div>
      </div>

      {browsing ? (
        <div id="all-projects">
          <FanGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(renderProject)}
          </FanGrid>
          {filteredProjects.length === 0 && (
            <p className="text-center text-gray-500 mt-8">
              No projects match your search.
            </p>
          )}
          {showAll && filter === "all" && query === "" && (
            <div className="text-center mt-10">
              <Button variant="outline" onClick={() => setShowAll(false)}>
                Show featured only
              </Button>
            </div>
          )}
        </div>
      ) : (
        <>
      {/* Featured Projects */}
      <div className="mb-16" role="region" aria-label="Featured projects">
        <SplitReveal
          as="h2"
          className="text-2xl md:text-3xl font-bold text-center mb-8"
        >
          Featured Projects
        </SplitReveal>
        <FanGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map(renderProject)}
        </FanGrid>
      </div>

      {/* View All Projects */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          View All Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Explore all {projects.length} projects across different technologies
          and domains.
        </p>
        <Button
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          aria-controls="all-projects"
        >
          {showAll ? "Hide All Projects" : `View All ${projects.length} Projects`}
        </Button>
      </div>
        </>
      )}
    </div>
  );
};

export default Projects;
