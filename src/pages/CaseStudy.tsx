import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ExpertiseScene } from "@/components/ExpertiseScene";
import { ReviewQuote } from "@/components/ReviewQuote";
import { caseStudies } from "@/data/caseStudies";
import { offers } from "@/data/offers";
import { sentenceForProject } from "@/data/relatedTestimonials";
import { normalizePath } from "@/utils/routePath";
import NotFound from "./NotFound";

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 theme-green:focus-visible:ring-green-600";
const H2 = "font-plex text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl";
const ACCENT = "text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300";
const BODY = "leading-relaxed text-slate-600 dark:text-slate-300";

const CaseStudy: React.FC = () => {
  const slug = normalizePath(useLocation().pathname).split("/").pop();
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return <NotFound />;

  const offer = offers.find((o) => o.id === study.offer)!;
  const review = sentenceForProject(study.projectId);
  const others = caseStudies.filter((s) => s !== study);

  return (
    <>
      <Helmet>
        <title>{study.seo.title}</title>
        <meta name="description" content={study.seo.description} />
        <meta property="og:title" content={study.seo.title} />
        <meta property="og:description" content={study.seo.description} />
        <meta property="og:type" content="article" />
        <link rel="canonical" href={`https://codebyelan.in/projects/${study.slug}/`} />
      </Helmet>

      <article className="mx-auto max-w-6xl py-6 md:py-12">
        <Link
          to="/projects/"
          className={`inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold hover:underline ${ACCENT} ${FOCUS}`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        <header className="mt-3 grid items-center gap-8 lg:grid-cols-[1fr_26rem] lg:gap-14">
          <div>
            <p className={`font-semibold ${ACCENT}`}>{study.name} case study</p>
            <h1 className="mt-2 font-plex text-3xl font-bold leading-[1.12] tracking-tight text-balance text-slate-900 dark:text-white md:text-5xl">
              {study.headline}
            </h1>
            <p className={`mt-5 max-w-xl text-base md:text-lg ${BODY}`}>{study.summary}</p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">My role:</span> {study.role}
            </p>
          </div>
          <div className="h-52 rounded-2xl bg-blue-100 py-3 dark:bg-slate-900 theme-green:bg-green-100 theme-green:dark:bg-slate-900 md:h-72">
            <ExpertiseScene id={study.scene} />
          </div>
        </header>

        <dl className="mt-10 grid gap-6 rounded-2xl bg-blue-800 p-6 text-white theme-green:bg-green-800 sm:grid-cols-3 md:mt-14 md:p-8">
          {study.results.map((result) => (
            <div key={result.value} className="flex flex-col">
              <dt className="order-2 mt-1 text-[15px] leading-snug text-blue-50 theme-green:text-green-50">{result.detail}</dt>
              <dd className="order-1 font-plex text-2xl font-bold tracking-tight md:text-3xl">{result.value}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="need" className="mt-12 grid gap-5 md:mt-20 lg:grid-cols-[18rem_1fr] lg:gap-14">
          <h2 id="need" className={H2}>What it had to do</h2>
          <ul className="space-y-3 text-base text-slate-700 dark:text-slate-200 md:text-lg">
            {study.need.map((item) => (
              <li key={item} className="border-b border-slate-200 pb-3 leading-relaxed last:border-0 dark:border-slate-800">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="flow" className="mt-12 md:mt-20">
          <h2 id="flow" className={H2}>How it works</h2>
          <ol className="mt-6 md:mt-8 md:grid md:grid-cols-5">
            {study.flow.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 pb-6 before:absolute before:bottom-0 before:left-[17px] before:top-0 before:w-0.5 before:bg-blue-200 last:pb-0 last:before:hidden dark:before:bg-slate-700 theme-green:before:bg-green-200 theme-green:dark:before:bg-slate-700 md:block md:pb-0 md:pr-5 md:before:bottom-auto md:before:right-0 md:before:top-[17px] md:before:h-0.5 md:before:w-auto">
                <span
                  aria-hidden="true"
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-plex font-bold ${
                    index === study.flow.length - 1
                      ? "bg-amber-400 text-slate-950"
                      : "bg-blue-700 text-white theme-green:bg-green-700"
                  }`}
                >
                  {index + 1}
                </span>
                <div className="md:mt-4">
                  <h3 className="font-semibold leading-snug text-slate-900 dark:text-white">{step.title}</h3>
                  <p className={`mt-1 text-[15px] ${BODY}`}>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="decisions" className="mt-12 md:mt-20">
          <h2 id="decisions" className={H2}>What I did, and why</h2>
          <div className="mt-6 grid gap-x-12 gap-y-8 md:mt-8 md:grid-cols-2">
            {study.decisions.map((decision) => (
              <div key={decision.title}>
                <h3 className="font-plex text-lg font-semibold text-slate-900 dark:text-white">{decision.title}</h3>
                <p className={`mt-1.5 ${BODY}`}>{decision.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="stack" className="mt-12 grid gap-8 md:mt-20 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="stack" className={H2}>Built with</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {study.stack.map((tool) => (
                <li
                  key={tool}
                  className="rounded-lg bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-900 dark:bg-blue-500/20 dark:text-blue-100 theme-green:bg-green-100 theme-green:text-green-900 theme-green:dark:bg-green-500/20 theme-green:dark:text-green-100"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
          {review && (
            <div>
              <h2 className={H2}>From someone I worked with</h2>
              <ReviewQuote review={review} className="mt-5" />
            </div>
          )}
        </section>

        <section
          aria-labelledby="similar"
          className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900 md:mt-20 md:flex md:items-center md:justify-between md:gap-10 md:p-8"
        >
          <div>
            <h2 id="similar" className={H2}>Need something similar?</h2>
            <p className={`mt-2 max-w-xl ${BODY}`}>
              {offer.name}: {offer.tagline}
            </p>
          </div>
          <div className="mt-5 flex shrink-0 flex-col gap-3 sm:flex-row md:mt-0 md:flex-col">
            <Link
              to={`/contact/?offer=${offer.id}`}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800 ${FOCUS}`}
            >
              Request this service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={`/services/#${offer.id}`}
              className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold hover:underline ${ACCENT} ${FOCUS}`}
            >
              See what you get
            </Link>
          </div>
        </section>

        <nav aria-labelledby="more" className="mt-12 md:mt-16">
          <h2 id="more" className={H2}>More case studies</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  to={`/projects/${other.slug}/`}
                  className={`block h-full rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-400 theme-green:hover:border-green-600 theme-green:dark:hover:border-green-400 ${FOCUS}`}
                >
                  <span className={`text-sm font-semibold ${ACCENT}`}>{other.name}</span>
                  <span className="mt-1 block font-plex text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {other.headline}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </>
  );
};

export default CaseStudy;
