import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, MotionConfig, useReducedMotion } from "@/lib/motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { HowItWorks } from "@/components/HowItWorks";
import { SPRING, fadeUp, pressable, stagger } from "@/components/homeMotion";
import { TechExplorer } from "@/components/TechExplorer";
import { RecognitionSection } from "@/components/RecognitionSection";
import { BuildCTA } from "@/components/BuildCTA";
import { TestimonialsPreview } from "@/components/TestimonialsPreview";
import { Certifications } from "@/components/Certifications";
import { calculateYearsOfExperience } from "@/utils/dateUtils";
import projectsData from "@/data/projects.json";

import AiDocumentImage from "@/assets/project/AiDocumentChatbot.webp";
import SeahorseImage from "@/assets/project/Seahorse.webp";
import ScantronImage from "@/assets/project/Scantron.webp";
import HeicJpegToolkitImage from "@/assets/project/HeicJpegToolkit.webp";
import TeleMedixImage from "@/assets/project/telemedix.webp";
import MathKangarooTeamImage from "@/assets/project/Mathkangaroo-Team.webp";

/* --------------------------------------------------------------------------
 * Motion primitives
 *
 * Every variant here animates `transform` and `opacity` only, so reveals stay
 * on the compositor and never trigger layout. The page is wrapped in
 * <MotionConfig reducedMotion="user">, which drops the transform half of each
 * variant when the OS asks for reduced motion — leaving a plain opacity fade
 * as the fallback rather than no feedback at all.
 * ------------------------------------------------------------------------ */

/** Featured-projects "peek" carousel: each slide takes this % of the track's
 *  own width (percentages here resolve against the track, not the slide —
 *  the track is block-level and always matches the viewport, regardless of
 *  how wide its overflowing children are). Centering keeps the active slide
 *  in the middle with equal prev/next peeks on either side. */
const PEEK_SLIDE_WIDTH = 82;
const PEEK_CENTERING = (100 - PEEK_SLIDE_WIDTH) / 2;

const VIEWPORT = { once: true, margin: "-100px" };

/** Props for a section that reveals itself once, as it scrolls into frame. */
const reveal = (staggerChildren = 0.1) => ({
  variants: stagger(staggerChildren),
  initial: "hidden",
  whileInView: "show",
  viewport: VIEWPORT,
});

const SECTION = "container mx-auto px-4 py-6 md:py-12";
const HEADING =
  "font-plex text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl";
const TEXT_LINK =
  "group inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300";

/**
 * Projects shown on the home page, each led by a result taken from that
 * project's own entry in projects.json.
 */
const HIGHLIGHTS = [
  {
    id: "scantron",
    image: ScantronImage,
    result: "10K+ assessments a month, with reports ready in under 15 minutes",
  },
  {
    id: "telemedix",
    image: TeleMedixImage,
    result: "Patient information brought together in one place",
  },
  {
    id: "seahorse-analytics",
    image: SeahorseImage,
    result: "Live charts streamed from lab analyzers",
  },
  {
    id: "math-kangaroo-team",
    image: MathKangarooTeamImage,
    result: "Scanned answer sheets scored by AI, with checks on every result",
  },
  {
    id: "HeicJpegToolkit",
    image: HeicJpegToolkitImage,
    result: "1.4K+ downloads on NuGet",
  },
];
const featuredProjects = HIGHLIGHTS.flatMap((highlight) => {
  const project = projectsData.find((p) => p.id === highlight.id && !p.hidden);
  return project ? [{ ...project, ...highlight }] : [];
});

