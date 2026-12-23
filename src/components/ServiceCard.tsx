import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { ReviewQuote } from "@/components/ReviewQuote";
import { ServiceRouteMap } from "@/components/ServiceRouteMap";
import { ServiceScene } from "@/components/ServiceScene";
import { caseStudies } from "@/data/caseStudies";
import { routeTime, type Offer } from "@/data/offers";
import { sentenceForOffer } from "@/data/relatedTestimonials";

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 theme-green:focus-visible:ring-green-600";
const HEADING = "mb-3 font-plex text-lg font-semibold text-slate-900 dark:text-white";

/**
 * A problem, drawn, with the service that solves it. Opening it shows the whole service in a
 * window over the page, so the page itself never moves. The window's content is
 * always in the HTML, which keeps it readable for search engines.
 */
export const ServiceCard: React.FC<{ offer: Offer }> = ({ offer }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const review = sentenceForOffer(offer.id);
  const caseStudy = caseStudies.find((study) => study.offer === offer.id);
  const titleId = `${offer.id}-title`;

  return (
    <li id={offer.id} className="scroll-mt-24">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow] hover:border-blue-600 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-400 theme-green:hover:border-green-600 theme-green:dark:hover:border-green-400">
        <div className="h-32 bg-blue-100 py-1 dark:bg-slate-950 theme-green:bg-green-100 theme-green:dark:bg-slate-950 sm:h-36">
          <div className="h-full transition-transform duration-300 motion-safe:group-hover:scale-105">
            <ServiceScene id={offer.id} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-plex text-xl font-semibold leading-snug text-balance text-slate-900 dark:text-white">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => dialogRef.current?.showModal()}
              className="text-left after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-blue-600 theme-green:focus-visible:after:ring-green-600"
            >
              {offer.problem}
            </button>
          </h3>
          <p className="mb-5 mt-1 text-sm text-slate-600 dark:text-slate-300">{offer.name}</p>
          <div className="mt-auto flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-600 dark:text-slate-300">
              {offer.price && <strong className="block font-semibold text-slate-900 dark:text-white">{offer.price}</strong>}
              {routeTime(offer)}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
            >
              See the route
              <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto mb-0 max-h-[92dvh] w-full max-w-full flex-col overflow-hidden rounded-t-3xl bg-white p-0 text-left backdrop:bg-slate-950/60 open:flex motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:slide-in-from-bottom-4 dark:bg-slate-900 sm:mb-auto sm:w-[min(56rem,calc(100%-3rem))] sm:rounded-3xl"
      >
        <div className="flex items-start gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-8 sm:py-5">
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="font-plex text-xl font-bold leading-snug text-slate-900 dark:text-white sm:text-2xl">
              {offer.problem}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300 sm:text-base">{offer.name}</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
            className={`-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white ${FOCUS}`}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-200">{offer.tagline}</p>
          <div className="[container-type:inline-size]">
            <ServiceRouteMap offer={offer} />
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className={HEADING}>What you get</h3>
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                {offer.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300"
                      aria-hidden="true"
                    />
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={HEADING}>Who it suits</h3>
              <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">{offer.forWho}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{offer.outcome}</p>
              {caseStudy && (
                <Link
                  to={`/projects/${caseStudy.slug}/`}
                  className={`mt-2 inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-semibold text-blue-700 hover:underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300 ${FOCUS}`}
                >
                  Read the {caseStudy.name} case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {review && <ReviewQuote review={review} className="mt-5" />}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-8">
          <p className="hidden text-sm font-medium text-slate-700 dark:text-slate-200 sm:block">
            {offer.price ? `${offer.duration}, ${offer.price}` : offer.duration}
          </p>
          <Link
            to={`/contact/?offer=${offer.id}`}
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 sm:w-auto rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:ring-offset-2 theme-green:bg-green-700 theme-green:hover:bg-green-800 ${FOCUS}`}
          >
            Request this service
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </dialog>
    </li>
  );
};
