import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { offers } from "@/data/offers";
import { BuildCTA } from "@/components/BuildCTA";

const Services: React.FC = () => (
  <>
    <Helmet>
      <title>Services - Elanchezhiyan P | .NET Performance Audit & Healthcare Integration</title>
      <meta
        name="description"
        content="Fixed-scope services from Elanchezhiyan P: a .NET performance audit for slow APIs, memory leaks and database load, and a healthcare .NET integration sprint."
      />
      <link rel="canonical" href="https://codebyelan.in/services" />
    </Helmet>
    <div className="pt-14 md:pt-20 pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="text-center mb-10 md:mb-14">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Services</h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Two fixed-scope offers, so you know what you get, and by when,
            before we start.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          {offers.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="rounded-2xl border bg-card p-6 flex flex-col"
            >
              <h2 className="text-xl md:text-2xl font-bold mb-2">{o.name}</h2>
              <p className="text-muted-foreground mb-4">{o.tagline}</p>
              <p className="flex items-center gap-2 text-sm font-medium mb-1">
                <Clock className="h-4 w-4" /> {o.duration}
                {o.price ? ` · ${o.price}` : ""}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                <strong>Best for:</strong> {o.forWho}
              </p>
              <ul className="space-y-2 mb-4 text-sm">
                {o.deliverables.map((d) => (
                  <li key={d} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-green-600" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mb-6">{o.outcome}</p>
              <Button asChild className="mt-auto">
                <Link to={`/contact?offer=${o.id}`}>
                  Request this <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </article>
          ))}
        </div>
        <BuildCTA />
      </div>
    </div>
  </>
);

export default Services;
