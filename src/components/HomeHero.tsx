import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCountUp } from "@/hooks/useCountUp";
import { trackBookCall } from "@/utils/analytics";
import { fadeUp, heroRise, pressable, stagger } from "./homeMotion";

interface HomeHeroProps {
  yearsOfExperience: number;
  prefersReducedMotion: boolean;
  /** True when rendered to static HTML at build time (see src/prerender). */
  prerender?: boolean;
}

/**
 * The home page's first screen. It is also rendered to static HTML at build
 * time and shipped inside #root, so the text paints before any JavaScript
 * runs. When that static copy is present, the entrance animation is skipped:
 * the content is already on screen and must not vanish and fade back in.
 */
export const HomeHero: React.FC<HomeHeroProps> = ({
  yearsOfExperience,
  prefersReducedMotion,
  prerender = false,
}) => {
  const [skipIntro] = useState(
    () => prerender || (typeof document !== "undefined" && !!document.getElementById("home-shell")),
  );
  // Above the fold, so it plays on mount rather than on scroll.
  return (
    <motion.section
      className="relative container mx-auto px-4 py-4 md:py-6 overflow-hidden"
      variants={stagger(0.1)}
      initial={skipIntro ? false : "hidden"}
      animate="show"
    >
      {/* Ambient backdrop — dot-grid + soft radial glow, sits behind the
          hero content only (not the whole page, unlike ParticleBackground). */}
      <div
        className="absolute inset-0 -z-10 opacity-60 dark:opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(59,130,246,0.35) 1px, transparent 1.4px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 60% 60% at 30% 30%, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 60% at 30% 30%, black 40%, transparent 80%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -z-10 -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-500/10 theme-green:bg-green-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-start">
        <div className="space-y-4">
          <div className="space-y-3">
            <motion.div variants={heroRise} className="flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-green-700 dark:text-green-400 theme-green:text-green-700">
                Status: Open for freelance projects
              </span>
            </motion.div>

            <motion.h1
              variants={heroRise}
              className="font-mono font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-balance text-gray-900 dark:text-gray-100"
            >
              Elanchezhiyan P
              <span className="sr-only"> — Team Lead | Full Stack .NET Developer | Azure Cloud &amp; Distributed Systems | AI Engineering</span>
            </motion.h1>

            <motion.p
              variants={heroRise}
              className="font-plex text-lg md:text-xl font-semibold text-blue-700 dark:text-blue-400 theme-green:text-green-700 theme-green:dark:text-green-400"
            >
              Team Lead | Full Stack .NET Developer | Azure Cloud &amp; Distributed Systems | AI Engineering
            </motion.p>

            <motion.p
              variants={heroRise}
              className="font-plex text-base leading-relaxed text-gray-600 dark:text-gray-400 max-w-[46ch]"
            >
              Team Lead with{" "}
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                {yearsOfExperience}+ years
              </span>{" "}
              of experience leading 20+ engineers across six concurrent products and architecting scalable, secure Azure cloud applications and AI features — built for the
              load, the audit, and the 2&nbsp;a.m. page.
            </motion.p>
          </div>

          <motion.div variants={stagger(0.05)} className="flex flex-wrap gap-2">
            <motion.div variants={fadeUp} {...pressable}>
              <Link to="/projects">
                <Button
                  size="lg"
                  className="group relative bg-blue-700 theme-green:bg-green-700 text-white px-5 md:px-6 py-2.5 md:py-3 text-sm font-mono font-semibold rounded-sm hover:bg-blue-800 theme-green:hover:bg-green-800 transition-colors duration-200"
                >
                  <span className="flex items-center gap-2">
                    View my work
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} {...pressable}>
              <a
                href="https://topmate.io/elanchezhiyan_poosamani"
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackBookCall}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="group px-5 md:px-6 py-2.5 md:py-3 text-sm font-mono font-semibold rounded-sm border-2 border-gray-400 dark:border-gray-600 bg-white dark:bg-gray-900 shadow-sm text-gray-800 dark:text-gray-200 hover:border-blue-700 dark:hover:border-blue-400 theme-green:hover:border-green-700 hover:text-blue-700 dark:hover:text-blue-400 theme-green:hover:text-green-700 transition-colors duration-200"
                >
                  Book a call
                </Button>
              </a>
            </motion.div>
            <motion.div variants={fadeUp} {...pressable}>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="ghost"
                  className="px-5 md:px-6 py-2.5 md:py-3 text-sm font-mono font-semibold rounded-sm text-gray-600 dark:text-gray-400 hover:text-blue-700 dark:hover:text-blue-400 theme-green:hover:text-green-700 hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors duration-200"
                >
                  Get in touch
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Animated Quick Stats */}
          <AnimatedStats yearsOfExperience={yearsOfExperience} />
        </div>

        <motion.div variants={heroRise}>
          <TerminalHero prefersReducedMotion={prefersReducedMotion} />
        </motion.div>
      </div>
    </motion.section>
  );
};

