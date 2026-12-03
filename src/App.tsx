import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Layout } from "./components/Layout";
import { JsonLd } from "./components/JsonLd";
import { Preloader } from "./components/Preloader";
import React, { Suspense, useEffect } from "react";
import { preloadBlogData } from "./utils/blogService";
import { trackPageView } from "./utils/analytics";
import { calculateYearsOfExperience } from "./utils/dateUtils";
import { Helmet } from "react-helmet-async";

// Lazy-load pages for code splitting
const Index = React.lazy(() => import("./pages/Index"));
const About = React.lazy(() => import("./pages/About"));
const Projects = React.lazy(() => import("./pages/Projects"));
const Blog = React.lazy(() => import("./pages/Blog"));
const Testimonials = React.lazy(() => import("./pages/Testimonials"));
const Services = React.lazy(() => import("./pages/Services"));
const Contact = React.lazy(() => import("./pages/Contact"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

// Page loading fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      <p className="text-sm text-gray-500 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    // `behavior: "instant"` bypasses the global `scroll-behavior: smooth`
    // (index.css) — without it, this animates and can be fought by the
    // user's own scroll input right after a page load or route change.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    trackPageView(pathname);
  }, [pathname]);

  return null;
};

const App = () => {
  const yearsOfExperience = calculateYearsOfExperience();

  useEffect(() => {
    // Preload blog data in the background — .catch() prevents unhandled rejection warnings
    preloadBlogData().catch(() => {});
  }, []);

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Preloader />
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Helmet>
              <meta name="description" content={`Senior .NET & Azure Developer with ${yearsOfExperience}+ years building scalable cloud applications. Expert in DevOps, automation, and modern web technologies.`} />
            </Helmet>
            <JsonLd />
            <Layout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/testimonials" element={<Testimonials />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
