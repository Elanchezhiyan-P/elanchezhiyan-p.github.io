import React from "react";
import { useInView } from "@/hooks/use-in-view";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Image/section wipe (AIT "th-anim"): the box is revealed left-to-right while
 * its content eases down from a slight zoom. Styles live in index.css.
 */
export const RevealWipe: React.FC<RevealProps> = ({ children, className }) => {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -5% 0px");
  return (
    <div
      ref={ref}
      className={`reveal-wipe ${inView ? "is-in" : ""} ${className ?? ""}`}
    >
      <div className="reveal-wipe-inner">{children}</div>
    </div>
  );
};

/** Slides in from the right on large screens (from below on small ones) when scrolled into view. */
export const SlideIn: React.FC<RevealProps> = ({ children, className }) => {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -10% 0px");
  return (
    <div
      ref={ref}
      className={`slide-in ${inView ? "is-in" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
};

/** Fade + rise on scroll into view; safe around gradient (bg-clip-text) headings. */
export const FadeUp: React.FC<
  RevealProps & { delay?: number; as?: "div" | "li" }
> = ({ children, className, delay, as: Tag = "div" }) => {
  const [ref, inView] = useInView<HTMLElement>("0px 0px -10% 0px");
  return (
    <Tag
      ref={ref as React.RefObject<never>}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`fade-up ${inView ? "is-in" : ""} ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
};
