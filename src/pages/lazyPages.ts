import { lazyPage } from "@/utils/lazyPage";
import { normalizePath } from "@/utils/routePath";

export const Home = lazyPage(() => import("./Index"));
export const About = lazyPage(() => import("./About"));
export const Projects = lazyPage(() => import("./Projects"));
export const Blog = lazyPage(() => import("./Blog"));
export const Testimonials = lazyPage(() => import("./Testimonials"));
export const Services = lazyPage(() => import("./Services"));
export const Contact = lazyPage(() => import("./Contact"));
export const Article = lazyPage(() => import("./Article"));
export const CaseStudy = lazyPage(() => import("./CaseStudy"));
export const NotFound = lazyPage(() => import("./NotFound"));

const pagesByPath: Record<string, { preload: () => Promise<unknown> }> = {
  "/": Home,
  "/about": About,
  "/projects": Projects,
  "/blog": Blog,
  "/blog/app-service-access-restrictions": Article,
  "/testimonials": Testimonials,
  "/services": Services,
  "/contact": Contact,
  "/projects/scantron": CaseStudy,
  "/projects/clinical-discharge-pdf-engine": CaseStudy,
  "/projects/dotnet-api-speed": CaseStudy,
  "/projects/math-kangaroo": CaseStudy,
  "/projects/cadem": CaseStudy,
  "/projects/telemedix": CaseStudy,
  "/projects/ai-document-chatbot": CaseStudy,
};

/** Paths of the case study pages; their content is in data/caseStudies. */
export const caseStudyPaths = Object.keys(pagesByPath).filter((path) => pagesByPath[path] === CaseStudy);

/** Paths of the articles written on this site; their content is in data/articles. */
export const articlePaths = Object.keys(pagesByPath).filter((path) => pagesByPath[path] === Article);

/** Loads the page for a URL before first render. The HTML preloads the same files (scripts/prerender.mjs). */
export const preloadPage = (pathname: string): Promise<unknown> =>
  pagesByPath[normalizePath(pathname)]?.preload() ?? Promise.resolve();
