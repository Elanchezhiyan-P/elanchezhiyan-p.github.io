import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Github, Minus, X } from "lucide-react";
import { CaseStudyFeature, CaseStudyLink } from "@/components/CaseStudyLinks";
import { ExpertiseScene } from "@/components/ExpertiseScene";
import { ReviewQuote } from "@/components/ReviewQuote";
import { caseStudies, type CaseStudy as Study } from "@/data/caseStudies";
import { offers } from "@/data/offers";
import { sentenceForProject } from "@/data/relatedTestimonials";
import { useActiveSection } from "@/hooks/useActiveSection";
import { normalizePath } from "@/utils/routePath";
import NotFound from "./NotFound";

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 theme-green:focus-visible:ring-green-600";
const H2 = "font-plex text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-[2rem] md:leading-tight";
const ACCENT = "text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300";
const BODY = "leading-relaxed text-slate-600 dark:text-slate-300";
const CARD = "rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900";
const TINT = "bg-blue-100 dark:bg-blue-500/20 theme-green:bg-green-100 theme-green:dark:bg-green-500/20";
const SECTION = "scroll-mt-28";
const PRIMARY_BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 theme-green:bg-green-700 theme-green:hover:bg-green-800";

const CaseStudyPage: React.FC<{ study: Study }> = ({ study }) => {
  const offer = offers.find((o) => o.id === study.offer)!;
  const review = sentenceForProject(study.projectId);
  const [next, ...alsoRelated] = study.related.map((slug) => caseStudies.find((s) => s.slug === slug)!);
  const flowTitle = study.flowTitle ?? "How it works";
  const contents = [
    { id: "need", label: "What it had to do" },
    { id: "flow", label: flowTitle },
    ...(study.measures ? [{ id: "measures", label: "The numbers" }] : []),
    ...(study.example ? [{ id: "example", label: "An example" }] : []),
    { id: "decisions", label: "What I did, and why" },
    { id: "guide", label: "Is it right for you?" },
  ];
  const active = useActiveSection(contents.map(({ id }) => id));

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

        <header className="mt-3 overflow-hidden rounded-3xl bg-blue-800 text-white theme-green:bg-green-800">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="p-6 md:p-10 lg:py-14">
              <p className="font-semibold text-amber-300">{study.name} case study</p>
              <h1 className="mt-3 font-plex text-3xl font-bold leading-[1.12] tracking-tight text-balance md:text-[2.75rem]">
                {study.headline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-50 theme-green:text-green-50 md:text-lg">
                {study.summary}
              </p>
            </div>
            <div className="mx-6 h-52 rounded-2xl bg-blue-100 py-4 dark:bg-slate-900 theme-green:bg-green-100 theme-green:dark:bg-slate-900 md:mx-10 md:h-72 lg:mx-0 lg:h-full lg:rounded-none lg:rounded-bl-3xl lg:p-8">
              <ExpertiseScene id={study.scene} />
            </div>
          </div>
          <dl className="mt-6 grid gap-px bg-white/20 sm:grid-cols-3 lg:mt-0">
            {study.results.map((result) => (
              <div key={result.value} className="flex flex-col bg-blue-900 px-6 py-5 theme-green:bg-green-900 md:px-10 md:py-7">
                <dt className="order-2 mt-1 text-[15px] leading-snug text-blue-100 theme-green:text-green-100">{result.detail}</dt>
                <dd className="order-1 font-plex text-2xl font-bold tracking-tight md:text-3xl">{result.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
          <aside>
            <div className="space-y-6 lg:sticky lg:top-28">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">My role</h2>
                <p className={`mt-1 text-[15px] ${BODY}`}>{study.role}</p>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Built with</h2>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {study.stack.map((tool) => (
                    <li
                      key={tool}
                      className={`rounded-md px-2 py-1 text-[13px] font-medium text-blue-900 dark:text-blue-100 theme-green:text-green-900 theme-green:dark:text-green-100 ${TINT}`}
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              {study.links && (
                <ul className="flex flex-wrap gap-2 lg:flex-col">
                  {study.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex min-h-11 items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-400 theme-green:hover:border-green-600 theme-green:dark:hover:border-green-400 ${FOCUS}`}
                      >
                        {link.href.includes("github.com") ? (
                          <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        {link.label}
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <nav aria-label="On this page" className="hidden lg:block">
                <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">On this page</h2>
                <ul className="border-l-2 border-slate-200 dark:border-slate-700">
                  {contents.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={active === id ? "true" : undefined}
                        className={`-ml-0.5 block border-l-2 py-1.5 pl-3.5 text-[15px] transition-colors ${
                          active === id
                            ? `border-blue-700 font-semibold dark:border-blue-400 theme-green:border-green-700 theme-green:dark:border-green-400 ${ACCENT}`
                            : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                        } ${FOCUS}`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <Link to={`/contact/?offer=${offer.id}`} className={`w-full max-lg:hidden ${PRIMARY_BUTTON} ${FOCUS}`}>
                Request this service
              </Link>
            </div>
          </aside>

          <div className="min-w-0 space-y-14 md:space-y-20">
            <section id="need" aria-labelledby="need-title" className={SECTION}>
              <h2 id="need-title" className={H2}>What it had to do</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {study.need.map((item) => (
                  <li key={item} className={`flex gap-3 p-4 leading-relaxed text-slate-800 dark:text-slate-100 ${CARD}`}>
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${TINT}`}>
                      <Check className={`h-3.5 w-3.5 ${ACCENT}`} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="flow" aria-labelledby="flow-title" className={SECTION}>
              <h2 id="flow-title" className={H2}>{flowTitle}</h2>
              <ol className="mt-5 rounded-2xl bg-slate-900 p-5 text-white dark:border dark:border-slate-700 md:grid md:grid-cols-5 md:px-4 md:py-8">
                {study.flow.map(({ title, detail, icon: Icon }, index) => {
                  const last = index === study.flow.length - 1;
                  return (
                    <li
                      key={title}
                      className="relative flex gap-4 pb-6 before:absolute before:bottom-0 before:left-[27px] before:top-14 before:w-0.5 before:bg-slate-600 last:pb-0 last:before:hidden md:flex-col md:items-center md:gap-0 md:px-1.5 md:pb-0 md:text-center md:before:bottom-auto md:before:left-[calc(50%+2rem)] md:before:top-[27px] md:before:h-0.5 md:before:w-[calc(100%-4rem)]"
                    >
                      <span
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                          last ? "bg-amber-400 text-slate-950" : "bg-blue-700 text-white theme-green:bg-green-700"
                        }`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="pt-1 md:pt-4">
                        <h3 className="font-semibold leading-snug">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {study.measures && (
              <section id="measures" aria-labelledby="measures-title" className={SECTION}>
                <h2 id="measures-title" className={H2}>{study.measures.title}</h2>
                {study.measures.note && <p className={`mt-2 max-w-2xl ${BODY}`}>{study.measures.note}</p>}
                <div className={`mt-5 space-y-8 p-5 md:p-7 ${CARD}`}>
                  {study.measures.groups.map((group) => (
                    <div key={group.label ?? "all"}>
                      {group.label && (
                        <h3 className="mb-3 font-plex text-lg font-semibold text-slate-900 dark:text-white">{group.label}</h3>
                      )}
                      <dl className="space-y-4">
                        {group.bars.map((bar) => (
                          <div key={bar.label} className="sm:grid sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-4">
                            <dt className="text-[15px] font-medium text-slate-700 dark:text-slate-200">{bar.label}</dt>
                            <dd className="mt-1 flex items-center gap-3 sm:mt-0">
                              <span
                                aria-hidden="true"
                                style={{ width: `${bar.share * 0.6}%` }}
                                className={`h-9 min-w-1 shrink-0 rounded-md ${bar.best ? "bg-amber-400" : "bg-slate-300 dark:bg-slate-600"}`}
                              />
                              <span className="font-plex text-lg font-bold leading-tight text-slate-900 dark:text-white">{bar.value}</span>
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {study.example && (
              <section id="example" aria-labelledby="example-title" className={SECTION}>
                <h2 id="example-title" className={H2}>{study.example.title}</h2>
                <p className={`mt-2 ${BODY}`}>An illustration with made-up content, not client data.</p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {study.example.cases.map((item) => (
                    <div key={item.question} className={`flex flex-col p-5 ${CARD}`}>
                      <h3 className="self-end rounded-2xl rounded-br-sm bg-blue-700 px-4 py-2.5 font-medium leading-snug text-white theme-green:bg-green-700">
                        {item.question}
                      </h3>
                      <dl className="mt-4 flex flex-1 flex-col gap-3">
                        {item.steps.map((step, index) => (
                          <div
                            key={step.label}
                            className={
                              index < item.steps.length - 1
                                ? "px-1"
                                : `mt-auto rounded-2xl rounded-bl-sm p-4 ${item.handedOver ? "bg-amber-100 dark:bg-amber-400/20" : TINT}`
                            }
                          >
                            <dt className="text-sm font-semibold text-slate-900 dark:text-white">{step.label}</dt>
                            <dd className="mt-0.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">{step.text}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section id="decisions" aria-labelledby="decisions-title" className={SECTION}>
              <h2 id="decisions-title" className={H2}>What I did, and why</h2>
              <ul className="mt-5 space-y-4">
                {study.decisions.map((decision) => (
                  <li key={decision.title} className={`overflow-hidden md:grid md:grid-cols-[1.35fr_1fr] ${CARD}`}>
                    <div className="p-5 md:p-6">
                      <h3 className="font-plex text-xl font-semibold leading-snug text-slate-900 dark:text-white">{decision.title}</h3>
                      <p className={`mt-2 ${BODY}`}>{decision.detail}</p>
                    </div>
                    <div className="border-t border-slate-200 bg-slate-100 p-5 dark:border-slate-700 dark:bg-slate-800 md:border-l md:border-t-0 md:p-6">
                      <p className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                        <X className="h-4 w-4 text-red-700 dark:text-red-300" strokeWidth={3} aria-hidden="true" />
                        Without it
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">{decision.without}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {review && (
              <section aria-label="Review">
                <ReviewQuote review={review} />
              </section>
            )}

            <section id="guide" aria-labelledby="guide-title" className={SECTION}>
              <h2 id="guide-title" className={H2}>Is this approach right for you?</h2>
              <p className={`mt-2 ${BODY}`}>General advice for similar projects, not details of this system.</p>
              <div className={`mt-5 overflow-hidden md:grid md:grid-cols-2 ${CARD}`}>
                {[
                  { title: "It suits you if", items: study.guide.suits, Icon: Check, tone: TINT },
                  { title: "Keep it simpler if", items: study.guide.simpler, Icon: Minus, tone: "" },
                ].map(({ title, items, Icon, tone }) => (
                  <div key={title} className={`p-5 md:p-6 ${tone}`}>
                    <h3 className="font-plex text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                    <ul className="mt-3 space-y-2.5">
                      {items.map((item) => (
                        <li key={item} className="flex gap-3 leading-relaxed text-slate-800 dark:text-slate-100">
                          <Icon className={`mt-1 h-4 w-4 shrink-0 ${ACCENT}`} strokeWidth={3} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <h3 className="mt-8 font-plex text-xl font-semibold text-slate-900 dark:text-white">Questions to settle first</h3>
              <dl className="mt-3 divide-y divide-slate-200 dark:divide-slate-700">
                {study.guide.questions.map((question) => (
                  <div key={question.ask} className="py-4 md:grid md:grid-cols-[1fr_1.2fr] md:gap-8">
                    <dt className="font-semibold leading-relaxed text-slate-900 dark:text-white">{question.ask}</dt>
                    <dd className={`mt-1 md:mt-0 ${BODY}`}>{question.why}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <section
          aria-labelledby="similar"
          className="mt-14 rounded-2xl bg-slate-900 p-6 text-white dark:border dark:border-slate-700 md:mt-20 md:flex md:items-center md:justify-between md:gap-10 md:p-9"
        >
          <div>
            <h2 id="similar" className="font-plex text-2xl font-bold tracking-tight md:text-[2rem] md:leading-tight">
              Need something similar?
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-300">
              <span className="block font-semibold text-white">{offer.name}</span>
              {offer.tagline}
            </p>
          </div>
          <div className="mt-6 flex shrink-0 flex-col gap-3 sm:flex-row md:mt-0 md:flex-col">
            <Link
              to={`/contact/?offer=${offer.id}`}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 text-[15px] font-semibold text-slate-950 transition-colors hover:bg-amber-300 ${FOCUS}`}
            >
              Request this service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={`/services/#${offer.id}`}
              className={`inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-500 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white ${FOCUS}`}
            >
              See what you get
            </Link>
          </div>
        </section>

        <nav aria-labelledby="more" className="mt-14 md:mt-20">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
            <h2 id="more" className={H2}>Read next</h2>
            <Link
              to="/projects/#case-studies"
              className={`inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-semibold hover:underline ${ACCENT} ${FOCUS}`}
            >
              See all {caseStudies.length} case studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
            <CaseStudyFeature study={next} />
            <div className="grid gap-4">
              {alsoRelated.map((other) => (
                <CaseStudyLink key={other.slug} study={other} />
              ))}
            </div>
          </div>
        </nav>
      </article>
    </>
  );
};

const CaseStudy: React.FC = () => {
  const slug = normalizePath(useLocation().pathname).split("/").pop();
  const study = caseStudies.find((s) => s.slug === slug);
  return study ? <CaseStudyPage key={study.slug} study={study} /> : <NotFound />;
};

export default CaseStudy;
