import React, { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ExpertiseScene } from "@/components/ExpertiseScene";
import { motion, type Variants } from "@/lib/motion";
import {
  Cloud,
  Server,
  Plug,
  Database,
  Activity,
  Layers,
  Brain,
  ShieldCheck,
  HeartPulse,
  ChevronDown,
} from "lucide-react";
import {
  EXPERTISE_DOMAINS,
  ADDITIONAL_SKILLS,
  WHAT_I_BUILD,
} from "@/data/technicalExpertise";

const VIEWPORT = { once: true, margin: "-80px" };

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const stagger = (staggerChildren: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren: 0.05 } },
});

const DOMAIN_ICONS: Record<string, React.FC<{ className?: string }>> = {
  "cloud-azure": Cloud,
  "dotnet-backend": Server,
  "api-integration": Plug,
  "data-persistence": Database,
  "devops-reliability": Activity,
  "architecture-practices": Layers,
  "ai-llm": Brain,
  "identity-security": ShieldCheck,
  healthcare: HeartPulse,
};

const AdditionalSkillsReveal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-8 md:mt-10 max-w-3xl mx-auto text-center">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md px-2 py-1"
      >
        {open ? "Hide" : "View"} complete technology inventory
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <motion.div
          id={panelId}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-4 mb-3">
            Marketing analytics and delivery skills, kept separate from the
            engineering areas above.
          </p>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {ADDITIONAL_SKILLS.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-md"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

const HEADING = "text-sm font-semibold text-slate-900 dark:text-white";

/**
 * Area picker: nine tiles that all fit on a phone screen, with the chosen
 * area's skills underneath. Every area stays in the HTML; on wide screens they
 * share one grid cell, so the page keeps its height when the choice changes.
 * Follows the WAI-ARIA tabs pattern: arrow keys, Home and End move between tiles.
 */
const ExpertisePicker: React.FC = () => {
  const [active, setActive] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const count = EXPERTISE_DOMAINS.length;
    const next = {
      ArrowRight: (active + 1) % count,
      ArrowDown: (active + 1) % count,
      ArrowLeft: (active - 1 + count) % count,
      ArrowUp: (active - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Areas of expertise"
        className="grid grid-cols-3 gap-2 lg:grid-cols-9"
      >
        {EXPERTISE_DOMAINS.map((domain, index) => {
          const Icon = DOMAIN_ICONS[domain.id] ?? Layers;
          const selected = index === active;
          return (
            <button
              key={domain.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${baseId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 px-0.5 py-3 text-[13px] font-semibold max-[359px]:text-[11px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 theme-green:focus-visible:ring-green-500 md:py-4 md:text-sm ${
                selected
                  ? "border-blue-700 bg-blue-700 text-white theme-green:border-green-700 theme-green:bg-green-700"
                  : "border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 theme-green:hover:border-green-400 theme-green:dark:hover:border-green-500"
              }`}
            >
              <Icon
                className={`h-6 w-6 ${
                  selected
                    ? "text-white"
                    : "text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
                }`}
                aria-hidden="true"
              />
              {domain.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 md:mt-4 md:p-8 lg:grid">
        {EXPERTISE_DOMAINS.map((domain, index) => (
          <div
            key={domain.id}
            role="tabpanel"
            id={`${baseId}-panel-${index}`}
            aria-labelledby={`${baseId}-tab-${index}`}
            className={`gap-10 lg:grid lg:grid-cols-[18rem_1fr] lg:[grid-area:1/1] ${
              index === active ? "" : "hidden lg:invisible"
            }`}
          >
            <div>
              <h3 className="font-plex text-xl font-bold leading-snug text-balance text-slate-900 dark:text-white md:text-2xl">
                {domain.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {domain.description}
              </p>
              <div className="mt-4 h-40 rounded-xl bg-blue-100 py-2 dark:bg-slate-950 theme-green:bg-green-100 theme-green:dark:bg-slate-950 md:h-52 lg:mt-6">
                <ExpertiseScene id={domain.id} />
              </div>
            </div>
            <div className="mt-6 lg:mt-1">
              <h4 className={HEADING}>What I have done with it</h4>
              <ul className="mt-3 grid gap-x-8 gap-y-4 md:grid-cols-2 md:gap-y-5">
                {domain.work.map((item) => (
                  <li
                    key={item.title}
                    className="border-l-2 border-blue-300 pl-3 text-sm leading-relaxed text-slate-600 dark:border-blue-500/50 dark:text-slate-300 theme-green:border-green-300 theme-green:dark:border-green-500/50"
                  >
                    <strong className="block text-[15px] font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </strong>
                    {item.detail}
                    {item.link && (
                      <>
                        {" "}
                        <Link
                          to={item.link.to}
                          {...(item.link.to.startsWith("https:") && NEW_TAB)}
                          className="inline-block font-semibold text-blue-700 underline underline-offset-2 hover:no-underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
                        >
                          See {item.link.label}
                        </Link>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <h4 className={`mt-7 ${HEADING}`}>What I use most</h4>
              <ul className="mt-3 flex flex-wrap gap-1.5 md:gap-2">
                {domain.core.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-lg bg-blue-100 px-2.5 py-1 text-[13px] md:px-3 md:py-1.5 md:text-sm font-medium leading-snug text-blue-900 dark:bg-blue-500/20 dark:text-blue-100 theme-green:bg-green-100 theme-green:text-green-900 theme-green:dark:bg-green-500/20 theme-green:dark:text-green-100"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
              <h4 className={`mt-6 hidden lg:block ${HEADING}`}>Also used</h4>
              <button
                type="button"
                onClick={() => setShowAll((shown) => !shown)}
                aria-expanded={showAll}
                aria-controls={`${baseId}-more-${index}`}
                className={`mt-4 flex min-h-11 w-full items-center justify-between rounded-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 lg:hidden ${HEADING}`}
              >
                Also used ({domain.supporting.length})
                <ChevronDown
                  className={`h-4 w-4 ${showAll ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <ul
                id={`${baseId}-more-${index}`}
                className={`${showAll ? "flex" : "hidden lg:flex"} mt-2 flex-wrap gap-x-4 gap-y-1 text-sm md:gap-x-5 md:gap-y-1.5 leading-relaxed text-slate-600 dark:text-slate-300`}
              >
                {domain.supporting.map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** What I work with, by area, followed by the kinds of systems I build. */
export const TechnicalExpertise: React.FC = () => (
  <section aria-labelledby="tech-expertise-heading" className="mb-6 md:mb-12">
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.08)}
      className="text-center mb-6 md:mb-8 max-w-2xl mx-auto"
    >
      <motion.h2
        id="tech-expertise-heading"
        variants={fadeUp}
        className="mb-3 font-plex text-3xl font-bold tracking-tight text-balance text-slate-900 dark:text-white md:text-4xl"
      >
        Technical expertise
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
      >
        Azure, .NET and cloud architecture first. Pick an area to see what I have
        built with it and the tools I use.
      </motion.p>
    </motion.div>

    <ExpertisePicker />

    {/* What I Build, taken from the role descriptions above (Professional
        Journey) rather than new claims. */}
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.08)}
      className="mt-10 md:mt-14"
    >
      <motion.h3
        variants={fadeUp}
        className="text-center text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-6"
      >
        What I build
      </motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {WHAT_I_BUILD.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            className="p-5 rounded-xl border border-slate-100 dark:border-gray-800 bg-white dark:bg-gray-900"
          >
            <h4 className="font-bold text-sm md:text-base text-slate-900 dark:text-white mb-1.5">
              {item.title}
            </h4>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>

    <AdditionalSkillsReveal />
  </section>
);
