import React from "react";
import type { OfferId } from "@/data/offers";

// Shared inks, so the drawings read as one set in every theme.
const PAPER = "fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500";
const INK = "fill-none stroke-slate-400 dark:stroke-slate-500";
const SOFT = "fill-slate-300 dark:fill-slate-600";
const MAIN = "fill-blue-700 dark:fill-blue-400 theme-green:fill-green-700 theme-green:dark:fill-green-400";
const MAIN_LINE = "fill-none stroke-blue-700 dark:stroke-blue-400 theme-green:stroke-green-700 theme-green:dark:stroke-green-400";
const SPOT = "fill-amber-400";
const TICK = "fill-none stroke-white dark:stroke-slate-950";

interface BarProps {
  x: number;
  y: number;
  width: number;
  height?: number;
  className?: string;
}

const Bar: React.FC<BarProps> = ({ x, y, width, height = 5, className = SOFT }) => (
  <rect x={x} y={y} width={width} height={height} rx={Math.min(height / 2, 4)} className={className} />
);

const Box: React.FC<BarProps> = ({ x, y, width, height = 36, className = PAPER }) => (
  <rect x={x} y={y} width={width} height={height} rx={7} className={className} />
);

const Done: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={11} className={MAIN} />
    <path d="M-5 0 L-1.5 4 L5 -4" className={TICK} />
  </g>
);

