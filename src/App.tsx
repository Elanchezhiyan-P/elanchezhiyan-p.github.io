import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Layout } from "./components/Layout";
import { Home, About, Article, Blog, CaseStudy, Contact, NotFound, Projects, Services, Testimonials, articlePaths, caseStudyPaths } from "./pages/lazyPages";
import { JsonLd } from "./components/JsonLd";
import { Preloader } from "./components/Preloader";
import React, { Suspense, lazy, useEffect, useState } from "react";
import { preloadBlogData } from "./utils/blogService";
import { onFirstInteractionOrDelay, onIdle } from "./utils/idle";
import { LazyMotion } from "./lib/motion";
import { trackPageView } from "./utils/analytics";
import { calculateYearsOfExperience } from "./utils/dateUtils";
import { Helmet } from "react-helmet-async";

// Every page is its own chunk (see pages/lazyPages), so a visitor downloads
// only the page they opened.

// The animation engine and the toast UI are not needed for first paint.
const loadMotionFeatures = () => import("./lib/motionFeatures").then((m) => m.default);
const Toaster = lazy(() =>
  import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })),
);

// Page loading fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-col items-center gap-3">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 theme-green:border-green-600"></div>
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
    // Preload blog data once the visitor starts using the page, so the request
    // never competes with first load; .catch() prevents unhandled rejection warnings
    return onFirstInteractionOrDelay(() => {
      preloadBlogData().catch(() => {});
    }, 10000);
  }, []);

  const [showToaster, setShowToaster] = useState(false);
  useEffect(() => onIdle(() => setShowToaster(true)), []);

  return (
    <HelmetProvider>
      <LazyMotion features={loadMotionFeatures}>
        <Preloader />
        {showToaster && (
          <Suspense fallback={null}>
            <Toaster />
          </Suspense>
        )}
        <BrowserRouter>
          <ScrollToTop />
          <Helmet>
            <meta name="description" content={`Team Lead and Full Stack .NET Developer with ${yearsOfExperience}+ years building scalable cloud applications. Azure, distributed systems and AI engineering.`} />
          </Helmet>
          <JsonLd />
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                {caseStudyPaths.map((path) => (
                  <Route key={path} path={path} element={<CaseStudy />} />
                ))}
                <Route path="/blog" element={<Blog />} />
                {articlePaths.map((path) => (
                  <Route key={path} path={path} element={<Article />} />
                ))}
                <Route path="/services" element={<Services />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </LazyMotion>
    </HelmetProvider>
  );
};

export default App;
