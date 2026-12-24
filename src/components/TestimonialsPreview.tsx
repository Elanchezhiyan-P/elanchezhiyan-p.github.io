import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/lib/motion";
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

const SLIDE_INTERVAL = 5000;

/** Home-page teaser for the full /testimonials page: a swipeable slider. */
export const TestimonialsPreview: React.FC = () => {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const playing = !reduce && !held && !stopped;

  // Scrolls the track only, so the page itself never jumps.
  const show = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    setActive(index);
    track.scrollTo({ left: slide.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, [reduce]);

  // Keeps the dots in step after a swipe.
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    const nearest = slides.reduce(
      (best, slide, index) =>
        Math.abs(slide.offsetLeft - track.scrollLeft) <
        Math.abs(slides[best].offsetLeft - track.scrollLeft)
          ? index
          : best,
      0,
    );
    setActive(atEnd ? slides.length - 1 : nearest);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => show((active + 1) % picked.length), SLIDE_INTERVAL);
    return () => clearTimeout(timer);
    // Listed dependencies matter: the home page redraws often, which must not restart the timer.
  }, [playing, active, show]);

  return (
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
        // Mouse only: a tap on a phone must not leave the slider paused.
        onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setHeld(false)}
        onTouchStart={() => setHeld(true)}
        onTouchEnd={() => setHeld(false)}
        onTouchCancel={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="group"
          aria-label="Reviews"
          tabIndex={0}
          className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 [&::-webkit-scrollbar]:hidden"
        >
          {picked.map((t) => (
            <figure
              key={t.id}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-xl border border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 md:w-[60%] lg:w-[45%]"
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
      </div>
      <div className="mt-3 flex items-center justify-center gap-1">
        {picked.map((t, index) => (
          <button
            key={t.id}
            type="button"
            onClick={() => show(index)}
            aria-label={`Go to review ${index + 1}`}
            aria-current={index === active}
            className="flex h-8 min-w-6 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                index === active
                  ? "w-6 bg-blue-700 theme-green:bg-green-700"
                  : "w-2 bg-gray-300 dark:bg-gray-600"
              }`}
            />
          </button>
        ))}
        {!reduce && (
          <button
            type="button"
            onClick={() => setStopped((current) => !current)}
            aria-label={stopped ? "Play reviews" : "Pause reviews"}
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-full text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300"
          >
            {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>
    </section>
  );
};
