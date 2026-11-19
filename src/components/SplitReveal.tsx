import React, { useEffect, useRef, useState } from "react";

interface SplitRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  id?: string;
  /** Delay between characters in ms. */
  stagger?: number;
}

/**
 * Letter-by-letter heading reveal when scrolled into view (AIT-style).
 * Words stay unbroken; the real text is exposed via aria-label.
 * Don't use on bg-clip-text gradient headings: per-letter transforms break the clip.
 */
export const SplitReveal: React.FC<SplitRevealProps> = ({
  children,
  as: Tag = "h2",
  className,
  id,
  stagger = 25,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let index = 0;
  const words = children.split(" ");

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`${className ?? ""} split-reveal ${
        revealed ? "split-revealed" : ""
      }`}
      id={id}
      aria-label={children}
    >
      {words.map((word, w) => (
        <React.Fragment key={w}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, c) => (
              <span
                key={c}
                className="split-char"
                style={{ transitionDelay: `${index++ * stagger}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          {w < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};

export default SplitReveal;
