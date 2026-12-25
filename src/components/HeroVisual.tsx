import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";
import PortraitImage from "@/assets/hero-portrait.webp";
import PortraitImageSmall from "@/assets/hero-portrait-360.webp";
import dotnetLogo from "@/assets/tech/dotnetcore.svg";
import azureLogo from "@/assets/tech/azure.svg";
import cosmosLogo from "@/assets/tech/cosmosdb.svg";
import graphLogo from "@/assets/tech/knowledgegraph.svg";
import mongoLogo from "@/assets/tech/mongodb.svg";
import reactLogo from "@/assets/tech/react.svg";
import sqlServerLogo from "@/assets/tech/microsoftsqlserver.svg";
import typescriptLogo from "@/assets/tech/typescript.svg";

const SCENE_MS = 5000;

/** Bar heights, in percent of the chart: slow requests, then the drop after the fix. */
const RESPONSE_TIMES = [94, 100, 30, 16, 12, 10, 9, 9, 8, 9, 9];

const ResultScene: React.FC = () => (
  <>
    <div
      className="absolute inset-x-4 bottom-0 flex h-[46%] items-end gap-1.5 sm:inset-x-6 sm:gap-2"
      aria-hidden="true"
    >
      {RESPONSE_TIMES.map((height, index) => (
        <span
          key={index}
          className={`flex-1 rounded-t-md ${index < 2 ? "bg-amber-400" : "bg-white/70"}`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
    <p className="absolute left-4 top-5 font-plex text-white sm:left-6 sm:top-7">
      <span className="block text-xs font-medium sm:text-sm">API response time</span>
      <span className="mt-2 block text-lg font-semibold leading-none text-amber-300 sm:mt-3 sm:text-3xl lg:text-2xl">
        8 s
      </span>
      <span className="mt-1.5 block whitespace-nowrap text-2xl font-bold leading-none tracking-tight min-[390px]:text-3xl sm:mt-2 sm:text-5xl lg:text-2xl xl:text-[2rem]">
        200 ms
      </span>
    </p>
  </>
);

const SYSTEM = [
  { name: "React app", role: "Your users" },
  { name: ".NET API", role: "Your rules" },
  { name: "SQL Server", role: "Your data" },
  { name: "Azure", role: "Runs it all" },
];

const SystemScene: React.FC = () => (
  <div className="absolute inset-y-4 left-3 w-[4.75rem] min-[390px]:left-4 min-[390px]:w-[5.75rem] sm:inset-y-7 sm:left-8 sm:w-36 lg:left-3 lg:w-24 xl:left-5 xl:w-28">
    <span className="absolute inset-y-4 left-1/2 border-l-2 border-dashed border-amber-400" aria-hidden="true" />
    <ol className="relative flex h-full flex-col justify-between">
      {SYSTEM.map(({ name, role }) => (
        <li key={name} className="rounded-lg bg-white px-2 py-2 text-slate-900 sm:rounded-xl sm:px-3 sm:py-2.5">
          <span className="block whitespace-nowrap font-plex text-xs font-semibold leading-tight min-[390px]:text-sm">{name}</span>
          <span className="mt-0.5 hidden text-xs text-slate-600 sm:block">{role}</span>
        </li>
      ))}
    </ol>
  </div>
);

/** Placed in the space the portrait leaves free. */
const TOOLS = [
  { logo: dotnetLogo, name: ".NET", place: "left-[5%] top-[4%]" },
  { logo: azureLogo, name: "Azure", place: "left-[17%] top-[17%] lg:left-[15%] xl:left-[17%]" },
  { logo: cosmosLogo, name: "Cosmos DB", place: "left-[5%] top-[30%]" },
  { logo: mongoLogo, name: "MongoDB", place: "left-[17%] top-[43%] lg:left-[13%] xl:left-[17%]" },
  { logo: graphLogo, name: "Knowledge graph", place: "left-[5%] top-[56%]" },
  { logo: reactLogo, name: "React", place: "left-[16%] top-[69%] lg:left-[11%] xl:left-[16%]" },
  { logo: sqlServerLogo, name: "SQL Server", place: "left-[5%] top-[82%]" },
  { logo: typescriptLogo, name: "TypeScript", place: "right-[4%] top-[8%] max-[359px]:hidden" },
];

const ToolsScene: React.FC = () => (
  <ul className="h-full">
    {TOOLS.map(({ logo, name, place }, index) => (
      <li
        key={name}
        title={name}
        className={`absolute flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-lg sm:h-14 sm:w-14 sm:rounded-2xl lg:h-12 lg:w-12 ${place}`}
      >
        <img src={logo} alt={name} width={32} height={32} className="h-6 w-6 object-contain sm:h-8 sm:w-8" />
      </li>
    ))}
  </ul>
);

const SCENES = [
  {
    name: "API result",
    Scene: ResultScene,
    background:
      "from-blue-700 via-indigo-800 to-indigo-950 theme-green:from-green-700 theme-green:via-emerald-800 theme-green:to-emerald-950",
    caption: "See how I made it faster",
    href: "https://elanchezhiyan-p.medium.com/our-net-api-was-taking-8-seconds-to-respond-heres-how-i-brought-it-down-to-200ms-850e064a59f2",
  },
  {
    name: "System",
    Scene: SystemScene,
    background:
      "from-slate-800 via-blue-950 to-blue-800 theme-green:from-slate-800 theme-green:via-green-950 theme-green:to-green-800",
    caption: "See what I can build",
    href: "/services/",
  },
  {
    name: "Tools",
    Scene: ToolsScene,
    background:
      "from-sky-600 via-blue-700 to-blue-950 theme-green:from-emerald-600 theme-green:via-green-800 theme-green:to-green-950",
    caption: "See projects using these",
    href: "/projects/",
  },
];

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 theme-green:focus-visible:ring-green-600";

/**
 * A panel of changing scenes behind the portrait. The scene changes stop on
 * request, while someone is pointing at or tabbing through it, and from the
 * start for visitors who prefer reduced motion.
 */
export const HeroVisual: React.FC = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = window.setTimeout(() => setActive((active + 1) % SCENES.length), SCENE_MS);
    return () => window.clearTimeout(timer);
  }, [active, playing, held]);

  return (
    <figure
      className="relative pt-10 md:pt-14"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="relative h-64 sm:h-96 lg:h-[27rem]">
        <div className="absolute inset-0 overflow-hidden rounded-3xl bg-indigo-950 shadow-2xl shadow-blue-950/40 theme-green:bg-emerald-950">
          {SCENES.map(({ name, background }, index) => (
            <div
              key={name}
              className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-700 motion-reduce:transition-none ${background} ${
                index === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        {SCENES.map(({ name, Scene }, index) => (
          <div
            key={name}
            aria-hidden={index !== active}
            className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
              index === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Scene />
          </div>
        ))}
        <div className="pointer-events-none absolute bottom-0 right-2 h-[calc(100%+2.5rem)] overflow-hidden rounded-br-3xl [transform:translateY(-2.25%)] [transform-origin:bottom] max-[359px]:-right-4 sm:right-8 md:h-[calc(100%+3.5rem)]">
            <img
              src={PortraitImage}
              srcSet={`${PortraitImageSmall} 360w, ${PortraitImage} 540w`}
              sizes="(min-width: 1024px) 311px, (min-width: 640px) 270px, 189px"
              // React 18 only knows this attribute in lowercase.
              {...{ fetchpriority: "high" }}
              alt="Elanchezhiyan P"
              width={540}
              height={1000}
              decoding="async"
              className="h-[118%] w-auto max-w-none"
            />
        </div>
      </div>
      <figcaption className="mt-2 flex min-h-11 items-center justify-between gap-3 text-sm">
        <Link
          to={SCENES[active].href}
          className={`inline-flex items-center gap-1.5 rounded-sm font-medium text-blue-700 hover:underline dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300 ${FOCUS}`}
        >
          {SCENES[active].caption}
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
        <div className="flex shrink-0 items-center">
          {SCENES.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-label={`Show ${name}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={`flex h-8 w-6 items-center justify-center rounded ${FOCUS}`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  index === active
                    ? "bg-blue-700 dark:bg-blue-300 theme-green:bg-green-700 theme-green:dark:bg-green-300"
                    : "bg-slate-400 dark:bg-slate-500"
                }`}
              />
            </button>
          ))}
          <button
            type="button"
            aria-label={playing ? "Pause background changes" : "Play background changes"}
            onClick={() => setPlaying(!playing)}
            className={`flex h-8 w-8 items-center justify-center rounded text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white ${FOCUS}`}
          >
            {playing ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>
        </div>
      </figcaption>
    </figure>
  );
};
