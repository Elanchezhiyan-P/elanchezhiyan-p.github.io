/**
 * The site's single entry point for Motion. `motion` here is the lightweight
 * `m` component: it renders without the animation engine, which App loads
 * after first paint through <LazyMotion> (see motionFeatures). Import from this
 * file, not from "motion/react", or the whole engine returns to the main bundle.
 */
export {
  m as motion,
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
export type { Variants } from "motion/react";
