import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "@/lib/motion";
import { ArrowRight, Sparkles } from "lucide-react";
import projectsData from "@/data/projects.json";
import { fadeUp } from "./homeMotion";
import dotnetLogo from "@/assets/tech/dotnetcore.svg";
import csharpLogo from "@/assets/tech/csharp.svg";
import azureLogo from "@/assets/tech/azure.svg";
import reactLogo from "@/assets/tech/react.svg";
import typescriptLogo from "@/assets/tech/typescript.svg";
import pythonLogo from "@/assets/tech/python.svg";
import sqlServerLogo from "@/assets/tech/microsoftsqlserver.svg";

const MAX_PROJECTS = 6;
const MAX_PROJECTS_MOBILE = 3;

/** Each entry matches the technology tags in projects.json, so the lists stay true to the data. */
const TECHS = [
  { name: ".NET", logo: dotnetLogo, match: /\.net|dotnet/i },
  { name: "C#", logo: csharpLogo, match: /^c#$/i },
  { name: "Azure", logo: azureLogo, match: /azure|entra/i },
  { name: "AI", logo: null, match: /semantic kernel|vision model|openai|^rag$|gemini|ollama|content understanding/i },
  { name: "SQL Server", logo: sqlServerLogo, match: /sql server|azure sql/i },
  { name: "React", logo: reactLogo, match: /^react/i },
  { name: "TypeScript", logo: typescriptLogo, match: /^typescript$/i },
  { name: "Python", logo: pythonLogo, match: /^python$/i },
].map((tech) => ({
  ...tech,
  projects: projectsData.filter(
    (p) => !p.hidden && p.technologies.some((t) => tech.match.test(t)),
  ),
}));

/** Technology picker: choosing a logo lists the projects built with it. */
export const TechExplorer: React.FC = () => {
  const [selected, setSelected] = useState(0);
  const tech = TECHS[selected];
  const shown = tech.projects.slice(0, MAX_PROJECTS);

  return (
    <motion.div variants={fadeUp}>
      <div role="group" aria-label="Technologies" className="grid grid-cols-4 gap-2 md:grid-cols-8 md:gap-3">
        {TECHS.map(({ name, logo }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`flex flex-col items-center gap-2 rounded-xl border-2 bg-white px-1 py-3 text-xs font-semibold text-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-slate-900 dark:text-slate-100 dark:focus-visible:ring-offset-slate-950 theme-green:focus-visible:ring-green-500 md:py-4 md:text-sm ${
              index === selected
                ? "border-blue-700 dark:border-blue-400 theme-green:border-green-700 theme-green:dark:border-green-400"
                : "border-slate-200 hover:border-blue-300 dark:border-slate-700 dark:hover:border-blue-700 theme-green:hover:border-green-300 theme-green:dark:hover:border-green-700"
            }`}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white p-1">
              {logo ? (
                <img src={logo} alt="" width={36} height={36} className="h-9 w-9" />
              ) : (
                <Sparkles className="h-8 w-8 text-violet-600" aria-hidden="true" />
              )}
            </span>
            {name}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-5 md:min-h-24">
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">
            {tech.projects.length} projects
          </strong>{" "}
          here use {tech.name}
        </p>
        <ul className="flex flex-wrap gap-2">
          {shown.map((project, index) => (
            <li key={project.id} className={index >= MAX_PROJECTS_MOBILE ? "hidden md:block" : undefined}>
              <Link
                to={`/projects/?search=${encodeURIComponent(project.title)}`}
                className="inline-flex min-h-9 items-center rounded-full bg-blue-100 px-3.5 text-sm font-medium text-blue-900 transition-colors hover:bg-blue-200 dark:bg-blue-500/20 dark:text-blue-100 dark:hover:bg-blue-500/30 theme-green:bg-green-100 theme-green:text-green-900 theme-green:hover:bg-green-200 theme-green:dark:bg-green-500/20 theme-green:dark:text-green-100 theme-green:dark:hover:bg-green-500/30"
              >
                {project.title}
              </Link>
            </li>
          ))}
          {tech.projects.length > MAX_PROJECTS_MOBILE && (
            <li className={tech.projects.length > MAX_PROJECTS ? undefined : "md:hidden"}>
              <Link
                to="/projects/"
                className="inline-flex min-h-9 items-center gap-1 px-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
              >
                See all projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          )}
        </ul>
      </div>
    </motion.div>
  );
};
