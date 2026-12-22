import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import testimonialsData from "@/data/testimonials.json";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
}

const PREVIEW_IDS = [3, 1, 2];
const all = testimonialsData as Testimonial[];
const picked = PREVIEW_IDS.map((id) => all.find((t) => t.id === id)).filter(
  (t): t is Testimonial => Boolean(t),
);

const truncate = (s: string, n: number) =>
  s.length > n ? `${s.slice(0, n).trimEnd()}…` : s;

/** Home-page teaser for the full /testimonials page. */
export const TestimonialsPreview: React.FC = () => (
  <section
    className="container mx-auto px-4 py-8"
    aria-labelledby="home-testimonials"
  >
    <div className="text-center mb-8">
      <h2
        id="home-testimonials"
        className="text-2xl md:text-3xl font-bold mb-2"
      >
        What clients and colleagues say
      </h2>
    </div>
    <div className="grid gap-5 md:grid-cols-3">
      {picked.map((t) => (
        <figure
          key={t.id}
          className="rounded-2xl border bg-card p-5 flex flex-col"
        >
          <Quote className="h-5 w-5 text-blue-600 mb-3" aria-hidden="true" />
          <blockquote className="text-sm text-muted-foreground flex-1">
            {truncate(t.quote, 220)}
          </blockquote>
          <figcaption className="mt-4 text-sm">
            <strong>{t.name}</strong>
            <span className="block text-muted-foreground">
              {t.role}, {t.company}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
    <div className="text-center mt-6">
      <Link
        to="/testimonials/"
        className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-300 hover:underline"
      >
        Read all testimonials <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </section>
);
