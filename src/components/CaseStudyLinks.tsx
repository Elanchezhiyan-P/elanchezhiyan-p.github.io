import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ExpertiseScene } from "@/components/ExpertiseScene";
import type { CaseStudy } from "@/data/caseStudies";

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 theme-green:focus-visible:ring-green-600";
const DRAWING = "bg-blue-100 dark:bg-slate-800 theme-green:bg-green-100 theme-green:dark:bg-slate-800";

interface CaseStudyLinkProps {
  study: CaseStudy;
  /** "row" keeps the drawing on the left; "card" moves it on top from tablet size up. */
  layout?: "row" | "card";
}

/** A small picture link to a case study. */
export const CaseStudyLink: React.FC<CaseStudyLinkProps> = ({ study, layout = "row" }) => {
  const card = layout === "card";
  return (
    <Link
      to={`/projects/${study.slug}/`}
      className={`group flex h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-400 theme-green:hover:border-green-600 theme-green:dark:hover:border-green-400 ${card ? "sm:flex-col" : ""} ${FOCUS}`}
    >
      <span className={`flex w-28 shrink-0 items-center p-2 ${DRAWING} ${card ? "sm:h-32 sm:w-full sm:p-3" : "sm:w-36"}`}>
        <ExpertiseScene id={study.scene} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col justify-center p-4">
        <span className="flex items-center justify-between gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300">
          {study.name}
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
        <span className={`mt-1 font-plex font-semibold leading-snug text-slate-900 dark:text-white ${card ? "sm:mb-auto" : ""}`}>
          {study.headline}
        </span>
      </span>
    </Link>
  );
};

/** The large picture link that leads a group of case studies. */
export const CaseStudyFeature: React.FC<{ study: CaseStudy }> = ({ study }) => (
  <Link
    to={`/projects/${study.slug}/`}
    className={`group flex h-full flex-col overflow-hidden rounded-2xl bg-blue-800 text-white transition-colors hover:bg-blue-900 theme-green:bg-green-800 theme-green:hover:bg-green-900 sm:flex-row ${FOCUS}`}
  >
    <span className={`flex h-44 items-center p-4 sm:order-2 sm:h-auto sm:w-[46%] sm:rounded-l-3xl ${DRAWING}`}>
      <ExpertiseScene id={study.scene} />
    </span>
    <span className="flex flex-1 flex-col justify-center p-6 md:p-7">
      <span className="text-sm font-semibold text-amber-300">{study.name}</span>
      <span className="mt-2 font-plex text-2xl font-bold leading-tight tracking-tight">{study.headline}</span>
      <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold">
        Read the case study
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </span>
  </Link>
);
