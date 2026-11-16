import React, { useState } from "react";
import { ExternalLink, Github, Filter, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import projectsData from "../data/projects.json";
import SeahorseImage from "@/assets/project/Seahorse.png";
import MpsImage from "@/assets/project/MPS.jpg";
import QueryBuilderImage from "@/assets/project/Querybuilder.png";
import IcsImage from "@/assets/project/ics_temp.jpg";
import ScoutImage from "@/assets/project/Scout.jpg";
import IOSBackupToolImage from "@/assets/project/Scout-iOS.png";
import Qliq1sImage from "@/assets/project/Qliq1s.jpg";
import ExpertConnectImage from "@/assets/project/expertconnectlegal.png";
import KuralInsightsImage from "@/assets/project/kural-insights.png";
import GitHubUserSearchImage from "@/assets/project/github-user-search.png";
import WorldCountryExplorerImage from "@/assets/project/WorldCountryExplorer.png";
import TamilSongDownloaderImage from "@/assets/project/tamilsongdownloader.png";
import BlogSubscriptionImage from "@/assets/project/BlogSubscriptionSystem.png";
import SSOIntegrationImage from "@/assets/project/SSOIntegration.png";
import NetimobiledeviceImage from "@/assets/project/Netimobiledevice.png";
import HeicJpegToolkitImage from "@/assets/project/HeicJpegToolkit.png";
import ArcticCodeImage from "@/assets/project/arctic-code.png";
import TeleMedixImage from "@/assets/project/telemedix.png";
import InvoicePilotImage from "@/assets/project/invoice-pdf-image.png";
import GoHighLevelImage from "@/assets/project/GoHighLevelImage.png";
import AnjaneyasAssociatesImage from "@/assets/project/anjaneyasassociates.png";
import ChatbotPdfImage from "@/assets/project/chatbot-pdf.png";
import TessaImage from "@/assets/project/tessa-windows-assistant.svg";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
  const [projects] = useState(projectsData);

  // Extract unique technologies from the projects
  const allprojectType = Array.from(
    new Set(projects.flatMap((p) => p.projectType))
  );

  // Filter projects by selected technology or show all
  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.projectType.includes(filter));

  return (
    <div
      className="container mx-auto px-4 py-20 relative z-10"
      role="main"
      aria-label="Elanchezhiyan's .NET and AI Projects Portfolio"
    >
      <div
        className="text-center mb-16"
        aria-labelledby="projects-heading"
        role="region"
      >
        <h1
          id="projects-heading"
          className="text-4xl lg:text-5xl font-bold mb-6"
        >
          .NET + AI Projects
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore enterprise-grade solutions built with .NET and intelligent AI,
          focused on scalability, performance, and real-world impact.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="mb-8" role="region" aria-label="Project filter controls">
        <div className="flex flex-wrap gap-2 justify-center">
          <div className="group relative">
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-t-blue-500 group-hover:border-l-blue-500 theme-green:group-hover:border-t-green-500 theme-green:group-hover:border-l-green-500 transition-all duration-300 rounded-md" />
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              size="sm"
              className={`relative z-10 transition-all duration-300 ${
                filter === "all"
                  ? ""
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
                      ? ""
                      : "hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300 hover:border-blue-300 dark:hover:border-blue-600 theme-green:hover:bg-green-50 theme-green:hover:text-green-700 theme-green:dark:hover:bg-green-950 theme-green:dark:hover:text-green-300 theme-green:hover:border-green-300 theme-green:dark:hover:border-green-600"
                  }`}
                >
                  {tech}
                </Button>
              </div>
            ))}
        </div>
      </div>

      {/* All Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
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
                  {project.status && (
                    <Badge
                      variant="outline"
                      className="text-xs border-orange-500 text-orange-600 dark:border-orange-400 dark:text-orange-400"
                    >
                      {project.status}
                    </Badge>
                  )}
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
        ))}
      </div>
    </div>
  );
};

export default Projects;
