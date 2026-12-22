import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Clock, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  offers,
  offerCategories,
  type Offer,
  type OfferCategory,
  type OfferId,
} from "@/data/offers";
import { BuildCTA } from "@/components/BuildCTA";
import { ServiceCard } from "@/components/ServiceCard";
import { ACCENT, CATEGORY_LABEL } from "@/components/serviceCardTheme";

/** Order the cards appear in (kept separate from the data order, which drives blog keyword matching). */
const DISPLAY_ORDER: OfferId[] = [
  "azure-security",
  "azure-cloud",
  "performance-audit",
  "code-review",
  "api-integration",
  "healthcare-integration",
  "react-web",
  "react-native",
];

const orderedOffers = DISPLAY_ORDER.map((id) =>
  offers.find((o) => o.id === id),
).filter((o): o is Offer => !!o);

type Filter = "all" | OfferCategory;
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...offerCategories.map((c) => ({
    id: c.id as Filter,
    label: CATEGORY_LABEL[c.id],
  })),
];

const STATS = [
  { value: String(orderedOffers.length), label: "services" },
  { value: "3 days – 4 weeks", label: "timelines" },
  { value: "Clear", label: "deliverables" },
];

const STEPS = [
  { title: "Scoping call", text: "We agree the goal, scope and what done looks like, in writing." },
  { title: "Fixed-scope delivery", text: "I build or audit against that scope, with regular updates." },
  { title: "Handover", text: "You get the work, the notes and a walkthrough your team can own." },
];

const STACK = [
  {
    title: "Azure",
    items: ["App Service", "Azure SQL", "Storage", "Cosmos DB", "Azure AD", "Private endpoints", "Key Vault"],
  },
  {
    title: "Backend",
    items: [".NET", "Node.js (NestJS)", "PHP", "REST APIs", "CI/CD & Docker"],
  },
  {
    title: "Frontend & Mobile",
    items: ["React", "TypeScript", "React Native"],
  },
];

