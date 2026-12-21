import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { MotionConfig } from "motion/react";
import { HomeHero } from "@/components/HomeHero";
import { calculateYearsOfExperience } from "@/utils/dateUtils";

/**
 * Build-time only (loaded by scripts/prerender.mjs, never bundled into the
 * client). Renders the home page's first screen to static HTML so it paints
 * before any JavaScript runs. The wrapper mirrors Layout's structure and
 * spacing so nothing moves when React takes over: Layout's desktop header
 * is in the document flow (69px), the mobile one is fixed (main has pt-20).
 */
export const renderHomeShell = (): string =>
  renderToStaticMarkup(
    <StaticRouter location="/">
      <MotionConfig reducedMotion="user">
        <div
          id="home-shell"
          className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50/70 dark:from-slate-900 dark:to-slate-950 theme-green:from-green-50 theme-green:to-emerald-50/70 theme-green:dark:from-green-950 theme-green:dark:to-slate-950"
        >
          <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-gray-200/50 bg-white/85 dark:border-gray-700/50 dark:bg-black/85 md:sticky md:h-[69px] md:bg-white/80 dark:md:bg-black/80">
            <div className="container mx-auto flex h-full items-center px-6">
              <span className="text-base font-bold tracking-wide text-blue-700 dark:text-white theme-green:text-green-700 md:text-2xl md:font-extrabold">
                Elanchezhiyan P
              </span>
            </div>
          </header>
          <main className="px-4 pb-2 pt-20 md:mx-auto md:max-w-6xl md:px-8 md:pt-0">
            <div className="space-y">
              <HomeHero
                yearsOfExperience={calculateYearsOfExperience()}
                prefersReducedMotion={false}
                prerender
              />
            </div>
          </main>
        </div>
      </MotionConfig>
    </StaticRouter>,
  );
