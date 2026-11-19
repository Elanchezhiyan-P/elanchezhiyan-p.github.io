import React, { useEffect, useRef } from "react";

/**
 * Trailing circular cursor (AIT-style). Appears over any element with a
 * `data-cursor="Label"` attribute, eases toward the pointer, and hides over
 * links/buttons inside it. Mounted once in Layout. Mouse-only: it renders
 * nothing useful on touch devices and for reduced-motion users.
 */
export const DragCursor: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;
    let active = false;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${active ? 1 : 0})`;
      const settled =
        Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1;
      frame = active || !settled ? requestAnimationFrame(loop) : 0;
    };

    const setActive = (next: boolean) => {
      if (next === active) return;
      active = next;
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      const zone = (e.target as Element | null)?.closest?.("[data-cursor]");
      const overControl = (e.target as Element | null)?.closest?.(
        "a, button, input, textarea, select"
      );
      if (zone && !overControl) {
        if (labelRef.current)
          labelRef.current.textContent = zone.getAttribute("data-cursor") || "";
        if (!active) {
          // start from the pointer so it doesn't fly in from the corner
          pos.x = target.x;
          pos.y = target.y;
        }
        setActive(true);
      } else {
        setActive(false);
      }
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onLeave = () => setActive(false);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/80 theme-green:bg-green-600/80 text-white shadow-xl backdrop-blur-sm transition-[scale] duration-200"
      style={{ transform: "translate3d(-100px,-100px,0) scale(0)" }}
    >
      <span
        ref={labelRef}
        className="text-xs font-semibold uppercase tracking-widest"
      />
    </div>
  );
};

export default DragCursor;
