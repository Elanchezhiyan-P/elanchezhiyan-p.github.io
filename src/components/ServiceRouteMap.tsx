import React from "react";
import { Flag } from "lucide-react";
import { routeTime, type Offer } from "@/data/offers";

/** A gentle road through four stops, one above the middle of each quarter of the map. */
const ROAD = "M100 78 C170 68 230 40 300 44 C370 48 430 82 500 78 C570 74 630 48 700 44";
const STOP_HEIGHTS = [78, 44, 78, 44];

const PIN = "flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white font-plex text-base font-bold dark:border-slate-900";
const STOP = `${PIN} bg-blue-700 text-white theme-green:bg-green-700`;
const FINISH = `${PIN} bg-amber-400 text-slate-950`;

/** The four steps of a service along a road: down the page on phones, across it from tablets up. */
export const ServiceRouteMap: React.FC<{ offer: Offer }> = ({ offer }) => {
  const last = offer.roadmap.length - 1;

  return (
    <div className="relative">
      <svg viewBox="0 0 800 120" className="hidden h-auto w-full sm:block" fill="none" strokeLinecap="round" aria-hidden="true">
        <path d={ROAD} strokeWidth={26} className="stroke-slate-800 dark:stroke-slate-600" />
        <path d={ROAD} strokeWidth={2.5} strokeDasharray="10 12" className="stroke-amber-400" />
      </svg>
      <ol className="sm:grid sm:grid-cols-4">
        {offer.roadmap.map((step, index) => (
          <li key={step} className="relative flex gap-4 pb-7 last:pb-0 sm:block sm:px-2 sm:pb-0 sm:text-center">
            {index < last && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[11px] top-4 flex w-3.5 justify-center bg-slate-800 dark:bg-slate-600 sm:hidden"
              >
                <span className="h-full border-l-2 border-dashed border-amber-400" />
              </span>
            )}
            <span
              aria-hidden="true"
              className={`relative shrink-0 sm:hidden ${index === last ? FINISH : STOP}`}
            >
              {index === last ? <Flag className="h-4 w-4 fill-current" /> : index + 1}
            </span>
            <div className="min-w-0 pt-1.5 sm:pt-0">
              <p className="text-[15px] font-semibold leading-snug text-balance text-slate-900 dark:text-white">{step}</p>
              {(index === 0 || index === last) && (
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                  {index === 0 ? "Day 1" : routeTime(offer)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      {offer.roadmap.map((step, index) => (
        <span
          key={step}
          aria-hidden="true"
          className={`absolute hidden -translate-x-1/2 -translate-y-1/2 sm:flex ${index === last ? FINISH : STOP}`}
          // The road is drawn 800 wide, so its heights are fractions of the map's width.
          style={{ left: `${12.5 + index * 25}%`, top: `calc(${STOP_HEIGHTS[index] / 8} * 1cqw)` }}
        >
          {index === last ? <Flag className="h-4 w-4 fill-current" /> : index + 1}
        </span>
      ))}
    </div>
  );
};
