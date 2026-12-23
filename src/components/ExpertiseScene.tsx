import React from "react";
import { Bar, Box, Done } from "@/components/SceneParts";
import { INK, INK_ON_SPOT, MAIN, MAIN_LINE, PAPER, SOFT, SPOT, TICK } from "@/lib/sceneInks";

const Cylinder: React.FC<{ x: number; y: number; width: number; height: number }> = ({ x, y, width, height }) => {
  const r = width / 2;
  return (
    <>
      <path d={`M${x} ${y} V${y + height} a${r} 9 0 0 0 ${width} 0 V${y}`} className={PAPER} />
      <path d={`M${x} ${y + height / 2} a${r} 9 0 0 0 ${width} 0`} className={INK} />
      <ellipse cx={x + r} cy={y} rx={r} ry={9} className={MAIN} />
    </>
  );
};

const SCENES: Record<string, React.ReactNode> = {
  // One cloud running containers, a database and file storage.
  "cloud-azure": (
    <>
      <path d="M160 92 V126 M160 108 H68 V126 M160 108 H252 V126" className={MAIN_LINE} />
      <path d="M112 92 a27 27 0 0 1 -2 -54 a40 40 0 0 1 76 -8 a31 31 0 0 1 22 62 Z" className={PAPER} />
      <circle cx={160} cy={60} r={19} className={SPOT} />
      <path d="M160 70 V50 M151 59 L160 50 L169 59" className={INK_ON_SPOT} />
      {[0, 1, 2].map((i) => (
        <Bar key={i} x={36 + i * 23} y={162 - i * 15} width={17} height={18 + i * 15} className={i === 2 ? MAIN : SOFT} />
      ))}
      <Cylinder x={132} y={138} width={56} height={36} />
      {[128, 147, 166].map((y, i) => (
        <React.Fragment key={y}>
          <rect x={220} y={y} width={64} height={15} rx={4} className={PAPER} />
          <Bar x={228} y={y + 5} width={[34, 24, 40][i]} />
        </React.Fragment>
      ))}
    </>
  ),
  // One codebase behind a desktop app, a phone and a device.
  "dotnet-backend": (
    <>
      <Box x={30} y={24} width={196} height={128} />
      <path d="M30 46 H226" className={INK} />
      {[43, 54, 65].map((x) => (
        <circle key={x} cx={x} cy={35} r={3} className={SOFT} />
      ))}
      <path d="M62 62 q-8 0 -8 8 v10 q0 7 -7 7 q7 0 7 7 v10 q0 8 8 8" strokeWidth={3} className={MAIN_LINE} />
      <Bar x={76} y={64} width={58} height={6} className={MAIN} />
      <Bar x={88} y={79} width={88} height={6} />
      <Bar x={88} y={94} width={54} height={6} className={SPOT} />
      <Bar x={76} y={109} width={40} height={6} />
      <rect x={202} y={66} width={56} height={108} rx={10} className={PAPER} />
      <Bar x={222} y={73} width={16} height={3} />
      <Bar x={211} y={85} width={38} height={30} className={MAIN} />
      <Bar x={211} y={124} width={38} />
      <Bar x={211} y={136} width={26} />
      <Bar x={211} y={152} width={38} height={12} className={SPOT} />
      <path d="M94 146 V136 M110 146 V136 M126 146 V136 M94 188 V178 M110 188 V178 M126 188 V178 M80 156 H88 M80 168 H88 M132 156 H140 M132 168 H140" className={MAIN_LINE} />
      <rect x={87} y={143} width={46} height={38} rx={6} className={PAPER} />
      <rect x={101} y={154} width={18} height={16} rx={3} className={MAIN} />
    </>
  ),
  // Separate systems exchange data through one connection.
  "api-integration": (
    <>
      <path d="M84 48 C126 48 122 100 160 100 M84 152 C126 152 122 100 160 100 M236 48 C194 48 198 100 160 100 M236 152 C194 152 198 100 160 100" className={MAIN_LINE} />
      <Box x={32} y={20} width={62} height={56} />
      <Bar x={42} y={32} width={26} className={MAIN} />
      <Bar x={42} y={45} width={42} />
      <Bar x={42} y={58} width={34} />
      <Box x={226} y={20} width={62} height={56} />
      <path d="M257 34 V62 M243 48 H271" strokeWidth={8} className="fill-none stroke-amber-400" />
      <Box x={32} y={124} width={62} height={56} />
      <path d="M44 146 L63 137 L82 146 L63 155 Z" className={MAIN} />
      <path d="M52 152 V162 q11 7 22 0 V152" className={MAIN_LINE} />
      <Box x={226} y={124} width={62} height={56} />
      <Bar x={238} y={136} width={38} />
      <Bar x={238} y={148} width={26} />
      <Bar x={250} y={162} width={26} height={8} className={MAIN} />
      <circle cx={160} cy={100} r={32} className={SPOT} />
      <path d="M147 91 H173 M165 83 L173 91 L165 99 M173 110 H147 M155 102 L147 110 L155 118" className={INK_ON_SPOT} />
    </>
  ),
  // Stored records become a report and a graph.
  "data-persistence": (
    <>
      <path d="M104 78 C130 78 130 52 158 52 M104 122 C130 122 130 148 158 148" className={MAIN_LINE} />
      <Cylinder x={32} y={62} width={76} height={40} />
      <path d="M32 102 V138 a38 9 0 0 0 76 0 V102" className={PAPER} />
      <path d="M32 102 a38 9 0 0 0 76 0" className={INK} />
      <Box x={158} y={14} width={130} height={78} />
      {[16, 28, 22, 42, 52].map((height, i) => (
        <Bar key={height} x={172 + i * 22} y={82 - height} width={14} height={height} className={i === 4 ? SPOT : MAIN} />
      ))}
      <Box x={158} y={108} width={130} height={78} />
      <path d="M223 147 L182 128 M223 147 L264 126 M223 147 L190 168 M223 147 L258 168" className={INK} />
      {[[182, 128], [264, 126], [190, 168], [258, 168]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={7} className={MAIN} />
      ))}
      <circle cx={223} cy={147} r={12} className={SPOT} />
    </>
  ),
  // Checks pass, traffic moves to the new version, and it is watched.
  "devops-reliability": (
    <>
      <path d="M40 42 H132 C164 42 158 74 194 74" className={MAIN_LINE} />
      <path d="M132 42 C160 42 160 26 194 26" strokeDasharray="5 6" className={INK} />
      <Done x={44} y={42} />
      <Done x={86} y={42} />
      <Done x={128} y={42} />
      <Box x={194} y={12} width={94} height={30} />
      <circle cx={210} cy={27} r={4} className={SOFT} />
      <Bar x={224} y={24} width={46} />
      <rect x={194} y={58} width={94} height={32} rx={7} className={MAIN} />
      <circle cx={210} cy={74} r={4} className={SPOT} />
      <Bar x={224} y={71} width={46} className="fill-white dark:fill-slate-950" />
      <Box x={32} y={108} width={256} height={78} />
      <path d="M46 172 H274" className={INK} />
      <path d="M46 152 H86 L98 128 L114 166 L126 146 H172 L182 134 L194 152 H274" strokeWidth={3} className={MAIN_LINE} />
      <circle cx={98} cy={128} r={6} className={SPOT} />
    </>
  ),
  // Shared layers underneath, separate customers on top.
  "architecture-practices": (
    <>
      <path d="M54 82 V148 M266 82 V148" strokeDasharray="4 6" className={INK} />
      <path d="M160 108 L266 148 L160 188 L54 148 Z" className={PAPER} />
      <path d="M160 75 L266 115 L160 155 L54 115 Z" className={MAIN} />
      <path d="M160 42 L266 82 L160 122 L54 82 Z" className={PAPER} />
      {[[160, 66], [112, 84], [208, 84]].map(([cx, cy], i) => (
        <g key={cx} transform={`translate(${cx} ${cy})`}>
          <path d="M0 -44 L25 -34 V-9 L0 1 L-25 -9 V-34 Z" className={i === 0 ? SPOT : PAPER} />
          <path d="M-25 -34 L0 -24 L25 -34 M0 -24 V1" className={i === 0 ? INK_ON_SPOT : INK} />
        </g>
      ))}
    </>
  ),
  // A question answered from documents, then checked by a person.
  "ai-llm": (
    <>
      <g transform="rotate(-7 78 104)">
        <Box x={40} y={48} width={72} height={98} />
      </g>
      <Box x={48} y={54} width={72} height={98} />
      <Bar x={60} y={68} width={34} className={MAIN} />
      <Bar x={60} y={82} width={48} />
      <Bar x={56} y={92} width={56} height={13} className={SPOT} />
      <Bar x={60} y={113} width={42} />
      <Bar x={60} y={126} width={48} />
      <path d="M120 98 H140" className={MAIN_LINE} />
      <path d="M200 24 H276 a10 10 0 0 1 10 10 V52 a10 10 0 0 1 -10 10 H272 V74 L258 62 H200 a10 10 0 0 1 -10 -10 V34 a10 10 0 0 1 10 -10 Z" className={PAPER} />
      <Bar x={204} y={40} width={62} />
      <path d="M154 84 H264 a10 10 0 0 1 10 10 V140 a10 10 0 0 1 -10 10 H172 L156 164 V150 H154 a10 10 0 0 1 -10 -10 V94 a10 10 0 0 1 10 -10 Z" className={MAIN} />
      <Bar x={160} y={100} width={92} className="fill-white dark:fill-slate-950" />
      <Bar x={160} y={114} width={70} className="fill-white dark:fill-slate-950" />
      <Bar x={160} y={129} width={34} height={9} className={SPOT} />
      <circle cx={268} cy={156} r={21} className={PAPER} />
      <path d="M258 156 L265 164 L279 148" strokeWidth={4} className={MAIN_LINE} />
    </>
  ),
  // One verified sign-in, protected by a shield.
  "identity-security": (
    <>
      <Box x={34} y={42} width={118} height={116} />
      <circle cx={93} cy={74} r={13} className={MAIN} />
      <path d="M70 108 a23 17 0 0 1 46 0 Z" className={MAIN} />
      <rect x={50} y={122} width={86} height={20} rx={5} className={INK} />
      {[64, 78, 92, 106].map((cx) => (
        <circle key={cx} cx={cx} cy={132} r={3.5} className={SOFT} />
      ))}
      <path d="M152 100 H180" strokeDasharray="5 6" className={MAIN_LINE} />
      <path d="M232 22 L288 42 V96 C288 136 262 164 232 180 C202 164 176 136 176 96 V42 Z" className={PAPER} />
      <path d="M232 38 L274 53 V96 C274 126 254 148 232 161 C210 148 190 126 190 96 V53 Z" className={MAIN} />
      <path d="M219 92 V80 a13 13 0 0 1 26 0 V92" strokeWidth={5} className={TICK} />
      <rect x={209} y={91} width={46} height={36} rx={7} className={SPOT} />
      <path d="M232 104 V114" strokeWidth={5} className={INK_ON_SPOT} />
    </>
  ),
  // A marked answer sheet becomes a report.
  scantron: (
    <>
      <g transform="rotate(-4 88 100)">
        <Box x={36} y={18} width={104} height={164} />
        <path d="M36 44 V25 a7 7 0 0 1 7 -7 H133 a7 7 0 0 1 7 7 V44 Z" className={MAIN} />
        <Bar x={48} y={29} width={44} className="fill-white dark:fill-slate-950" />
        {[62, 82, 102, 122, 142, 162].map((y, row) => (
          <React.Fragment key={y}>
            <Bar x={48} y={y - 2} width={10} height={4} />
            {[72, 88, 104, 120].map((x, col) => (
              <circle key={x} cx={x} cy={y} r={5.5} className={col === [1, 3, 0, 2, 1, 3][row] ? MAIN : INK} />
            ))}
          </React.Fragment>
        ))}
      </g>
      <path d="M152 100 H178 M170 92 L178 100 L170 108" strokeWidth={3} className={MAIN_LINE} />
      <Box x={190} y={34} width={98} height={132} />
      <Bar x={202} y={47} width={46} className={MAIN} />
      {[26, 42, 34, 60].map((height, i) => (
        <Bar key={height} x={204 + i * 19} y={126 - height} width={13} height={height} className={i === 3 ? SPOT : MAIN} />
      ))}
      <Bar x={202} y={138} width={74} />
      <Bar x={202} y={150} width={50} />
    </>
  ),
  // A coded hospital file becomes a readable page.
  "clinical-pdf": (
    <>
      <Box x={36} y={30} width={98} height={140} />
      <path d="M60 52 L50 60 L60 68 M110 52 L120 60 L110 68 M90 50 L80 70" strokeWidth={3} className={MAIN_LINE} />
      {[84, 98, 112, 126, 140, 154].map((y, i) => (
        <Bar key={y} x={[50, 58, 66, 66, 58, 50][i]} y={y} width={[44, 58, 40, 52, 34, 48][i]} />
      ))}
      <path d="M146 100 H176 M168 92 L176 100 L168 108" strokeWidth={3} className={MAIN_LINE} />
      <Box x={188} y={18} width={100} height={164} />
      <path d="M188 46 V25 a7 7 0 0 1 7 -7 H281 a7 7 0 0 1 7 7 V46 Z" className={MAIN} />
      <path d="M204 26 V38 M198 32 H210" strokeWidth={4} className={TICK} />
      <Bar x={220} y={30} width={50} className="fill-white dark:fill-slate-950" />
      {[60, 94, 128].map((y, i) => (
        <React.Fragment key={y}>
          <Bar x={200} y={y} width={34} className={MAIN} />
          <Bar x={200} y={y + 11} width={[74, 62, 70][i]} />
          <Bar x={200} y={y + 21} width={[56, 72, 46][i]} />
        </React.Fragment>
      ))}
      <rect x={236} y={156} width={52} height={26} rx={7} className={SPOT} />
      <path d="M252 169 L259 176 L272 162" strokeWidth={4} className={INK_ON_SPOT} />
    </>
  ),
  // Response time falls with each fix.
  "api-speed": (
    <>
      <path d="M34 176 H288" className={INK} />
      {[132, 62, 40, 24, 14].map((height, i) => (
        <Bar key={height} x={42 + i * 34} y={174 - height} width={24} height={height} className={i === 4 ? SPOT : i === 0 ? SOFT : MAIN} />
      ))}
      <path d="M84 48 C112 84 140 116 192 142 M180 142 H192 L188 130" strokeWidth={3} className={MAIN_LINE} />
      <rect x={233} y={24} width={18} height={12} rx={3} className={MAIN} />
      <circle cx={242} cy={78} r={42} className={PAPER} />
      <path d="M242 78 L242 44 A34 34 0 0 1 271 61 Z" className={SPOT} />
      <path d="M242 78 L262 66" strokeWidth={4} className={MAIN_LINE} />
      <circle cx={242} cy={78} r={5} className={MAIN} />
      <path d="M242 42 V47 M278 78 H273 M242 114 V109 M206 78 H211" className={INK} />
    </>
  ),
  // Marks on a sheet are read, and an unclear one is flagged.
  "answer-sheet": (
    <>
      <Box x={36} y={16} width={118} height={168} />
      <Bar x={48} y={30} width={56} className={MAIN} />
      <Bar x={48} y={41} width={36} />
      <rect x={43} y={118} width={104} height={22} rx={6} className={SPOT} />
      {[65, 86, 107, 129, 151, 171].map((y, row) => (
        <React.Fragment key={y}>
          <Bar x={49} y={y - 2} width={10} height={4} />
          {[74, 94, 114, 134].map((x, col) => (
            <circle key={x} cx={x} cy={y} r={6.5} className={(row === 3 ? [1, 3] : [[2], [0], [3], [], [1], [2]][row]).includes(col) ? MAIN : PAPER} />
          ))}
        </React.Fragment>
      ))}
      <path d="M154 86 H190 M182 78 L190 86 L182 94 M154 129 H190 M182 121 L190 129 L182 137" strokeWidth={3} className={MAIN_LINE} />
      <Box x={200} y={64} width={88} height={42} />
      <Done x={220} y={85} />
      <Bar x={238} y={82} width={36} />
      <rect x={200} y={114} width={88} height={42} rx={7} className={SPOT} />
      <path d="M220 124 V137 M220 145 V146" strokeWidth={5} className={INK_ON_SPOT} />
      <Bar x={238} y={132} width={36} className="fill-slate-900" />
    </>
  ),
  // One image picked out of a set of scanned paper ballots.
  cadem: (
    <>
      <g transform="rotate(-8 84 104)">
        <Box x={36} y={34} width={92} height={134} />
      </g>
      <Box x={44} y={32} width={92} height={140} />
      <Bar x={56} y={46} width={50} className={MAIN} />
      {[68, 90, 112, 134].map((y) => (
        <React.Fragment key={y}>
          <rect x={56} y={y} width={16} height={10} rx={5} className={INK} />
          <Bar x={80} y={y + 3} width={42} />
        </React.Fragment>
      ))}
      <Bar x={56} y={156} width={34} />
      <path d="M148 100 H174 M166 92 L174 100 L166 108" strokeWidth={3} className={MAIN_LINE} />
      {[[188, 30], [240, 30], [188, 104], [240, 104]].map(([x, y], i) => (
        <React.Fragment key={`${x}-${y}`}>
          <rect x={x} y={y} width={42} height={62} rx={5} className={i === 1 ? SPOT : PAPER} />
          <Bar x={x + 8} y={y + 10} width={20} className={i === 1 ? "fill-slate-900" : MAIN} />
          <Bar x={x + 8} y={y + 24} width={26} className={i === 1 ? "fill-slate-900" : undefined} />
          <Bar x={x + 8} y={y + 36} width={26} className={i === 1 ? "fill-slate-900" : undefined} />
        </React.Fragment>
      ))}
      <circle cx={262} cy={64} r={28} strokeWidth={5} className={MAIN_LINE} />
      <path d="M282 85 L299 104" strokeWidth={9} className={MAIN_LINE} />
    </>
  ),
  // Hospital, watch and phone data meet in one patient record.
  healthcare: (
    <>
      <path d="M92 46 C120 46 116 84 142 84 M84 146 C116 146 116 116 142 116" className={MAIN_LINE} />
      <path d="M36 74 V34 a6 6 0 0 1 6 -6 H86 a6 6 0 0 1 6 6 V74 Z" className={PAPER} />
      <path d="M64 36 V56 M54 46 H74" strokeWidth={6} className="fill-none stroke-amber-400" />
      <path d="M58 74 V64 H70 V74" className={INK} />
      <path d="M50 126 L53 110 H75 L78 126 M50 166 L53 182 H75 L78 166" className={PAPER} />
      <rect x={42} y={124} width={44} height={44} rx={11} className={PAPER} />
      <path d="M48 147 H56 L61 138 L67 156 L71 147 H80" className={MAIN_LINE} />
      <Box x={142} y={20} width={146} height={162} />
      <rect x={190} y={12} width={50} height={17} rx={6} className={MAIN} />
      <circle cx={172} cy={58} r={14} className={SPOT} />
      <Bar x={196} y={48} width={66} height={7} className={MAIN} />
      <Bar x={196} y={63} width={44} />
      <path d="M156 106 H184 L193 88 L207 126 L217 98 L223 106 H274" strokeWidth={3} className={MAIN_LINE} />
      {[142, 160].map((y, i) => (
        <React.Fragment key={y}>
          <circle cx={162} cy={y + 2} r={5} className={MAIN} />
          <Bar x={176} y={y} width={[86, 62][i]} />
        </React.Fragment>
      ))}
    </>
  ),
};

/** A drawing of what an area of expertise is used for. */
export const ExpertiseScene: React.FC<{ id: string }> = ({ id }) => (
  <svg
    viewBox="0 0 320 200"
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
