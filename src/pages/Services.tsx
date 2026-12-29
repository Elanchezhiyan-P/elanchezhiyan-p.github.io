import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { offers, offerCategories } from "@/data/offers";
import { BuildCTA } from "@/components/BuildCTA";
import { ServiceCard } from "@/components/ServiceCard";
import { HowItWorks } from "@/components/HowItWorks";

const Services: React.FC = () => {
  const { hash } = useLocation();

  // Links such as /services/#performance-audit (home page and blog posts) open that service.
  useEffect(() => {
    const match = offers.find((offer) => `#${offer.id}` === hash);
    const card = match && document.getElementById(match.id);
    if (!card) return;
    card.scrollIntoView({ block: "center" });
    const dialog = card.querySelector("dialog");
    if (dialog && !dialog.open) dialog.showModal();
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>Services - Elanchezhiyan P | Azure Security, .NET, Node.js, PHP &amp; React</title>
        <meta
          name="description"
          content="Fixed-scope services from Elanchezhiyan P: AI document processing, Azure security and deployment, single sign-on, .NET performance, legacy upgrades, API integration, React and React Native."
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

      <div className="container mx-auto max-w-6xl px-0 py-8 sm:px-4 md:py-14">
        <header className="mb-10 max-w-3xl md:mb-14">
          <h1 className="font-plex text-4xl font-bold leading-[1.1] tracking-tight text-balance text-slate-900 dark:text-white md:text-6xl">
            What do you need help with?
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
            Open the one that sounds like yours to see the route from day one to
            done.
          </p>
        </header>

        <div className="space-y-12 md:space-y-16">
          {offerCategories.map((category) => (
            <section key={category.id} aria-labelledby={`${category.id}-services`}>
              <h2
                id={`${category.id}-services`}
                className="font-plex text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                {category.title}
              </h2>
              <p className="mb-5 mt-1 text-slate-600 dark:text-slate-300">{category.blurb}</p>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {offers
                  .filter((offer) => offer.category === category.id)
                  .map((offer) => (
                    <ServiceCard key={offer.id} offer={offer} />
                  ))}
                {category.id === "frontend" && (
                  <li>
                    <Link
                      to="/contact/"
                      className="flex h-full flex-col rounded-2xl bg-blue-700 p-5 text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 theme-green:bg-green-700 theme-green:hover:bg-green-800 theme-green:focus-visible:ring-green-600"
                    >
                      <span className="mt-auto font-plex text-2xl font-bold leading-snug">Something else?</span>
                      <span className="mb-5 mt-1.5 text-balance">Describe the problem and I'll tell you if I can help.</span>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold">
                        Tell me about it
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                )}
              </ul>
            </section>
          ))}
        </div>

        <HowItWorks className="mb-12 mt-14 md:mb-16 md:mt-20" />

        <BuildCTA />
      </div>
    </>
  );
};

export default Services;
