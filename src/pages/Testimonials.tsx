import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "@/lib/motion";
import { hasPrerenderedContent } from "@/utils/prerendered";
import { ArrowRight, Check, GitMerge, GitPullRequest, Linkedin } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { fadeUp, stagger } from "@/components/homeMotion";
import testimonialsData from "../data/testimonials.json";
import { calculateYearsOfExperience } from "@/utils/dateUtils";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
  linkedin?: string;
  tags?: string[];
}

/**
 * Giri Rajendran's review leads the thread because it is the only one that
 * speaks directly to architecture and scale.
 */
const LEAD_ID = 3;
const testimonials = [...(testimonialsData as Testimonial[])].sort(
  (a, b) => Number(b.id === LEAD_ID) - Number(a.id === LEAD_ID)
);

/** The phrase to mark in each quote. Must match the quote word for word. */
const HIGHLIGHTS: Record<number, string> = {
  1: "user-friendly, informative, and perfectly reflects the nature of our services",
  2: "exceptional skills in .NET development",
  3: "handles millions of events daily",
  4: "consistently exceeded our expectations and delivered on time",
  5: "A great person to work with and learn from",
  6: "consistently drives the delivery of scalable, high-quality solutions",
  7: "technical leadership, mentoring abilities, and commitment to team success",
};

const LABELS = Array.from(
  testimonials
    .flatMap((t) => t.tags ?? [])
    .reduce((counts, tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1), new Map<string, number>())
).sort((a, b) => b[1] - a[1]);

const FOCUS_RING =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950";

const Avatar: React.FC<{ testimonial: Testimonial; className: string }> = ({
  testimonial,
  className,
}) => {
  // Only photos supplied by the reviewer are shown; anyone else gets initials.
  if (testimonial.avatar.startsWith("/")) {
    return (
      <img
        src={testimonial.avatar}
        alt=""
        loading="lazy"
        className={`${className} shrink-0 rounded-full object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-blue-700 theme-green:bg-green-700 font-semibold text-white`}
    >
      {testimonial.name.charAt(0)}
    </span>
  );
};

const MarkedQuote: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  const phrase = HIGHLIGHTS[testimonial.id];
  const start = phrase ? testimonial.quote.indexOf(phrase) : -1;
  if (start < 0) return <>{testimonial.quote}</>;
  return (
    <>
      {testimonial.quote.slice(0, start)}
      <mark className="box-decoration-clone rounded-sm bg-blue-100 px-1 py-0.5 text-blue-950 dark:bg-blue-500/25 dark:text-blue-50 theme-green:bg-green-100 theme-green:text-green-950 theme-green:dark:bg-green-500/25 theme-green:dark:text-green-50">
        {phrase}
      </mark>
      {testimonial.quote.slice(start + phrase.length)}
    </>
  );
};