const PROOF = [
  { value: "About 30% faster", detail: "API response times, on services handling 50K+ requests a day" },
  { value: "2 hours to 15 minutes", detail: "Less than 15 minutes to prepare a Scantron report, down from about 2 hours" },
  { value: "One secure sign-in", detail: "Single sign-on for Class Climate Parity with SAML 2.0, OpenID Connect and Microsoft Entra ID" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const yearsOfExperience = calculateYearsOfExperience();

  useEffect(() => {
    // WCAG 2.2.2 — don't auto-advance for visitors who asked for reduced
    // motion; the arrows and dots still give them full manual control.
    if (!isHovered && !prefersReducedMotion) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % featuredProjects.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isHovered, prefersReducedMotion]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y">
        <Helmet>
          <title>Elanchezhiyan P - Team Lead | Full Stack .NET Developer | Azure &amp; AI Engineering</title>
          <meta
            name="description"
            content={`Elanchezhiyan P — Team Lead and Full Stack .NET Developer, ${yearsOfExperience}+ yrs exp. Azure cloud, distributed systems and AI engineering. Open for freelance projects.`}
          />
          <meta
            name="keywords"
            content="Hire .NET Developer, Senior Azure Developer, Freelance C# Developer, Full Stack Developer India, .NET Developer for Hire, Azure Cloud Consultant, Remote Developer, DevOps Engineer, React Developer"
          />
          <meta
            property="og:title"
            content="Elanchezhiyan P - Team Lead | Full Stack .NET Developer | Azure &amp; AI Engineering"
          />
          <meta
            property="og:description"
            content="Team Lead and Full Stack .NET Developer. Azure cloud, distributed systems and AI engineering. Open for freelance projects."
          />
          <meta property="og:type" content="website" />
          <link rel="canonical" href="https://codebyelan.in/" />
        </Helmet>

        <HomeHero yearsOfExperience={yearsOfExperience} />

        <motion.section className={SECTION} aria-labelledby="tech-heading" {...reveal(0.05)}>
          <motion.h2 id="tech-heading" variants={fadeUp} className={`${HEADING} mb-5`}>
            Pick a technology, see the work
          </motion.h2>
          <TechExplorer />
        </motion.section>

        <motion.section className="container mx-auto px-4" aria-label="Results" {...reveal(0.05)}>
          <dl className="grid gap-4 border-y border-slate-300 py-5 dark:border-slate-700 md:grid-cols-3 md:gap-10 md:py-9">
            {PROOF.map(({ value, detail }) => (
              <motion.div key={value} variants={fadeUp}>
                <dt className="font-plex text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                  {value}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {detail}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.section>

        <motion.section className={SECTION} aria-labelledby="projects-heading" {...reveal(0.1)}>
          <motion.div
            variants={fadeUp}
            className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1"
          >
            <h2 id="projects-heading" className={HEADING}>
              Projects and what they achieved
            </h2>
            <Link to="/projects/" className={TEXT_LINK}>
              See all projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="relative">
            <div
              className="overflow-hidden rounded-2xl"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <motion.div
                className="flex items-start cursor-grab active:cursor-grabbing lg:items-stretch"
                style={{ willChange: "transform" }}
                animate={{ x: `${PEEK_CENTERING - currentSlide * PEEK_SLIDE_WIDTH}%` }}
                transition={SPRING}
                drag="x"
                dragElastic={0.15}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  const swipeThreshold = 60;
                  if (info.offset.x < -swipeThreshold) {
                    nextSlide();
                  } else if (info.offset.x > swipeThreshold) {
                    prevSlide();
                  }
                }}
              >
                {featuredProjects.map((project, index) => {
                  const isCurrent = index === currentSlide;
                  return (
                  <motion.div
                    key={project.id}
                    style={{
                      width: `${PEEK_SLIDE_WIDTH}%`,
                      pointerEvents: isCurrent ? "auto" : "none",
                    }}
                    animate={{ scale: isCurrent ? 1 : 0.9, opacity: isCurrent ? 1 : 0.45 }}
                    transition={SPRING}
                    className="flex-shrink-0 px-2 md:px-3"
                    aria-hidden={!isCurrent}
                    // `inert` removes the off-screen slide's links/buttons from the tab order
                    // (aria-hidden alone leaves them focusable, which axe flags).
                    {...(!isCurrent ? ({ inert: "" } as Record<string, string>) : {})}
                  >
                    <div className="group grid content-start lg:h-full lg:content-stretch lg:grid-cols-[1.5fr_1fr] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-shadow duration-500">
                      {/* Whole screenshot in a browser-style frame, never cropped */}
                      <div className="flex items-center bg-gradient-to-br from-blue-100 to-indigo-200 p-4 dark:from-blue-950 dark:to-indigo-900 theme-green:from-green-100 theme-green:to-emerald-200 theme-green:dark:from-green-950 theme-green:dark:to-emerald-900 md:p-6">
                        <div className="w-full overflow-hidden rounded-lg bg-slate-800 shadow-xl transition-transform duration-500 group-hover:scale-[1.02] md:rounded-xl">
                          <div className="flex gap-1.5 px-3 py-2" aria-hidden="true">
                            <span className="h-2 w-2 rounded-full bg-slate-500" />
                            <span className="h-2 w-2 rounded-full bg-slate-500" />
                            <span className="h-2 w-2 rounded-full bg-slate-500" />
                          </div>
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            draggable={false}
                            className="block h-auto w-full"
                          />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="flex flex-col justify-center p-5 md:p-6">
                        <h3 className="mb-2 text-base font-semibold text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300">
                          {project.title}
                        </h3>
                        <p className="mb-3 font-plex text-xl font-bold leading-snug text-gray-900 dark:text-white md:text-2xl">
                          {project.result}
                        </p>
                        <p className="mb-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                          {project.description}
                        </p>
                        {/* The first key feature repeats the headline result, so start at the second. */}
                        <ul className="mb-4 space-y-1 text-sm text-gray-700 dark:text-gray-200">
                          {project.keyFeatures?.slice(1, 4).map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400 theme-green:bg-green-700" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <div className="mb-6">
                          <TechTagList technologies={project.technologies} />
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.links?.github && (
                            <motion.a
                              {...pressable}
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isCurrent ? 0 : -1}
                              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border-2 border-gray-300 dark:border-gray-700 text-sm font-mono font-semibold text-gray-800 dark:text-gray-200 hover:border-blue-700 dark:hover:border-blue-400 theme-green:dark:hover:border-green-400 theme-green:hover:border-green-700 hover:text-blue-700 dark:hover:text-blue-400 theme-green:dark:hover:text-green-400 theme-green:hover:text-green-700 transition-colors duration-200"
                            >
                              <Github className="w-4 h-4" />
                              View Code
                            </motion.a>
                          )}
                          {project.links?.live && project.links.live !== "#" && (
                            <motion.a
                              {...pressable}
                              href={project.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isCurrent ? 0 : -1}
                              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-blue-700 theme-green:bg-green-700 hover:bg-blue-800 theme-green:hover:bg-green-800 text-white text-sm font-mono font-semibold transition-colors duration-200"
                            >
                              <ExternalLink className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                              Live Demo
                            </motion.a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* Navigation buttons */}
            <motion.button
              onClick={prevSlide}
              style={{ y: "-50%" }}
              {...pressable}
              className="absolute -left-2 md:-left-5 top-1/2 p-2 md:p-2.5 rounded-full bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 shadow-md hover:border-blue-400 dark:hover:border-blue-600 theme-green:dark:hover:border-green-600 theme-green:hover:border-green-400 transition-colors duration-300 z-10"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-700 dark:text-gray-300" />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              style={{ y: "-50%" }}
              {...pressable}
              className="absolute -right-2 md:-right-5 top-1/2 p-2 md:p-2.5 rounded-full bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 shadow-md hover:border-blue-400 dark:hover:border-blue-600 theme-green:dark:hover:border-green-600 theme-green:hover:border-green-400 transition-colors duration-300 z-10"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-700 dark:text-gray-300" />
            </motion.button>

            {/* Dots indicator */}
            <div className="flex justify-center gap-1.5 mt-5">
              {featuredProjects.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  {...pressable}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 theme-green:focus:ring-green-400 ${
                    index === currentSlide
                      ? "bg-blue-700 theme-green:bg-green-700 w-6"
                      : "w-2 bg-gray-300 dark:bg-gray-600 hover:bg-blue-400 dark:hover:bg-blue-500 theme-green:hover:bg-green-400 theme-green:dark:hover:bg-green-500"
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </motion.section>

        <motion.section className={SECTION} aria-labelledby="services-heading" {...reveal(0.1)}>
          <WhatIDoSection />
        </motion.section>

        <TestimonialsPreview />

        <HowItWorks className={SECTION} />

        <section className={SECTION} aria-labelledby="awards-heading">
          <h2 id="awards-heading" className={`${HEADING} mb-6`}>
            Award and certifications
          </h2>
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            <RecognitionSection />
            <Certifications limit={4} embedded />
          </div>
        </section>

        <motion.section className="py-4 md:py-6" {...reveal(0.1)}>
          <BuildCTA />
        </motion.section>
      </div>
    </MotionConfig>
  );
};

/** How many tech tags show before a card needs "+N". */
const TECH_TAG_PREVIEW_COUNT = 4;

/**
 * Tech-stack pills for a featured-project card, capped to a fixed count so
 * every card in the carousel settles to roughly the same height regardless
 * of how many technologies a project lists — a project with 10 tags no
 * longer stretches its card taller than one with 4. Click "+N" to see the
 * rest, in place, no navigation.
 */
const TechTagList: React.FC<{ technologies: string[] }> = ({ technologies }) => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded
    ? technologies
    : technologies.slice(0, TECH_TAG_PREVIEW_COUNT);
  const hiddenCount = technologies.length - visible.length;

  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((tech) => (
        <span
          key={tech}
          className="font-mono text-[11px] font-semibold px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 theme-green:bg-green-50 theme-green:dark:bg-green-900/30 text-gray-600 dark:text-gray-300 theme-green:text-green-700"
        >
          {tech}
        </span>
      ))}
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="font-mono text-[11px] font-semibold px-2 py-1 rounded-md text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          +{hiddenCount}
        </button>
      )}
      {expanded && technologies.length > TECH_TAG_PREVIEW_COUNT && (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="font-mono text-[11px] font-semibold px-2 py-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 theme-green:focus-visible:ring-green-400"
        >
          Show less
        </button>
      )}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * "What I do": each service links to its matching offer on the Services page.
 * Hovering or focusing one brings its project screenshot to the front.
 * ------------------------------------------------------------------------ */

type ServiceItem = {
  title: string;
  description: string;
  tags: string[];
  icon: React.FC<{ className?: string }>;
  image: string;
  href: string;
};

const FullStackIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M8 6 3 12l5 6M16 6l5 6-5 6M14 4l-4 16"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloudSolutionsIcon: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M7 18a4.5 4.5 0 0 1-.4-8.98A5.5 5.5 0 0 1 17.3 8.3 4 4 0 0 1 17 16H7Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DevOpsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M7 15a3 3 0 1 1 0-6c1.5 0 2.5 1 3.5 3s2 3 3.5 3a3 3 0 1 0 0-6c-1.5 0-2.5 1-3.5 3s-2 3-3.5 3Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SERVICES: ServiceItem[] = [
  {
    title: ".NET performance audit",
    description:
      "Find what is making your .NET API or database slow, and get a prioritised fix list.",
    tags: [".NET", "SQL Server", "1-2 weeks"],
    icon: DevOpsIcon,
    image: SeahorseImage,
    href: "/services/#performance-audit",
  },
  {
    title: "API and integration sprint",
    description:
      "Connect your apps and partner tools, for your own product or as extra capacity for your agency.",
    tags: [".NET", "Node.js", "1-3 weeks"],
    icon: FullStackIcon,
    image: ScantronImage,
    href: "/services/#api-integration",
  },
  {
    title: "AI document processing and chat",
    description:
      "Pull data out of forms and PDFs, or ask questions of your own documents and get answers with sources.",
    tags: ["Azure OpenAI", "RAG", "2-4 weeks"],
    icon: CloudSolutionsIcon,
    image: AiDocumentImage,
    href: "/services/#ai-documents",
  },
];

const WhatIDoSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid items-center gap-6 md:grid-cols-2 lg:gap-14">
      <motion.div variants={fadeUp}>
        <h2 id="services-heading" className={HEADING}>
          What I can do for you
        </h2>
        <Link to="/services/" className={`${TEXT_LINK} mt-2`}>
          See all services
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
        <div className="relative mt-6 hidden h-56 max-w-sm md:block" aria-hidden="true">
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            const offset = index - activeIndex;
            return (
              <motion.img
                key={service.title}
                src={service.image}
                alt=""
                loading="lazy"
                animate={{
                  opacity: isActive ? 1 : 0.45,
                  scale: isActive ? 1 : 0.88,
                  rotate: isActive ? 0 : offset * 8,
                  x: isActive ? 0 : offset * 28,
                  y: isActive ? 0 : Math.abs(offset) * 12,
                  zIndex: isActive ? 30 : 10 - Math.abs(offset),
                }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="absolute inset-0 h-full w-full rounded-2xl border-4 border-white object-cover shadow-xl dark:border-gray-900"
              />
            );
          })}
        </div>
      </motion.div>

      <motion.ul variants={stagger(0.08)} className="border-t border-slate-300 dark:border-slate-700">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.li
              key={service.title}
              variants={fadeUp}
              className="border-b border-slate-300 dark:border-slate-700"
            >
              <Link
                to={service.href}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className="group flex items-start gap-4 rounded-lg py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white dark:bg-blue-500/20 dark:text-blue-300 theme-green:bg-green-100 theme-green:text-green-700 theme-green:group-hover:bg-green-700 theme-green:group-hover:text-white theme-green:dark:bg-green-500/20 theme-green:dark:text-green-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-900 dark:text-white md:text-lg">
                    {service.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.description}
                  </span>
                  <span className="mt-2 block font-mono text-xs text-slate-500 dark:text-slate-400">
                    {service.tags.join(" / ")}
                  </span>
                </span>
                <ArrowRight
                  className="mt-3 h-5 w-5 shrink-0 text-blue-700 transition-transform group-hover:translate-x-1 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
                  aria-hidden="true"
                />
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
};

export default Index;
