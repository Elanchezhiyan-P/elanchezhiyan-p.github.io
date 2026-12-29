import React from "react";

const STEPS = [
  { title: "Scoping call", text: "We agree the goal, scope and what done looks like, in writing." },
  { title: "Fixed-scope delivery", text: "I build or audit against that scope, with regular updates." },
  { title: "Handover", text: "You get the work, the notes and a walkthrough your team can own." },
];

/** The three steps of a project, shown on the home and services pages. */
export const HowItWorks: React.FC<{ className?: string }> = ({ className }) => (
  <section aria-labelledby="how-it-works" className={className}>
    <h2 id="how-it-works" className="mb-6 font-plex text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:mb-8 md:text-4xl">
      How it works
    </h2>
    <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
      {STEPS.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span
            aria-hidden="true"
            className="font-plex text-3xl font-bold leading-none text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
          >
            {index + 1}
          </span>
          <div>
            <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">{step.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);