const AnimatedStats: React.FC<{ yearsOfExperience: number }> = ({
  yearsOfExperience,
}) => {
  const yearsCounter = useCountUp({
    end: Math.floor(yearsOfExperience),
    duration: 2000,
    suffix: "+",
  });
  const projectsCounter = useCountUp({
    end: 30,
    duration: 2200,
    suffix: "+",
  });
  const performanceCounter = useCountUp({
    end: 30,
    duration: 1800,
    suffix: "%",
  });

  const stats = [
    {
      ...yearsCounter,
      label: "Years",
    },
    {
      ...projectsCounter,
      label: "Shipped",
    },
    {
      ...performanceCounter,
      label: "Faster APIs",
    },
  ];

  return (
    // Inherits the hero's "hidden"/"show" variant through MotionContext, then
    // runs its own tighter 0.05s stagger across the three tiles.
    <motion.div
      variants={stagger(0.05)}
      className="flex flex-wrap gap-x-6 gap-y-2 pt-3 border-t border-gray-200 dark:border-gray-800"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          variants={fadeUp}
          className="group flex flex-col items-center gap-1"
          ref={stat.ref}
        >
          <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16">
            <span
              className="absolute inset-0 rounded-full border-2 border-dashed border-blue-400/40 dark:border-blue-500/40 theme-green:border-green-400/40 group-hover:animate-spin"
              style={{ animationDuration: "3s" }}
              aria-hidden="true"
            />
            <div className="font-mono font-semibold text-xl md:text-2xl tabular-nums text-gray-900 dark:text-gray-100">
              {stat.displayValue}
            </div>
          </div>
          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-gray-500 dark:text-gray-400">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

const TerminalHero: React.FC<{
  prefersReducedMotion: boolean;
}> = ({ prefersReducedMotion }) => {
  const scriptLines = [
    "$ whoami",
    "elanchezhiyan-p — team lead | full stack .net developer",
    "",
    "$ cat status",
    "● open for freelance projects",
    "",
    "$ _",
  ];
  const fullScript = scriptLines.join("\n");

  const [charCount, setCharCount] = useState(
    prefersReducedMotion ? fullScript.length : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setCharCount(fullScript.length);
      return;
    }
    setCharCount(0);
    const interval = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= fullScript.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 16);
    return () => window.clearInterval(interval);
  }, [fullScript, prefersReducedMotion]);

  const revealedLines = fullScript.slice(0, charCount).split("\n");

  return (
    <div className="rounded-sm border border-gray-200 dark:border-gray-800 bg-gray-900 dark:bg-black overflow-hidden shadow-xl">
      {/* title bar */}
      <div className="flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-4 md:py-2.5 bg-gray-800 dark:bg-gray-950 border-b border-gray-700/60">
        <div className="flex gap-1 md:gap-1.5">
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-green-500/70" />
        </div>
        <img
          src="/Elan-48.webp"
          alt="Elanchezhiyan P"
          width={18}
          height={18}
          className="w-4 h-4 md:w-[18px] md:h-[18px] rounded-full object-cover"
        />
        <span className="font-mono text-[11px] md:text-xs text-gray-400">elan@cloud — zsh</span>
      </div>

      {/* body */}
      <div className="px-3.5 py-3 md:px-5 md:py-5 font-mono text-[11px] leading-snug md:text-sm md:leading-relaxed">
        {/* Invisible copy of the finished script reserves its final height, so the
            typing animation never pushes the content below it down (CLS). */}
        <div className="relative">
        <div aria-hidden="true" className="invisible">
          {scriptLines.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap break-words">
              {line || " "}
            </div>
          ))}
        </div>
        <div className="absolute inset-0">
        {revealedLines.map((line, index) => {
          const isLast = index === revealedLines.length - 1;
          const isPrompt = line.startsWith("$ ");
          const isStatus = line.startsWith("●");
          return (
            <div key={index} className="whitespace-pre-wrap break-words">
              {isPrompt ? (
                <>
                  <span className="text-blue-400 theme-green:text-green-400">$ </span>
                  <span className="text-gray-100">{line.slice(2)}</span>
                </>
              ) : isStatus ? (
                <span className="text-green-400">{line}</span>
              ) : (
                <span className="text-gray-400">{line || " "}</span>
              )}
              {isLast && (
                <span
                  aria-hidden="true"
                  className={`inline-block w-2 h-4 bg-gray-300 ml-0.5 align-text-bottom ${
                    prefersReducedMotion ? "" : "animate-pulse"
                  }`}
                />
              )}
            </div>
          );
        })}
        </div>
        </div>
      </div>
    </div>
  );
};
