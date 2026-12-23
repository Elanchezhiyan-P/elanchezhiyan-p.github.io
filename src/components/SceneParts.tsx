import React from "react";
import { MAIN, PAPER, SOFT, TICK } from "@/lib/sceneInks";

interface BarProps {
  x: number;
  y: number;
  width: number;
  height?: number;
  className?: string;
}

export const Bar: React.FC<BarProps> = ({ x, y, width, height = 5, className = SOFT }) => (
  <rect x={x} y={y} width={width} height={height} rx={Math.min(height / 2, 4)} className={className} />
);

export const Box: React.FC<BarProps> = ({ x, y, width, height = 36, className = PAPER }) => (
  <rect x={x} y={y} width={width} height={height} rx={7} className={className} />
);

export const Done: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={11} className={MAIN} />
    <path d="M-5 0 L-1.5 4 L5 -4" className={TICK} />
  </g>
);
