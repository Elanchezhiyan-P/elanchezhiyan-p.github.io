import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { offerForPost } from "@/data/offers";

/** End-of-post call to action pointing at the offer that matches the article. */
export const OfferCTA: React.FC<{ title: string; tags: string[] }> = ({
  title,
  tags,
}) => {
  const offer = offerForPost(title, tags);
  return (
    <div className="mt-3 rounded-lg border border-blue-200 theme-green:border-green-200 bg-blue-50/60 theme-green:bg-green-50/60 dark:bg-blue-950/30 theme-green:dark:bg-green-950/30 dark:border-blue-900 theme-green:dark:border-green-900 p-3 text-sm">
      <p className="mb-1">
        Facing this in your own system? <strong>{offer.name}</strong> —{" "}
        {offer.duration}.
      </p>
      <Link
        to={`/services/#${offer.id}`}
        className="inline-flex items-center gap-1 font-semibold text-blue-700 theme-green:text-green-700 dark:text-blue-300 theme-green:dark:text-green-300 hover:underline"
      >
        See the offer <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
};