const SCENES: Record<OfferId, React.ReactNode> = {
  // A filled-in form becomes rows of data.
  "ai-documents": (
    <>
      <g transform="rotate(-6 82 64)">
        <Box x={50} y={22} width={64} height={84} />
        <Bar x={60} y={34} width={30} className={SPOT} />
        <path d="M60 54 q5 -7 10 0 t10 0 t10 0 t10 0 M60 70 q5 -7 10 0 t10 0 t10 0 M60 86 q5 -7 10 0 t10 0 t10 0 t10 0" className={INK} />
      </g>
      <path d="M132 64 H164 M156 56 L165 64 L156 72" className={MAIN_LINE} />
      <Box x={182} y={28} width={92} height={72} />
      <path d="M182 46 H274 M182 64 H274 M182 82 H274 M212 28 V100" className={INK} />
      <Bar x={190} y={35} width={14} className={MAIN} />
      <Bar x={220} y={35} width={44} className={MAIN} />
      {[53, 71, 89].map((y, i) => (
        <React.Fragment key={y}>
          <Bar x={190} y={y} width={14} />
          <Bar x={220} y={y} width={[40, 28, 36][i]} />
        </React.Fragment>
      ))}
    </>
  ),
  // Response times fall.
  "performance-audit": (
    <>
      {[78, 70, 58, 40, 24, 16, 13].map((height, i) => (
        <Bar key={height} x={62 + i * 29} y={102 - height} width={19} height={height} className={i < 3 ? SPOT : MAIN} />
      ))}
      <path d="M50 102 H270" className={INK} />
      <path d="M154 30 C186 34 210 48 236 72 M236 58 V72 H222" className={MAIN_LINE} />
    </>
  ),
  // Two hospital systems joined by one pulse.
  "healthcare-integration": (
    <>
      <Box x={42} y={34} width={68} height={60} />
      <path d="M76 50 V78 M62 64 H90" strokeWidth={8} className="fill-none stroke-amber-400" />
      <Box x={210} y={34} width={68} height={60} />
      <Bar x={222} y={46} width={30} className={MAIN} />
      <Bar x={222} y={61} width={44} />
      <Bar x={222} y={76} width={36} />
      <path d="M110 64 H138 L147 44 L161 86 L172 56 L178 64 H210" strokeWidth={3} className={MAIN_LINE} />
    </>
  ),
  // One risky line of code under the glass.
  "code-review": (
    <>
      <Box x={70} y={18} width={160} height={88} />
      <path d="M70 36 H230" className={INK} />
      {[80, 90, 100].map((x) => (
        <circle key={x} cx={x} cy={27} r={2.5} className={SOFT} />
      ))}
      <Bar x={84} y={47} width={52} className={MAIN} />
      <Bar x={96} y={61} width={78} />
      <Bar x={96} y={75} width={104} className={SPOT} />
      <Bar x={84} y={89} width={36} />
      <circle cx={202} cy={76} r={23} strokeWidth={4} className={MAIN_LINE} />
      <path d="M219 93 L237 109" strokeWidth={7} className={MAIN_LINE} />
    </>
  ),
  // Separate tools meet at one connection.
  "api-integration": (
    <>
      <path d="M84 36 C124 36 124 62 160 62 M84 88 C124 88 124 62 160 62 M160 62 C196 62 196 36 236 36 M160 62 C196 62 196 88 236 88" className={MAIN_LINE} />
      <Box x={50} y={19} width={40} height={34} />
      <Box x={50} y={71} width={40} height={34} />
      <Box x={230} y={19} width={40} height={34} />
      <Box x={230} y={71} width={40} height={34} />
      <Bar x={60} y={33} width={20} />
      <circle cx={70} cy={88} r={7} className={SOFT} />
      <path d="M242 42 V32 M250 42 V28 M258 42 V35" strokeWidth={4} className={INK} />
      <Bar x={240} y={80} width={20} />
      <Bar x={240} y={91} width={13} />
      <circle cx={160} cy={62} r={21} className={SPOT} />
      <path d="M152 56 H168 M163 51 L168 56 L163 61 M168 68 H152 M157 63 L152 68 L157 73" className="fill-none stroke-slate-950" />
    </>
  ),
  // The old screen steps back, the new one takes over.
  "legacy-modernisation": (
    <>
      <rect x={56} y={18} width={110} height={74} rx={2} strokeDasharray="5 5" className={INK} />
      <path d="M56 34 H166" strokeDasharray="5 5" className={INK} />
      <Bar x={68} y={46} width={34} height={7} />
      <Bar x={68} y={62} width={26} height={7} />
      <Box x={124} y={36} width={136} height={72} />
      <path d="M124 54 V43 a7 7 0 0 1 7 -7 H253 a7 7 0 0 1 7 7 V54 Z" className={MAIN} />
      <Bar x={136} y={64} width={34} height={32} className={SPOT} />
      <Bar x={182} y={66} width={62} />
      <Bar x={182} y={78} width={48} />
      <Bar x={182} y={90} width={56} />
    </>
  ),
  // One key opens every app.
  "single-sign-on": (
    <>
      <path d="M112 62 H160 M160 62 C186 62 186 28 214 28 M160 62 H214 M160 62 C186 62 186 96 214 96" className={MAIN_LINE} />
      <circle cx={88} cy={62} r={29} className={SPOT} />
      <circle cx={80} cy={62} r={7} strokeWidth={4} className="fill-none stroke-slate-950" />
      <path d="M87 62 H105 M100 62 V69" strokeWidth={4} className="fill-none stroke-slate-950" />
      {[14, 48, 82].map((y) => (
        <React.Fragment key={y}>
          <Box x={212} y={y} width={58} height={28} />
          <Bar x={222} y={y + 11} width={20} />
          <path d={`M250 ${y + 14} l4 4 l8 -9`} className={MAIN_LINE} />
        </React.Fragment>
      ))}
    </>
  ),
  // Servers behind a closed boundary; outside traffic stops there.
  "azure-security": (
    <>
      <rect x={128} y={14} width={140} height={94} rx={14} strokeDasharray="7 6" className={MAIN_LINE} />
      {[30, 65].map((y) => (
        <React.Fragment key={y}>
          <Box x={164} y={y} width={84} height={28} />
          <circle cx={178} cy={y + 14} r={4} className={MAIN} />
          <Bar x={190} y={y + 11} width={44} />
        </React.Fragment>
      ))}
      <path d="M50 40 H96 M50 62 H88 M50 84 H96" className={INK} />
      <path d="M119 54 V47 a9 9 0 0 1 18 0 V54" strokeWidth={4} className={MAIN_LINE} />
      <rect x={111} y={53} width={34} height={27} rx={6} className={SPOT} />
      <path d="M128 63 V70" strokeWidth={4} className="fill-none stroke-slate-950" />
    </>
  ),
  // Each check passes on the way to the cloud.
  "azure-cloud": (
    <>
      <path d="M58 66 H200" className={MAIN_LINE} />
      <Done x={62} y={66} />
      <Done x={108} y={66} />
      <Done x={154} y={66} />
      <path d="M204 88 a19 19 0 0 1 -1 -38 a28 28 0 0 1 53 -5 a22 22 0 0 1 3 43 Z" className={PAPER} />
      <circle cx={231} cy={66} r={15} className={SPOT} />
      <path d="M231 74 V58 M224 65 L231 58 L238 65" className="fill-none stroke-slate-950" />
    </>
  ),
  // The same app on both phones.
  "react-native": (
    <>
      {[104, 170].map((x, i) => (
        <React.Fragment key={x}>
          <rect x={x} y={10} width={50} height={98} rx={10} className={PAPER} />
          <Bar x={x + 18} y={16} width={14} height={3} />
          <Bar x={x + 8} y={27} width={34} height={24} className={i === 0 ? MAIN : SPOT} />
          <Bar x={x + 8} y={59} width={34} />
          <Bar x={x + 8} y={70} width={24} />
          <Bar x={x + 8} y={86} width={34} height={12} className={i === 0 ? SPOT : MAIN} />
        </React.Fragment>
      ))}
      <path d="M58 48 A34 34 0 0 1 90 28 M262 72 A34 34 0 0 1 230 92" className={INK} />
    </>
  ),
  // A page that has finished loading.
  "react-web": (
    <>
      <Box x={62} y={14} width={196} height={94} />
      <path d="M62 34 H258" className={INK} />
      {[73, 83, 93].map((x) => (
        <circle key={x} cx={x} cy={24} r={2.5} className={SOFT} />
      ))}
      <Bar x={62} y={34} width={196} height={4} className={MAIN} />
      <Bar x={74} y={50} width={58} height={46} className={SPOT} />
      <Bar x={146} y={52} width={92} height={8} className={MAIN} />
      <Bar x={146} y={69} width={98} />
      <Bar x={146} y={80} width={76} />
      <Bar x={146} y={91} width={88} />
    </>
  ),
};

/** A small drawing of the problem a service solves. */
export const ServiceScene: React.FC<{ id: OfferId }> = ({ id }) => (
  <svg
    viewBox="0 0 320 124"
    className="h-full w-full"
    fill="none"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {SCENES[id]}
  </svg>
);
