import React, { useEffect, useRef } from "react";

interface FanGridProps {
  children: React.ReactNode;
  className?: string;
}

// Tuning (inspired by the AIT sample): cards further from the viewport centre
// drop slightly and tilt away, so a row reads like a fanned hand of cards.
const DROP_PER_PX = 0.05;
const MAX_DROP = 28;
const ROTATE_PER_PX = 0.005;
const MAX_ROTATE = 3;

/**
 * Grid whose children fan out based on their horizontal distance from the
 * viewport centre. Transform is applied to a wrapper, so the card's own hover
 * styles keep working. Disabled below the lg breakpoint and for reduced motion.
 */
export const FanGrid: React.FC<FanGridProps> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;

    const reset = () => {
      root.querySelectorAll<HTMLElement>("[data-fan]").forEach((el) => {
        el.style.transform = "";
      });
    };

    const update = () => {
      frame = 0;
      if (!visible) return;
      if (!desktop.matches || reduced.matches) {
        reset();
        return;
      }
      const centre = window.innerWidth / 2;
      root.querySelectorAll<HTMLElement>("[data-fan]").forEach((el) => {
        // offsetLeft/Width are unaffected by transforms, so no feedback loop.
        const rect = root.getBoundingClientRect();
        const cardCentre = rect.left + el.offsetLeft + el.offsetWidth / 2;
        const offset = centre - cardCentre;
        const drop = Math.min(Math.abs(offset) * DROP_PER_PX, MAX_DROP);
        const rotate = Math.max(
          -MAX_ROTATE,
          Math.min(MAX_ROTATE, -offset * ROTATE_PER_PX)
        );
        el.style.transformOrigin = offset < 0 ? "left top" : "right top";
        el.style.transform = `translate3d(0, ${drop}px, 0) rotate(${rotate}deg)`;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(root);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktop.addEventListener("change", schedule);
    reduced.addEventListener("change", schedule);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", schedule);
      reduced.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child) => (
        <div data-fan className="will-change-transform">
          {child}
        </div>
      ))}
    </div>
  );
};

export default FanGrid;
