import React, { useEffect, useState } from "react";
import { useInView } from "@/hooks/use-in-view";

interface CountUpProps {
  to: number;
  suffix?: string;
  /** Decimal places; defaults to however many `to` has. */
  decimals?: number;
  duration?: number;
  className?: string;
}

/** Number that counts up from 0 when scrolled into view. Final value is always the accessible text. */
export const CountUp: React.FC<CountUpProps> = ({
  to,
  suffix = "",
  decimals,
  duration = 1600,
  className,
}) => {
  const places = decimals ?? (String(to).split(".")[1]?.length ?? 0);
  const [ref, inView] = useInView<HTMLSpanElement>("0px");
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setValue(to * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${to}${suffix}`}>
      <span aria-hidden="true">
        {value.toFixed(places)}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
