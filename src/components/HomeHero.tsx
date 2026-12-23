import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "@/lib/motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCountUp } from "@/hooks/useCountUp";
import { trackBookCall } from "@/utils/analytics";
import { HeroVisual } from "./HeroVisual";
import { fadeUp, heroRise, pressable, stagger } from "./homeMotion";

interface HomeHeroProps {
  yearsOfExperience: number;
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
  prerender = false,
}) => {
  const [skipIntro] = useState(
    () => prerender || (typeof document !== "undefined" && !!document.getElementById("home-shell")),
  );
  // Above the fold, so it plays on mount rather than on scroll.
  return (
    <motion.section
      className="relative container mx-auto px-4 py-4 md:py-8 overflow-hidden"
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
            "radial-gradient(circle, hsl(var(--primary) / 0.35) 1px, transparent 1.4px)",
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

      <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 lg:items-center">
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
              className="font-plex text-4xl font-bold leading-[1.08] tracking-tight text-balance text-gray-900 dark:text-white sm:text-5xl lg:text-6xl"
            >
              I build and rescue .NET and Azure systems
            </motion.h1>

            <motion.p
              variants={heroRise}
              className="font-plex text-lg font-semibold text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300 md:text-xl"
            >
              Elanchezhiyan P, Team Lead and Full Stack .NET Developer
            </motion.p>

            <motion.p
              variants={heroRise}
              className="font-plex text-base leading-relaxed text-gray-600 dark:text-gray-300 max-w-[50ch]"
            >
              New applications, slow APIs, cloud moves and AI features: I help
              teams design them, fix them and get them safely into production.
            </motion.p>
          </div>

          <motion.div variants={stagger(0.05)} className="grid grid-cols-2 gap-2">
            <motion.div variants={fadeUp} {...pressable} className="col-span-2">
              <a
                href="https://topmate.io/elanchezhiyan_poosamani/1648346"
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackBookCall}
              >
                <Button
                  size="lg"
                  className="w-full h-auto min-h-11 whitespace-normal text-center bg-blue-700 theme-green:bg-green-700 text-white px-5 md:px-6 py-2.5 md:py-3 text-sm font-mono font-semibold rounded-sm hover:bg-blue-800 theme-green:hover:bg-green-800"
                                  >
                  Book a free 15-minute discovery call
                </Button>
              </a>
            </motion.div>
            <motion.div variants={fadeUp} {...pressable}>
              <Link to="/projects/">
                <Button
                  size="lg"
                  variant="outline" className="w-full group border-gray-500 text-gray-800 hover:bg-gray-100 dark:border-gray-400 dark:text-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 px-5 md:px-6 py-2.5 md:py-3 text-sm font-mono font-semibold rounded-sm"
                                  >
                  <span className="flex items-center gap-2">
                    View my work
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} {...pressable}>
              <Link to="/contact/">
                <Button
                  size="lg"
                  variant="outline"
                  className="px-5 md:px-6 py-2.5 md:py-3 text-sm font-mono font-semibold rounded-sm w-full border-gray-500 text-gray-800 hover:bg-gray-100 dark:border-gray-400 dark:text-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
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
          <HeroVisual />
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
  const engineersCounter = useCountUp({
    end: 20,
    duration: 1800,
    suffix: "+",
  });

  const stats = [
    { ...yearsCounter, label: "years of experience" },
    { ...projectsCounter, label: "projects shipped" },
    { ...engineersCounter, label: "engineers led" },
  ];

  return (
    // Inherits the hero's "hidden"/"show" variant through MotionContext, then
    // runs its own tighter 0.05s stagger across the three tiles.
    <motion.div
      variants={stagger(0.05)}
      className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-300 dark:border-gray-700"
    >
      {stats.map((stat) => (
        <motion.div key={stat.label} variants={fadeUp} ref={stat.ref}>
          <div className="font-plex text-2xl font-bold tabular-nums text-gray-900 dark:text-white md:text-3xl">
            {stat.displayValue}
          </div>
          <div className="text-xs leading-snug text-gray-600 dark:text-gray-300 md:text-sm">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
