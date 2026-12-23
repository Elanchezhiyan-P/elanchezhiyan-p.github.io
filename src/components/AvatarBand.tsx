import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "@/lib/motion";
import { ArrowRight, Check } from "lucide-react";
import { fadeUp, stagger } from "./homeMotion";
import AvatarImage from "@/assets/elan-avatar-lit.webp";
import AvatarSmall from "@/assets/elan-avatar-lit-420.webp";

const POINTS = [
  "Architecture direction and engineering standards for the whole team",
  "CI/CD with quality gates and blue-green releases",
  "Proposals, estimates and SOWs before the build starts",
];

/**
 * "How I work" band. The avatar is taller than the panel, so its head rises
 * above the top edge. The section's top padding reserves that overlap.
 */
export const AvatarBand: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger(0.1)}
      className="mb-6 md:mb-12 pt-20 md:pt-24"
    >
      <div className="relative grid items-end gap-6 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-900 to-indigo-950 theme-green:from-green-900 theme-green:via-emerald-900 theme-green:to-emerald-950 px-6 pb-8 md:grid-cols-[2fr_3fr] md:gap-10 md:px-12 md:pb-10">
        <motion.div
          variants={fadeUp}
          className="relative mx-auto -mt-16 w-52 md:-mt-20 md:w-72"
        >
          <div
            className="absolute inset-x-6 bottom-0 h-4 rounded-full bg-black/50 blur-md"
            aria-hidden="true"
          />
          <motion.img
            src={AvatarImage}
            srcSet={`${AvatarSmall} 420w, ${AvatarImage} 695w`}
            sizes="(min-width: 768px) 288px, 208px"
            alt="3D cartoon avatar of Elanchezhiyan"
            width={695}
            height={1000}
            loading="lazy"
            decoding="async"
            className="relative h-auto w-full"
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>

        <motion.div variants={fadeUp} className="md:self-center md:pt-10">
          <h2 className="mb-4 text-2xl font-bold text-white md:text-4xl">
            How I work
          </h2>
          <p className="mb-5 text-base leading-relaxed text-indigo-100 theme-green:text-emerald-100 md:text-lg">
            I lead a 20+ engineer team and stay involved from the first
            estimate to the production release.
          </p>
          <ul className="mb-6 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-white md:text-base">
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-300 theme-green:text-green-300"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>
          <Link
            to="/projects/"
            className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-900 theme-green:text-emerald-900 transition-colors duration-300 hover:bg-indigo-100 theme-green:hover:bg-emerald-100"
          >
            See my projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};
