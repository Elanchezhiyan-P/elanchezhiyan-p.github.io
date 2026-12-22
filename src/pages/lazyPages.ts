import { lazyPage } from "@/utils/lazyPage";
import { normalizePath } from "@/utils/routePath";

export const About = lazyPage(() => import("./About"));
export const Projects = lazyPage(() => import("./Projects"));
export const Blog = lazyPage(() => import("./Blog"));
export const Testimonials = lazyPage(() => import("./Testimonials"));
export const Services = lazyPage(() => import("./Services"));
export const Contact = lazyPage(() => import("./Contact"));
export const NotFound = lazyPage(() => import("./NotFound"));

const pagesByPath: Record<string, { preload: () => Promise<unknown> }> = {
  "/about": About,
  "/projects": Projects,
  "/blog": Blog,
  "/testimonials": Testimonials,
  "/services": Services,
  "/contact": Contact,
};

/** Loads the page for a URL before first render; the home page needs no loading. */
export const preloadPage = (pathname: string): Promise<unknown> =>
  pagesByPath[normalizePath(pathname)]?.preload() ?? Promise.resolve();
