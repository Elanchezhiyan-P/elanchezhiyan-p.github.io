import type { Variants } from "@/lib/motion";

/* Motion primitives shared by the home page and its pre-rendered hero.
 * Every variant animates transform and opacity only, so reveals stay on the
 * compositor and never trigger layout. */

export const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const;

const EASE_OUT = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

/** Travel springs, opacity rides the 0.4s cubic-bezier. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { ...SPRING, opacity: EASE_OUT },
  },
};

/** Hero-only: a longer rise from further below, so the opening beat reads
 *  as content arriving from off-screen rather than a small fade-in. */
export const heroRise: Variants = {
  hidden: { opacity: 0, y: 56 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 180, damping: 22, opacity: EASE_OUT },
  },
};

export const stagger = (staggerChildren: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren: 0.05 } },
});

/**
 * Micro-interaction shared by every clickable surface. Any element carrying
 * this must not also carry a Tailwind `hover:scale-*` / `hover:-translate-*`
 * or `.card-lift` class — motion writes `transform` inline and the two fight.
 */
export const pressable = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: SPRING,
};
