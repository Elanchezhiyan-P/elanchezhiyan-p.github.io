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

            <motion.p
              variants={heroRise}
              className="font-plex text-base font-semibold text-gray-700 dark:text-gray-200 md:text-lg"
            >
              Elanchezhiyan P &middot; Coimbatore
            </motion.p>

            <motion.h1
              variants={heroRise}
              className="font-plex text-4xl font-bold leading-[1.08] tracking-tight text-balance text-gray-900 dark:text-white sm:text-5xl"
            >
              <span className="text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300">
                Team Lead
              </span>{" "}
              and .NET developer, open to freelance work
            </motion.h1>

            <motion.p
              variants={heroRise}
              className="font-plex text-lg leading-relaxed text-gray-600 dark:text-gray-300 max-w-[44ch]"
            >
              I plan the work, lead the team and stay hands-on in .NET and Azure. Through
              CodeByElan I take on API, Azure and AI projects, with a written scope before
              any code.
            </motion.p>
          </div>

          <motion.div variants={stagger(0.05)} className="flex flex-wrap items-center gap-3">
            <motion.div variants={fadeUp} {...pressable}>
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-md bg-blue-700 px-7 text-base font-semibold text-white hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800"
              >
                <Link to="/projects/">
                  See my work
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
            <motion.div variants={fadeUp} {...pressable}>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-md border-gray-400 px-6 text-base font-semibold text-gray-800 hover:bg-gray-100 dark:border-gray-500 dark:text-gray-100 dark:hover:bg-gray-800"
              >
                <a
                  href="https://topmate.io/elanchezhiyan_poosamani/1648346"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackBookCall}
                >
                  Book a free 15-minute call
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Quick Stats */}
          <AnimatedStats yearsOfExperience={yearsOfExperience} />
        </div>

        <motion.div variants={heroRise} className="min-w-0">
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

  // Leading people comes first: it is what the headline promises.
  const stats = [
    { ...engineersCounter, label: "engineers led" },
    { ...projectsCounter, label: "projects shipped" },
    { ...yearsCounter, label: "years of experience" },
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
