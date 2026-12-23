import { useState } from "react";
import { FileText, Play, Trophy, Youtube } from "lucide-react";
import { trackAchievementClick } from "@/utils/analytics";

const YOUTUBE_VIDEO_ID = "kI_edk-3tew";
const YOUTUBE_URL = `https://youtu.be/${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_THUMBNAIL = `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;
const ARTICLE_URL =
  "https://elanchezhiyan-p.medium.com/benchmarking-healthcare-pdf-generation-in-net-535cdfb00f86";

const LINK =
  "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300";

/** The IronPDF Writing Contest award, with its video and article. */
export const RecognitionSection = () => {
  const [videoActive, setVideoActive] = useState(false);

  return (
    <article className="overflow-hidden rounded-xl border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="relative aspect-video overflow-hidden rounded-t-xl bg-gray-900">
        {videoActive ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
            title="IronPDF Writing Contest - Healthcare PDF Generation Benchmark in .NET"
            allow="accelerate-media; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              trackAchievementClick(
                "IronPDF Writing Contest - Video Play"
              );
              setVideoActive(true);
            }}
            className="group/play absolute inset-0 w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 theme-green:focus-visible:ring-green-500 focus-visible:ring-offset-2"
            aria-label="Play the IronPDF Writing Contest tutorial video"
          >
            <img
              src={YOUTUBE_THUMBNAIL}
              alt="Thumbnail for the IronPDF Writing Contest healthcare PDF generation benchmark tutorial"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute inset-0 bg-black/30 group-hover/play:bg-black/40 transition-colors duration-300" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/90 shadow-xl">
                <Play
                  className="w-6 h-6 md:w-7 md:h-7 text-red-600 fill-red-600"
                  aria-hidden="true"
                />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <p className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
          <Trophy className="h-4 w-4" aria-hidden="true" />
          2nd place, IronPDF Writing Contest
        </p>
        <h3 className="mt-2 font-plex text-xl font-bold text-slate-900 dark:text-white">
          Healthcare PDF generation benchmark in .NET
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          An article and video comparing IronPDF, QuestPDF and iText on a
          healthcare document.
        </p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackAchievementClick("IronPDF Writing Contest - YouTube")}
            className={LINK}
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
            Watch on YouTube
          </a>
          <a
            href={ARTICLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackAchievementClick("IronPDF Writing Contest - Article")}
            className={LINK}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Read the article
          </a>
        </div>
      </div>
    </article>
  );
};
