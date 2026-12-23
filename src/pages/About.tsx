import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "@/lib/motion";
import {
  MapPin,
  Trophy,
  Briefcase,
  ExternalLink,
  Download,
  GitBranch,
  Layers,
  Cloud,
} from "lucide-react";
import { calculateYearsOfExperience } from "@/utils/dateUtils";
import { MobileTimeline } from "@/components/MobileTimeline";
import { BuildCTA } from "@/components/BuildCTA";
import { AvatarBand } from "@/components/AvatarBand";
import { Certifications } from "@/components/Certifications";
import { TechnicalExpertise } from "@/components/TechnicalExpertise";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { hasPrerenderedContent } from "@/utils/prerendered";
import ElanPortrait from "@/assets/elan-portrait-transparent.webp";
import ElanPortraitSmall from "@/assets/elan-portrait-transparent-540.webp";

const VIEWPORT = { once: true, margin: "-80px" };

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const stagger = (staggerChildren: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren: 0.05 } },
});



const About = () => {
  const prefersReducedMotion = useReducedMotion();
  const [skipIntro] = useState(() => prefersReducedMotion || hasPrerenderedContent());
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  const yearsOfExperience = calculateYearsOfExperience();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const experiences = [
    {
      year: "2018 May",
      title: "Android Developer (Internship)",
      company: "LepoCube Technologies",
      location: "Erode, Tamilnadu, India",
      type: "job" as const,
      intro:
        "Built real-world Android apps as part of a hands-on internship, focusing on code quality and performance.",
      description:
        "Designed and optimized Android applications across diverse domains, enhancing performance, compatibility, and user experience through efficient coding, third-party integrations, and data-driven improvements.",
      companyWebsite: "https://lepocube-assistech.in",
    },
    {
      year: "2019 Aug",
      title: "Technical Associate",
      company: "Encore Theme Technologies Pvt Ltd (now Uncia)",
      location: "Chennai, India",
      type: "job" as const,
      intro:
        "Joined a growing tech team, contributing to enterprise support systems, reporting and client-facing integrations.",
      description:
        "Delivered end-to-end technical support, built ETL pipelines that raised reporting efficiency by 25% and removed 15+ hours of weekly manual effort, collaborated cross-functionally to enhance product performance, and enabled client success through troubleshooting, training, and documentation. Left in April 2021.",
      companyWebsite: "https://uncia.ai",
    },
    {
      year: "2021 Apr",
      title: ".NET Developer",
      company: "App Innovation Technologies Pvt Ltd",
      location: "Coimbatore, Tamil Nadu, India",
      type: "job" as const,
      intro:
        "Focused on .NET and Azure to develop scalable web applications and REST APIs for business clients.",
      description:
        "Developed web applications and REST APIs in C#, ASP.NET Core and ASP.NET MVC with SQL Server and Entity Framework Core, built SSIS data pipelines, and optimized stored procedures for reporting workloads.",
      companyWebsite: "https://aitechindia.com",
    },
    {
      year: "2023 Feb",
      title: "Senior Software Developer",
      company: "App Innovation Technologies Pvt Ltd",
      location: "Coimbatore, Tamil Nadu, India",
      type: "promotion" as const,
      intro:
        "Elevated to a senior role, specializing in cloud architecture, performance optimization, and DevOps practices.",
      description:
        "Built REST APIs serving 50K+ daily requests and cut response times by about 30%, architected multi-tenant SaaS with OAuth 2.0, OIDC and MFA, built event-driven processing on Azure Service Bus, Event Grid and Functions, led feature delivery for a small team, and mentored junior developers.",
      companyWebsite: "https://aitechindia.com",
    },
    {
      year: "2025 Jul",
      title: "Team Lead",
      company: "App Innovation Technologies Pvt Ltd",
      location: "Coimbatore, Tamil Nadu, India",
      type: "promotion" as const,
      intro:
        "Leads a 20+ engineer cross-functional team delivering six concurrent products for international clients, and mentored 8 developers.",
      description:
        "Sets architecture direction and engineering standards across REST APIs on .NET 8/10, multi-tenant SaaS and identity, event-driven processing on Service Bus, Event Grid and Functions, and production AI (RAG, Semantic Kernel, MCP servers). Runs CI/CD with quality gates and blue-green releases, and supports pre-sales solutioning (proposals, estimates, SOWs, RFPs).",
      companyWebsite: "https://aitechindia.com",
    },
  ];


  const handleResumeDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement("a");
    link.href = "/resume/Elanchezhiyan_P.pdf"; // Files in public folder are served from root
    link.download = "Elanchezhiyan_P_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Helmet>
        <title>
          About Elanchezhiyan P - Team Lead | Full Stack .NET Developer | 7+ Years Experience
        </title>
        <meta
          name="description"
          content="Learn about Elanchezhiyan P, a Team Lead and Full Stack .NET Developer with 7+ years of experience in C#, ASP.NET Core, React, Angular, Microsoft Azure, distributed systems and AI engineering. B.E. in Electrical &amp; Electronics Engineering, Anna University."
        />
        <meta
          name="keywords"
          content="Elanchezhiyan P, .NET Developer, Azure Expert, CRM Integration, Team Lead, Full Stack Developer, AI Engineering, Semantic Kernel, RAG, Tamil Nadu, India"
        />
        <meta
          property="og:title"
          content="About Elanchezhiyan P - Team Lead | Full Stack .NET Developer"
        />
        <meta
          property="og:description"
          content="Team Lead and Full Stack .NET Developer with expertise in Azure, distributed systems, AI engineering and healthcare interoperability."
        />
        <meta property="og:type" content="profile" />
        <link rel="canonical" href="https://codebyelan.in/about/" />
      </Helmet>

      <div className="container mx-auto px-4 pt-8 pb-4 md:py-12">
        {/* About Me — pitch + resume CTA on the left, key metrics on the right */}
        <motion.section
          initial={skipIntro ? false : "hidden"}
          animate="show"
          variants={stagger(0.1)}
          className="mb-6 md:mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: pitch + CTA — 7 of 12 columns */}
            <div className="lg:col-span-7 space-y-6">
              <motion.h1
                variants={fadeUp}
                className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 theme-green:from-green-600 theme-green:dark:from-green-400 theme-green:via-emerald-600 theme-green:dark:via-emerald-400 theme-green:to-teal-600 theme-green:dark:to-teal-400 bg-clip-text text-transparent"
              >
                About Me
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-base md:text-xl text-gray-900 dark:text-gray-100 leading-relaxed"
              >
                I'm a Team Lead and Full Stack .NET Developer with{" "}
                <span className="font-bold text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600">
                  {yearsOfExperience}+ years
                </span>{" "}
                of experience designing and running enterprise applications and SaaS platforms on{" "}
                <span className="font-bold text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600">
                  C#, ASP.NET Core, React, Angular and Microsoft Azure
                </span>
                , with a focus on distributed systems, event-driven architecture and AI engineering (Azure OpenAI, Semantic Kernel, MCP servers, RAG). I lead 20+ engineers across six concurrent products for clients in the US, Canada, the Netherlands, Australia and the Middle East. I hold a{" "}
                <span className="font-bold text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600">
                  B.E. in Electrical &amp; Electronics Engineering
                </span>{" "}
                from Anna University, Chennai (2015 to 2019).
              </motion.p>

              {/* Primary CTA bar — split-button widget, one visual unit */}
              <motion.div
                variants={fadeUp}
                className="inline-flex shadow-xl rounded-lg overflow-hidden"
              >
                <a
                  href="/resume/Elanchezhiyan_P.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-l-lg bg-gradient-to-r from-blue-600 to-indigo-600 theme-green:from-green-600 theme-green:to-emerald-600 hover:from-blue-500 hover:to-indigo-500 theme-green:hover:from-green-500 theme-green:hover:to-emerald-500 text-white text-sm md:text-base font-semibold transition-colors duration-300"
                >
                  <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
                  View Resume
                </a>
                <button
                  type="button"
                  onClick={handleResumeDownload}
                  aria-label="Download resume PDF"
                  className="flex items-center justify-center p-3 rounded-r-lg border-l border-white/20 bg-gradient-to-r from-blue-600 to-indigo-600 theme-green:from-green-600 theme-green:to-emerald-600 hover:bg-indigo-700 theme-green:hover:bg-emerald-700 text-white transition-colors duration-300"
                >
                  <Download className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </motion.div>

              <motion.div
                variants={stagger(0.06)}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 pt-2"
              >
                {[
                  {
                    icon: Briefcase,
                    value: `${yearsOfExperience}+`,
                    label: "Years Exp.",
                  },
                  {
                    icon: Cloud,
                    value: "Azure",
                    label: "Cloud Architecture",
                  },
                  {
                    icon: Layers,
                    value: "30+",
                    label: "Projects Shipped",
                  },
                  {
                    icon: GitBranch,
                    value: "CI/CD",
                    label: "DevOps Automation",
                  },
                ].map(({ icon: Icon, value, label }) => (
                  <motion.div
                    key={label}
                    variants={fadeUp}
                    className="rounded-2xl bg-white/80 backdrop-blur-md border border-slate-100 p-4 md:p-5 shadow-lg shadow-indigo-100/50 theme-green:shadow-emerald-100/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 theme-green:hover:border-emerald-200"
                  >
                    <div className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg bg-indigo-600 theme-green:bg-emerald-700 text-white shadow-md shadow-indigo-200 theme-green:shadow-emerald-200 mb-3">
                      <Icon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                      {value}
                    </div>
                    <div className="text-sm text-slate-500 font-medium">
                      {label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: portrait card — 5 of 12 columns */}
            <div className="lg:col-span-5">
              <motion.div
                variants={fadeUp}
                className="relative isolate flex h-[360px] md:h-[460px] items-end pt-10 justify-center overflow-hidden rounded-2xl border border-indigo-100 dark:border-slate-800 bg-gradient-to-b from-indigo-50 via-white to-indigo-100 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 theme-green:dark:to-emerald-950 theme-green:from-emerald-50 theme-green:to-emerald-100 shadow-lg shadow-indigo-100/50"
              >
                <img src={ElanPortrait} srcSet={`${ElanPortraitSmall} 540w, ${ElanPortrait} 724w`} sizes="(min-width: 768px) 460px, 300px" alt="Portrait of Elanchezhiyan in a dark suit" width={724} height={965} className="absolute inset-0 h-full w-full object-cover object-top [mask-image:linear-gradient(to_bottom,black_62%,rgba(0,0,0,0.5)_82%,transparent_100%)]" decoding="async" />
                                <div className="absolute left-3 bottom-3 z-10 rounded-full border border-white/60 dark:border-white/10 bg-white/70 dark:bg-slate-800/70 backdrop-blur px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Team Lead | Full Stack .NET Developer
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Experience Timeline */}
        <section className="skip-offscreen mb-6 md:mb-12">
          <motion.h2 initial={prefersReducedMotion ? false : "hidden"} whileInView="show" viewport={VIEWPORT} variants={fadeUp} className="text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-6 md:mb-12 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 theme-green:from-green-600 theme-green:dark:from-green-400 theme-green:via-emerald-600 theme-green:dark:via-emerald-400 theme-green:to-teal-600 theme-green:dark:to-teal-400 bg-clip-text text-transparent">
            Professional Journey
          </motion.h2>

          {isMobile ? (
            <MobileTimeline experiences={experiences} />
          ) : (
            <TrailJourney experiences={experiences} />
          )}
        </section>

        <AvatarBand />

        {/* Technical Expertise Section */}
        <div className="skip-offscreen">
          <TechnicalExpertise />
        </div>

        <div className="skip-offscreen">
          <Certifications />
        </div>

        {/* Call to Action */}
        <BuildCTA />
      </div>
    </>
  );
};

interface Experience {
  year: string;
  title: string;
  company: string;
  location: string;
  type: "job" | "promotion";
  intro?: string;
  description: string;
  companyWebsite?: string;
}

const TrailNode: React.FC<{
  exp: Experience;
  index: number;
  total: number;
  isCurrent: boolean;
}> = ({ exp, index, total, isCurrent }) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const inFocus = useInView(ref, { margin: "-35% 0px -35% 0px" });
  const focused = isCurrent || prefersReducedMotion || inFocus;
  const isEven = index % 2 === 0;

  // Dot size grows towards the current role.
  const depth = total > 1 ? index / (total - 1) : 1;
  const dotSize = isCurrent ? 26 : Math.round(10 + depth * 8);

  const RoleIcon = exp.type === "promotion" ? Trophy : Briefcase;

  const dot = (
    <div
      className="relative z-10 justify-self-center flex-shrink-0 md:[grid-column:2] md:[grid-row:1]"
          >
      {isCurrent && (
        <>
          <span className="absolute -inset-2 rounded-full bg-emerald-400/30 blur-md" />
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-50" />
        </>
      )}
      <div
        className={`relative rounded-full border-4 border-white dark:border-gray-900 shadow-md ${
          isCurrent
            ? ""
            : "bg-gradient-to-br from-blue-500 to-purple-600 theme-green:from-green-500 theme-green:to-emerald-600"
        }`}
        style={{
          width: dotSize,
          height: dotSize,
          ...(isCurrent
            ? {
                background:
                  "radial-gradient(circle at 35% 30%, #6ee7b7, #10b981 70%)",
                boxShadow: "0 0 22px rgba(16,185,129,0.55)",
              }
            : {}),
        }}
      />
    </div>
  );

  const card = (
    <div
      className={`group relative bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm rounded-2xl border-2 shadow-lg transition-shadow duration-500 hover:shadow-xl p-5 md:p-6 ${
        isCurrent
          ? "border-green-400/70 dark:border-green-500/70 shadow-xl"
          : "border-blue-300/50 dark:border-blue-700/40 theme-green:border-green-300/50 theme-green:dark:border-green-700/40"
      }`}
      style={!isCurrent && focused ? { boxShadow: "0 12px 28px rgba(37, 99, 235, 0.2)" } : undefined}
          >
      <div className="flex items-start gap-3 mb-3">
        <div
          className={`w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0 ${
            isCurrent
              ? "bg-gradient-to-br from-emerald-500 to-sky-500"
              : "bg-gradient-to-br from-blue-500 to-purple-600 theme-green:from-green-500 theme-green:to-emerald-600"
          }`}
        >
          <RoleIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="font-mono font-semibold text-sm text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600"
                          >
              {exp.year}
            </span>
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-[10px] font-semibold rounded-full shadow">
                You are here
              </span>
            )}
            {!isCurrent && exp.type === "promotion" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-[10px] font-semibold rounded-full">
                Promoted
              </span>
            )}
          </div>
          <h3
            className={`font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-300 theme-green:dark:from-green-300 dark:via-purple-300 theme-green:dark:via-teal-300 dark:to-indigo-300 theme-green:dark:to-emerald-300 theme-green:from-green-600 theme-green:via-emerald-600 theme-green:to-teal-600 bg-clip-text text-transparent leading-tight ${
              isCurrent ? "text-xl md:text-2xl" : "text-base md:text-lg"
            }`}
          >
            {exp.title}
          </h3>
        </div>
      </div>

      {exp.companyWebsite ? (
        <a
          href={exp.companyWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 font-semibold text-blue-700 dark:text-blue-300 theme-green:dark:text-green-300 theme-green:text-green-700 hover:underline ${
            isCurrent ? "mb-4 text-sm" : "mb-2 text-sm"
          }`}
        >
          <ExternalLink className="w-3.5 h-3.5" />
          {exp.company}
        </a>
      ) : (
        <div
          className={`font-semibold text-gray-700 dark:text-gray-300 ${
            isCurrent ? "mb-4 text-sm" : "mb-2 text-sm"
          }`}
        >
          {exp.company}
        </div>
      )}

      <div
        className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${
          isCurrent ? "mb-3 text-sm" : "mb-2 text-sm"
        }`}
      >
        <MapPin
          className={
            isCurrent
              ? "w-4 h-4 text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600"
              : "w-3.5 h-3.5 text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600"
          }
        />
        {exp.location}
      </div>

      {isCurrent && exp.intro && (
        <p className="text-sm italic font-medium text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600 border-l-4 border-blue-300 dark:border-blue-600 theme-green:dark:border-green-600 theme-green:border-green-300 pl-4 py-1.5 mb-3 bg-blue-50/50 dark:bg-blue-900/20 theme-green:dark:bg-green-900/20 theme-green:bg-green-50/50 rounded-r-lg">
          {exp.intro}
        </p>
      )}

      <p
        className={`text-gray-700 dark:text-gray-300 leading-relaxed ${
          isCurrent ? "text-sm md:text-base" : "text-sm md:text-base"
        }`}
      >
        {exp.description}
      </p>
    </div>
  );

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8"
    >
      <div aria-hidden="true" className="hidden md:block absolute left-1/2 -translate-x-1/2 w-3 rounded-full border-x border-white/70 shadow-md pointer-events-none" style={{ top: index === 0 ? "50%" : "-24px", bottom: index === total - 1 ? "50%" : "-24px", background: "repeating-linear-gradient(to bottom, white 0 8px, transparent 8px 16px) center / 2px 100% no-repeat, rgba(51, 65, 85, 0.8)" }} />
      {dot}
      <div className={`md:[grid-row:1] ${isEven ? "md:[grid-column:1]" : "md:[grid-column:3]"}`}>
        {card}
      </div>
    </div>
  );
};

const TrailJourney: React.FC<{ experiences: Experience[] }> = ({
  experiences,
}) => {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl max-w-5xl mx-auto px-4 py-8 md:px-10 md:py-14">
      {/* Landscape backdrop — a gradient fallback under the real, hand-picked
          trail illustration (low-poly trees, stone path, bridge, compass).
          The image is dimmed way down in dark mode rather than swapped,
          since it's a single bright daytime scene, not a day/night pair. */}
      <div
        className="absolute inset-0 -z-30 bg-gradient-to-b from-sky-100 via-emerald-50/60 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 theme-green:dark:to-emerald-950 theme-green:from-green-50 theme-green:via-emerald-50 theme-green:to-teal-100"
        aria-hidden="true"
      />
      {/* The static HTML always holds this wide timeline, so phones, which
          switch to MobileTimeline, get an empty image instead of the backdrop. */}
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
        />
        <img
          src="/about-bg.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 w-full h-full object-cover object-top dark:opacity-40"
        />
      </picture>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-white/50 dark:to-slate-950/60"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-8 md:gap-12">
        {experiences.map((exp, index) => (
          <TrailNode
            key={index}
            exp={exp}
            index={index}
            total={experiences.length}
            isCurrent={index === experiences.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export default About;