const Review: React.FC<{ testimonial: Testimonial; isLead: boolean }> = ({
  testimonial,
  isLead,
}) => {
  const role = testimonial.role.includes(testimonial.company)
    ? testimonial.role
    : `${testimonial.role}, ${testimonial.company}`;

  return (
    <article
      id={`review-${testimonial.id}`}
      aria-label={`Review from ${testimonial.name}`}
      className="relative flex scroll-mt-28 gap-4 md:gap-5"
    >
      <Avatar
        testimonial={testimonial}
        className="relative z-10 hidden h-12 w-12 text-lg ring-4 ring-slate-50 dark:ring-slate-950 sm:flex"
      />
      <div className="relative min-w-0 flex-1 rounded-xl border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
        <span
          aria-hidden="true"
          className="absolute -left-[7px] top-[18px] hidden h-3 w-3 rotate-45 border-b border-l border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800 sm:block"
        />
        <header className="flex items-center gap-3 rounded-t-xl border-b border-slate-300 bg-slate-100 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-800 md:px-5">
          <Avatar testimonial={testimonial} className="h-9 w-9 text-sm sm:hidden" />
          <p className="min-w-0 flex-1 text-sm text-slate-600 dark:text-slate-300">
            <span className="mr-2 font-semibold text-slate-900 dark:text-white">
              {testimonial.name}
            </span>
            <span className="block sm:inline">{role}</span>
          </p>
          {testimonial.linkedin && (
            <a
              href={testimonial.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${testimonial.name} on LinkedIn`}
              className={`-my-2 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300 theme-green:hover:text-green-700 theme-green:dark:hover:text-green-300 ${FOCUS_RING}`}
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
        </header>
        <div className="px-4 py-5 md:px-6 md:py-6">
          <blockquote
            className={
              isLead
                ? "font-plex text-xl font-medium leading-relaxed text-slate-900 dark:text-white md:text-[1.7rem] md:leading-[1.5]"
                : "text-base leading-7 text-slate-700 dark:text-slate-200"
            }
          >
            <MarkedQuote testimonial={testimonial} />
          </blockquote>
          {testimonial.tags && (
            <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
              {testimonial.tags.join(" / ")}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

const Testimonials = () => {
  const prefersReducedMotion = useReducedMotion();
  const [skipIntro] = useState(() => prefersReducedMotion || hasPrerenderedContent());
  const [label, setLabel] = useState<string | null>(null);
  const visible = label
    ? testimonials.filter((t) => t.tags?.includes(label))
    : testimonials;

  const mergeChecks = [
    `${testimonials.length} reviews from clients, managers and teammates`,
    `${calculateYearsOfExperience()}+ years of experience`,
    "30+ projects shipped",
  ];

  return (
    <>
      <Helmet>
        <title>Testimonials - Elanchezhiyan P | Client & Leadership Feedback</title>
        <meta
          name="description"
          content="Feedback from clients and technical leadership Elanchezhiyan P has worked with — on .NET development, scalable architecture, and delivery."
        />
        <meta
          name="keywords"
          content="Elanchezhiyan P Testimonials, Client Feedback, Software Developer Reviews, .NET Developer Testimonials"
        />
        <meta
          property="og:title"
          content="Testimonials - Elanchezhiyan P | Client & Leadership Feedback"
        />
        <meta
          property="og:description"
          content="Feedback from clients and technical leadership on .NET development, scalable architecture, and delivery."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://codebyelan.in/testimonials/" />
      </Helmet>

      <div className="container mx-auto max-w-6xl px-4 py-8 md:py-14">
        <motion.header
          initial={skipIntro ? false : "hidden"}
          animate="show"
          variants={stagger(0.08)}
          className="mb-8 border-b border-slate-300 pb-8 dark:border-slate-700 md:mb-10 md:pb-10"
        >
          <motion.h1
            variants={fadeUp}
            className="max-w-4xl font-plex text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white md:text-6xl"
          >
            Reviewed by the people I've worked with
          </motion.h1>
          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 text-sm text-slate-600 dark:text-slate-300"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-3.5 py-1.5 font-semibold text-white theme-green:bg-green-700">
              <GitPullRequest className="h-4 w-4" aria-hidden="true" />
              Open for projects
            </span>
            <span className="flex flex-wrap items-center gap-2 font-mono text-xs md:text-sm">
              <span className="rounded-md bg-blue-100 px-2 py-1 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200 theme-green:bg-green-100 theme-green:text-green-800 theme-green:dark:bg-green-500/20 theme-green:dark:text-green-200">
                elan/experience
              </span>
              <ArrowRight className="h-4 w-4" aria-label="into" />
              <span className="rounded-md bg-blue-100 px-2 py-1 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200 theme-green:bg-green-100 theme-green:text-green-800 theme-green:dark:bg-green-500/20 theme-green:dark:text-green-200">
                your-team/main
              </span>
            </span>
          </motion.div>
        </motion.header>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
          <aside className="lg:order-2">
            <div className="lg:sticky lg:top-28">
              <h2
                id="label-heading"
                className="mb-3 text-sm font-semibold text-slate-900 dark:text-white"
              >
                Filter by topic
              </h2>
              <div role="group" aria-labelledby="label-heading" className="flex flex-wrap gap-2">
                {LABELS.map(([tag, count]) => (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={label === tag}
                    onClick={() => setLabel(label === tag ? null : tag)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${FOCUS_RING} ${
                      label === tag
                        ? "border-blue-700 bg-blue-700 text-white theme-green:border-green-700 theme-green:bg-green-700"
                        : "border-slate-300 bg-white text-slate-700 hover:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 theme-green:hover:border-green-500 theme-green:dark:hover:border-green-400"
                    }`}
                  >
                    {tag}
                    <span className="font-mono font-normal">{count}</span>
                  </button>
                ))}
              </div>
              <p
                aria-live="polite"
                className="mt-3 flex min-h-6 items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
              >
                Showing {visible.length} of {testimonials.length}
                {label && (
                  <button
                    type="button"
                    onClick={() => setLabel(null)}
                    className={`rounded px-1 py-1 font-semibold text-blue-700 underline underline-offset-2 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300 ${FOCUS_RING}`}
                  >
                    Show all
                  </button>
                )}
              </p>

              <div className="mt-6 hidden border-t border-slate-300 pt-6 dark:border-slate-700 lg:block">
                <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
                  Reviewers
                </h2>
                <ul>
                  {visible.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#review-${t.id}`}
                        className={`flex items-center gap-2.5 rounded-md py-1.5 text-sm text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-200 dark:hover:text-blue-300 theme-green:hover:text-green-700 theme-green:dark:hover:text-green-300 ${FOCUS_RING}`}
                      >
                        <Avatar testimonial={t} className="h-6 w-6 text-[11px]" />
                        {t.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <section aria-label="Reviews" className="relative min-w-0">
            <span
              aria-hidden="true"
              className="absolute bottom-10 left-[23px] top-6 hidden w-0.5 bg-slate-300 dark:bg-slate-700 sm:block"
            />
            <div className="space-y-6 md:space-y-8">
              {visible.map((t) => (
                <Review key={t.id} testimonial={t} isLead={t.id === LEAD_ID} />
              ))}

              <div className="relative flex gap-4 md:gap-5">
                <span
                  aria-hidden="true"
                  className="relative z-10 hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white ring-4 ring-slate-50 theme-green:bg-green-700 dark:ring-slate-950 sm:flex"
                >
                  <GitMerge className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1 overflow-hidden rounded-xl border-2 border-blue-700 bg-white theme-green:border-green-700 dark:bg-slate-900">
                  <ul className="space-y-3 px-4 py-5 md:px-6">
                    {mergeChecks.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200 md:text-base"
                      >
                        <Check
                          className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400 theme-green:text-green-700 theme-green:dark:text-green-400"
                          aria-hidden="true"
                        />
                        {check}
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-slate-300 bg-slate-100 px-4 py-5 dark:border-slate-700 dark:bg-slate-800 md:px-6">
                    <h2 className="font-plex text-xl font-bold text-slate-900 dark:text-white md:text-2xl">
                      Ready to merge with your team
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Tell me about your project and what it needs to reach production.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Link
                        to="/contact/"
                        className={`inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800 ${FOCUS_RING}`}
                      >
                        Start a project
                      </Link>
                      <Link
                        to="/projects/"
                        className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-800 underline-offset-4 hover:underline dark:text-slate-100 ${FOCUS_RING}`}
                      >
                        See my projects
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Testimonials;
