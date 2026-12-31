import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { MotionConfig } from "@/lib/motion";
import { JsonLd } from "@/components/JsonLd";
import About from "@/pages/About";
import Article from "@/pages/Article";
import Blog from "@/pages/Blog";
import CaseStudy from "@/pages/CaseStudy";
import Contact from "@/pages/Contact";
import Projects from "@/pages/Projects";
import Services from "@/pages/Services";
import Testimonials from "@/pages/Testimonials";
import { articles } from "@/data/articles";
import { caseStudies } from "@/data/caseStudies";

const pages: Record<string, ComponentType> = {
  "/about": About,
  "/projects": Projects,
  "/services": Services,
  "/blog": Blog,
  "/testimonials": Testimonials,
  "/contact": Contact,
  ...Object.fromEntries(articles.map(({ slug }) => [`/blog/${slug}`, Article])),
  ...Object.fromEntries(caseStudies.map(({ slug }) => [`/projects/${slug}`, CaseStudy])),
};

/** Title and description of the case study pages, for scripts/prerender.mjs. */
export const caseStudyRoutes = Object.fromEntries(
  caseStudies.map(({ slug, seo }) => [`/projects/${slug}`, seo]),
);

/** Title and description of the article pages, for scripts/prerender.mjs. */
export const articleRoutes = Object.fromEntries(
  articles.map(({ slug, title, summary }) => [`/blog/${slug}`, { title: `${title} | Elanchezhiyan P`, description: summary }]),
);

/**
 * Build-time only (loaded by scripts/prerender.mjs, never bundled into the
 * client). Renders a page's content to static HTML so its text is available
 * to crawlers that do not run JavaScript. Returns null for unknown routes.
 */
export const renderPageShell = (path: string): string | null => {
  const Page = pages[path];
  if (!Page) return null;
  return renderToStaticMarkup(
    <HelmetProvider context={{}}>
      <StaticRouter location={`${path}/`}>
        <MotionConfig reducedMotion="user">
          <div id="page-shell" className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50/70 dark:from-slate-900 dark:to-slate-950 theme-green:from-green-50 theme-green:to-emerald-50/70 theme-green:dark:from-green-950 theme-green:dark:to-slate-950">
            <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-gray-200/50 bg-white/85 dark:border-gray-700/50 dark:bg-black/85 md:sticky md:h-[69px] md:bg-white/80 dark:md:bg-black/80">
              <div className="container mx-auto flex h-full items-center px-6">
                <span className="text-base font-bold tracking-wide text-blue-700 dark:text-white theme-green:text-green-700 md:text-2xl md:font-extrabold">
                  Elanchezhiyan P
                </span>
              </div>
            </header>
            <main className="px-4 pb-2 pt-20 md:mx-auto md:max-w-6xl md:px-8 md:pt-0">
              <Page />
            </main>
          </div>
        </MotionConfig>
      </StaticRouter>
    </HelmetProvider>,
  );
};

/** Structured data tags for a route, in the form react-helmet-async manages. */
export const renderJsonLd = (path: string): string => {
  const context: { helmet?: HelmetServerState } = {};
  renderToStaticMarkup(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <JsonLd />
      </StaticRouter>
    </HelmetProvider>,
  );
  return context.helmet?.script.toString() ?? "";
};