const Services: React.FC = () => {
  const reduce = !!useReducedMotion();
  const { hash } = useLocation();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Offer | null>(null);

  // Deep links such as /services#performance-audit (used by blog posts) open that service.
  useEffect(() => {
    const match = orderedOffers.find((o) => `#${o.id}` === hash);
    if (match) {
      setFilter("all");
      setSelected(match);
    }
  }, [hash]);

  const visible = orderedOffers.filter(
    (o) => filter === "all" || o.category === filter,
  );

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.5, ease: "easeOut" as const },
      };

  return (
    <>
      <Helmet>
        <title>Services - Elanchezhiyan P | Azure Security, .NET, Node.js, PHP &amp; React</title>
        <meta
          name="description"
          content="Fixed-scope services from Elanchezhiyan P: Azure security and private networking, Azure deployment, .NET performance, code and architecture review, API integration, React and React Native."
        />
        <meta
          property="og:title"
          content="Services - Elanchezhiyan P | Azure Security, .NET, Node.js, PHP &amp; React"
        />
        <meta
          property="og:description"
          content="Fixed-scope Azure, .NET, API integration, React and React Native services with clear timelines and deliverables."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://codebyelan.in/services/" />
      </Helmet>

      <div className="relative overflow-hidden pt-12 md:pt-20 pb-10">
        {/* Floating gradient orbs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden">
          <motion.div
            className="absolute -left-16 top-4 h-64 w-64 rounded-full bg-blue-400/30 blur-3xl theme-green:bg-emerald-400/30"
            animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 24, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-0 top-16 h-72 w-72 rounded-full bg-fuchsia-400/25 blur-3xl theme-green:bg-green-400/25"
            animate={reduce ? undefined : { x: [0, -36, 0], y: [0, 30, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-1/3 top-40 h-56 w-56 rounded-full bg-indigo-400/25 blur-3xl theme-green:bg-teal-400/25"
            animate={reduce ? undefined : { x: [0, 28, 0], y: [0, -28, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <section className="mb-8 text-center md:mb-12">
            <motion.p
              {...reveal}
              className="mb-4 inline-flex items-center rounded-full border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur"
            >
              Services
            </motion.p>
            <motion.h1
              {...reveal}
              className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl"
            >
              Engineering that ships,{" "}
              <motion.span
                className="bg-gradient-to-r from-blue-600 via-fuchsia-600 to-indigo-600 bg-[length:200%_100%] bg-clip-text text-transparent theme-green:from-green-600 theme-green:dark:from-green-400 theme-green:via-emerald-500 theme-green:dark:via-emerald-400 theme-green:to-teal-600 theme-green:dark:to-teal-400"
                animate={reduce ? undefined : { backgroundPositionX: ["0%", "100%", "0%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                with a clear scope
              </motion.span>
            </motion.h1>
            <motion.p
              {...reveal}
              className="mx-auto mb-7 max-w-2xl text-sm text-muted-foreground sm:text-base md:text-lg"
            >
              Azure, backend and frontend work, delivered as fixed-scope
              services so you know the timeline and deliverables before we
              start.
            </motion.p>
            <ul className="mx-auto grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
              {STATS.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.2 + i * 0.08, duration: 0.4 }}
                  className="rounded-2xl border bg-card/70 px-2 py-3 backdrop-blur sm:px-4"
                >
                  <span className="block text-sm font-bold leading-tight sm:text-lg">{s.value}</span>
                  <span className="block text-[11px] text-muted-foreground sm:text-xs">{s.label}</span>
                </motion.li>
              ))}
            </ul>
          </section>

          {/* Filter: mobile dropdown and desktop category buttons */}
          <div className="mb-7">
            <label className="block space-y-2 sm:hidden">
              <span className="block text-sm font-semibold">Filter services</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value as Filter)} className="h-12 w-full rounded-xl border border-border bg-card px-4 text-base font-medium text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                {FILTERS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                </select>
            </label>
            <div
              role="group"
              aria-label="Filter services"
              className="mx-auto hidden w-max items-center gap-1 rounded-full border bg-card/80 p-1 backdrop-blur sm:flex"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={active}
                    className={`relative min-h-[44px] min-w-0 rounded-full px-2 py-2 text-xs leading-tight font-medium transition-colors sm:min-h-0 sm:shrink-0 sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                      active ? "text-white" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduce ? undefined : "services-filter"}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md theme-green:from-green-600 theme-green:to-emerald-600"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Equal-size 3D cards */}
          <motion.div
            layout={!reduce}
            className="mb-16 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((o, i) => (
                <ServiceCard
                  key={o.id}
                  offer={o}
                  index={i}
                  reduce={reduce}
                  onOpen={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* How it works */}
          <motion.section {...reveal} aria-labelledby="how-it-works" className="mb-14">
            <h2 id="how-it-works" className="mb-6 text-center text-2xl font-bold md:mb-8 md:text-3xl">
              How it works
            </h2>
            <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
              {STEPS.map((s, i) => (
                <motion.li key={s.title} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : i * 0.1 }} className="flex gap-4 rounded-2xl border bg-card p-5 md:block">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white theme-green:from-green-600 theme-green:to-emerald-600 md:mb-4">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 font-semibold">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.section>

          {/* Stack */}
          <motion.section {...reveal} aria-labelledby="stack" className="mb-14">
            <h2 id="stack" className="mb-6 text-center text-2xl font-bold md:mb-8 md:text-3xl">
              Technologies behind the work
            </h2>
            <div className="grid gap-3 md:grid-cols-3 md:gap-4">
              {STACK.map((g) => (
                <div key={g.title} className="rounded-2xl border bg-card p-5">
                  <h3 className="mb-3 font-semibold">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="rounded-full border px-3 py-1 text-xs font-medium">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.section>

          <BuildCTA />
        </div>
      </div>

      {/* Details */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[85vh] w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl p-5 sm:max-w-xl sm:p-6">
          {selected && (
            <>
              <DialogHeader className="text-left">
                <p className={`text-xs font-semibold uppercase tracking-wide ${ACCENT[selected.category].text}`}>
                  {CATEGORY_LABEL[selected.category]}
                </p>
                <DialogTitle className="text-xl">{selected.name}</DialogTitle>
                <DialogDescription>{selected.tagline}</DialogDescription>
              </DialogHeader>

              <dl className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <dt className="sr-only">Timeline</dt>
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <dd className="font-medium">
                    {selected.duration}
                    {selected.price ? ` · ${selected.price}` : ""}
                  </dd>
                </div>
                <div className="flex items-start gap-2">
                  <dt className="sr-only">Best for</dt>
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <dd className="text-muted-foreground">{selected.forWho}</dd>
                </div>
              </dl>

              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  What you get
                </h3>
                <ul className="space-y-2 text-sm">
                  {selected.deliverables.map((d) => (
                    <li key={d} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="border-t pt-4 text-xs text-muted-foreground">{selected.outcome}</p>

              <Button
                asChild
                className="bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white shadow-md hover:from-blue-500 hover:to-indigo-500 theme-green:from-green-600 theme-green:to-emerald-600 theme-green:hover:from-green-500 theme-green:hover:to-emerald-500"
              >
                <Link to={`/contact?offer=${selected.id}`}>
                  Request this <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Services;
