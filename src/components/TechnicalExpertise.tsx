import React, { useId, useRef, useState } from "react";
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
  type ExpertiseDomain,
} from "@/data/technicalExpertise";

// Counted from the data so it never drifts from what the cards actually show.
const TOTAL_SKILLS = new Set(
  EXPERTISE_DOMAINS.flatMap((d) => [...d.core, ...d.supporting].map((skill) => skill.name)),
).size;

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

/** How many supporting (secondary) pills show before a card needs "+N more". */
const SUPPORTING_PREVIEW_COUNT = 6;

const CORE_CHIP =
  "inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-semibold leading-snug text-blue-800 dark:border-blue-800/60 dark:bg-blue-900/25 dark:text-blue-100 theme-green:border-green-200/80 theme-green:bg-green-50 theme-green:text-green-800 theme-green:dark:border-green-800/60 theme-green:dark:bg-green-900/25 theme-green:dark:text-green-100 md:text-[13px]";

const DomainCard: React.FC<{ domain: ExpertiseDomain; index: number }> = ({
  domain,
  index,
}) => {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const Icon = DOMAIN_ICONS[domain.id] ?? Layers;
  const isPrimary = index === 0; // Cloud & Azure Architecture — the visual anchor
  const visibleSupporting = expanded
    ? domain.supporting
    : domain.supporting.slice(0, SUPPORTING_PREVIEW_COUNT);
  const hiddenCount = domain.supporting.length - visibleSupporting.length;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
    >
      {/* Accent bar: always on for the lead domain, revealed on hover for the rest. */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 theme-green:from-green-500 theme-green:to-emerald-500 transition-opacity duration-300 ${
          isPrimary ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm theme-green:from-green-500 theme-green:to-emerald-600">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-tight text-slate-900 dark:text-white md:text-lg">
            {domain.title}
          </h3>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400 dark:text-slate-500">
            {domain.core.length} core &middot; {domain.supporting.length} supporting
          </p>
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {domain.description}
      </p>

      {/* Core skills: the ones that define this domain, tinted chips. */}
      <div className="mb-4 flex flex-wrap gap-2">
        {domain.core.map((skill) => (
          <span key={skill.name} className={CORE_CHIP}>
            <span className="leading-none" aria-hidden="true">
              {skill.icon}
            </span>
            {skill.name}
          </span>
        ))}
      </div>

      {/* Supporting skills: real and used, but secondary, so small and muted.
          mt-auto pins this block to the bottom so cards in a row line up. */}
      {domain.supporting.length > 0 && (
        <div className="mt-auto border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400 dark:text-slate-500">
            Also works with
          </p>
          <div className="flex flex-wrap gap-1.5">
            {visibleSupporting.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800/70 dark:text-slate-300"
              >
                <span className="leading-none" aria-hidden="true">
                  {skill.icon}
                </span>
                {skill.name}
              </span>
            ))}
            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-blue-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 theme-green:dark:text-green-400 theme-green:text-green-600"
                aria-expanded={expanded}
                aria-controls={panelId}
              >
                +{hiddenCount} more
              </button>
            )}
            {expanded && domain.supporting.length > SUPPORTING_PREVIEW_COUNT && (
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-slate-400 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 dark:hover:text-slate-300"
              >
                Show less
              </button>
            )}
            {domain.supporting.length > SUPPORTING_PREVIEW_COUNT && (
              <span id={panelId} className="sr-only" aria-live="polite">
                {expanded
                  ? "All supporting skills shown"
                  : `${hiddenCount} more supporting skills hidden`}
              </span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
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
            Marketing-analytics tooling and delivery practices — real experience, kept
            separate so it doesn't crowd the engineering picture above.
          </p>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {ADDITIONAL_SKILLS.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-md"
              >
                <span className="leading-none" aria-hidden="true">
                  {skill.icon}
                </span>
                {skill.name}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const SUPPORT_CHIP =
  "inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800/70 dark:text-slate-300";

/**
 * Tabbed layout: a domain selector beside (desktop) or above (mobile, as a
 * horizontal scroller) one detail panel. Shows one domain at a time in full,
 * so there is no "+N more" and no wall of chips. Follows the WAI-ARIA tabs
 * pattern: arrow keys / Home / End move between tabs.
 */
const TabbedExpertise: React.FC = () => {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const domain = EXPERTISE_DOMAINS[active];
  const Icon = DOMAIN_ICONS[domain.id] ?? Layers;

  // On mobile the tabs scroll sideways: bring the chosen one to the middle of the strip
  // (scrolls the strip only, never the page).
  const select = (index: number) => {
    setActive(index);
    const tab = tabRefs.current[index];
    const list = tab?.parentElement;
    if (tab && list) {
      list.scrollTo({
        left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = EXPERTISE_DOMAINS.length - 1;
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = index === last ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = index === 0 ? last : index - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.08)}
      className="grid gap-5 lg:grid-cols-[19rem_1fr] lg:gap-8"
    >
      <motion.div
        variants={fadeUp}
        role="tablist"
        aria-label="Expertise domains"
        aria-orientation="vertical"
        className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {EXPERTISE_DOMAINS.map((d, i) => {
          const TabIcon = DOMAIN_ICONS[d.id] ?? Layers;
          const selected = i === active;
          return (
            <button
              key={d.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${baseId}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`flex flex-shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 lg:w-full ${
                selected
                  ? "border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md theme-green:from-green-600 theme-green:to-emerald-600"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/60 dark:border-gray-800 dark:bg-gray-900 dark:text-slate-300 dark:hover:border-blue-700 theme-green:dark:hover:border-green-700 dark:hover:bg-gray-800 theme-green:hover:border-green-300 theme-green:hover:bg-green-50/60"
              }`}
            >
              <TabIcon className="h-4 w-4 flex-shrink-0" />
              <span className="whitespace-nowrap text-sm font-semibold lg:whitespace-normal">
                {d.title}
              </span>
              <span
                className={`ml-auto hidden font-mono text-[11px] lg:inline ${
                  selected ? "text-white/80" : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {d.core.length + d.supporting.length}
              </span>
            </button>
          );
        })}
      </motion.div>

      <motion.div
        variants={fadeUp}
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={0}
        className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 dark:border-gray-800 dark:bg-gray-900 md:p-8"
      >
        <motion.div
          key={domain.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm theme-green:from-green-500 theme-green:to-emerald-600">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold leading-tight text-slate-900 dark:text-white md:text-xl">
              {domain.title}
            </h3>
          </div>
          <p className="mb-6 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 md:text-base">
            {domain.description}
          </p>

          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400 dark:text-slate-500">
            Core &middot; {domain.core.length}
          </p>
          <div className="mb-6 flex flex-wrap gap-2">
            {domain.core.map((skill) => (
              <span key={skill.name} className={CORE_CHIP}>
                <span className="leading-none" aria-hidden="true">
                  {skill.icon}
                </span>
                {skill.name}
              </span>
            ))}
          </div>

          {domain.supporting.length > 0 && (
            <>
              <p className="mb-2 border-t border-slate-100 pt-5 font-mono text-[10px] uppercase tracking-[0.08em] text-slate-400 dark:border-slate-800 dark:text-slate-500">
                Also works with &middot; {domain.supporting.length}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {domain.supporting.map((skill) => (
                  <span key={skill.name} className={SUPPORT_CHIP}>
                    <span className="leading-none" aria-hidden="true">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/**
 * "Technical Expertise" — redesigned around 6 capability domains (Cloud &
 * Azure, .NET & Backend, API & Integration, Data, DevOps/Reliability,
 * Architecture practices) instead of 12 flat tech-pill categories. Every
 * skill is carried over from the original data (see technicalExpertise.ts
 * for the full provenance note) — this is a presentation change, not new
 * content. Core skills per domain get a solid, larger treatment; secondary
 * skills are smaller and muted, so the card reads as "what this domain
 * covers" rather than an undifferentiated wall of pills.
 */
interface TechnicalExpertiseProps {
  /** "tabs" (default): domain selector + detail panel. "cards": all domains as a grid. */
  variant?: "tabs" | "cards";
}

export const TechnicalExpertise: React.FC<TechnicalExpertiseProps> = ({
  variant = "tabs",
}) => (
  <section aria-labelledby="tech-expertise-heading" className="mb-6 md:mb-12">
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(0.08)}
      className="text-center mb-8 md:mb-12 max-w-2xl mx-auto"
    >
      <motion.span
        variants={fadeUp}
        className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 theme-green:bg-green-50 theme-green:dark:bg-green-900/20 border border-blue-200 dark:border-blue-800 theme-green:border-green-200 theme-green:dark:border-green-800 text-xs font-semibold tracking-[0.08em] uppercase text-blue-700 dark:text-blue-300 theme-green:dark:text-green-300 theme-green:text-green-700 mb-4"
      >
        Technical Expertise
      </motion.span>
      <motion.h2
        id="tech-expertise-heading"
        variants={fadeUp}
        className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3"
      >
        Azure &bull; .NET &bull; Cloud Architecture
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed"
      >
        Designing scalable enterprise platforms, cloud-native applications, APIs,
        integrations, and reliable backend systems.
      </motion.p>
      <motion.p
        variants={fadeUp}
        className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400 dark:text-slate-500"
      >
        {EXPERTISE_DOMAINS.length} domains &middot; {TOTAL_SKILLS} technologies
      </motion.p>
    </motion.div>

    {variant === "tabs" ? (
      <TabbedExpertise />
    ) : (
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={stagger(0.08)}
        className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {EXPERTISE_DOMAINS.map((domain, index) => (
          <DomainCard key={domain.id} domain={domain} index={index} />
        ))}
      </motion.div>
    )}

    {/* What I Build — grounded in the actual role descriptions above (Professional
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
        What I Build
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
