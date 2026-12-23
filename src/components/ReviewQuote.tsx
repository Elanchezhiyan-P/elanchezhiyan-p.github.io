import React from "react";
import type { Sentence } from "@/data/relatedTestimonials";

/** A short review next to the work it speaks to. */
export const ReviewQuote: React.FC<{ review: Sentence; className?: string }> = ({ review, className = "" }) => (
  <figure
    className={`rounded-2xl bg-blue-50 p-5 dark:bg-slate-800/60 theme-green:bg-green-50 theme-green:dark:bg-slate-800/60 ${className}`}
  >
    <blockquote className="text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
      &ldquo;{review.text}&rdquo;
    </blockquote>
    <figcaption className="mt-3 flex items-center gap-3 text-sm">
      {review.avatar ? (
        <img src={review.avatar} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 shrink-0 rounded-full object-cover" />
      ) : (
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 font-semibold text-white theme-green:bg-green-700">
          {review.name.charAt(0)}
        </span>
      )}
      <span className="min-w-0">
        <span className="block font-semibold text-slate-900 dark:text-white">{review.name}</span>
        <span className="block text-slate-600 dark:text-slate-300">{review.role}</span>
      </span>
    </figcaption>
  </figure>
);
