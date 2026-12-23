import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import testimonialsData from "@/data/testimonials.json";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

const PREVIEW_IDS = [3, 1, 2];
const all = testimonialsData as Testimonial[];
const picked = PREVIEW_IDS.map((id) => all.find((t) => t.id === id)).filter(
  (t): t is Testimonial => Boolean(t),
);

/**
 * The opening sentences of a quote, up to about n characters. It stops at the
 * first sentence that does not fit, so nothing is cut mid-word or skipped.
 */
const excerpt = (quote: string, n: number) => {
  const [first, ...rest] = quote.split(/(?<=[.!?])\s+/);
  let text = first;
  for (const sentence of rest) {
    if (`${text} ${sentence}`.length > n) break;
    text = `${text} ${sentence}`;
  }
  return text;
};

/** Home-page teaser for the full /testimonials page. */
export const TestimonialsPreview: React.FC = () => (
  <section className="container mx-auto px-4 py-6 md:py-12" aria-labelledby="home-testimonials">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
      <h2
        id="home-testimonials"
        className="font-plex text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl"
      >
        What clients and colleagues say
      </h2>
      <Link
        to="/testimonials/"
        className="group inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
      >
        Read all reviews
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
    <div
      role="group"
      aria-label="Reviews"
      tabIndex={0}
      className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0"
    >
      {picked.map((t) => (
        <figure
          key={t.id}
          className="flex w-[85%] shrink-0 snap-start flex-col rounded-xl md:w-auto border border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
        >
          <blockquote className="flex-1 leading-relaxed text-slate-800 dark:text-slate-100">
            {excerpt(t.quote, 220)}
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3 text-sm">
            <img
              src={t.avatar}
              alt=""
              loading="lazy"
              className="h-11 w-11 shrink-0 rounded-full object-cover"
            />
            <span>
              <strong className="block text-slate-900 dark:text-white">{t.name}</strong>
              <span className="text-slate-600 dark:text-slate-300">
                {t.role.includes(t.company) ? t.role : `${t.role}, ${t.company}`}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
);
