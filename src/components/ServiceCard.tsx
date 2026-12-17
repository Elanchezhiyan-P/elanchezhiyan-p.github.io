import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import type { Offer } from "@/data/offers";
import { ACCENT, CATEGORY_LABEL, OFFER_ICONS } from "@/components/serviceCardTheme";

interface ServiceCardProps {
  offer: Offer;
  index: number;
  reduce: boolean;
  onOpen: (offer: Offer) => void;
}

const MAX_TILT = 9; // degrees

/**
 * Equal-size service card with a 3D tilt that follows the mouse, a moving
 * glare, and content layers that sit at different depths. Touch devices get
 * a press effect instead of tilt, and reduced-motion users get a static card.
 */
export const ServiceCard: React.FC<ServiceCardProps> = ({
  offer,
  index,
  reduce,
  onOpen,
}) => {
  const Icon = OFFER_ICONS[offer.id];
  const accent = ACCENT[offer.category];
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), {
    stiffness: 180,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), {
    stiffness: 180,
    damping: 18,
  });
  const glareX = useTransform(px, [0, 1], [0, 100]);
  const glareY = useTransform(py, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.35), transparent 55%)`;
  const glareOpacity = useMotionValue(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
      transition={{
        duration: 0.45,
        delay: reduce ? 0 : (index % 3) * 0.07,
        ease: "easeOut",
      }}
      className="h-full [perspective:1000px]"
    >
      <motion.article
        ref={ref}
        id={offer.id}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={() => onOpen(offer)}
        whileTap={reduce ? undefined : { scale: 0.975 }}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex h-full cursor-pointer min-h-[270px] scroll-mt-24 flex-col rounded-3xl border bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-2xl sm:min-h-[300px] sm:p-6"
      >
        {/* Clipped background layer: glow, watermark icon and glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
        >
          <div
            className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${accent.glow} opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-45`}
          />
          <Icon className="absolute -bottom-4 -right-4 h-32 w-32 text-foreground opacity-[0.04]" />
          {!reduce && (
            <motion.div
              className="absolute inset-0 mix-blend-soft-light"
              style={{ backgroundImage: glare, opacity: glareOpacity }}
            />
          )}
        </div>

        {/* Content layers sit at different depths for the 3D effect */}
        <div
          className="relative mb-5 flex items-center justify-between"
          style={reduce ? undefined : { transform: "translateZ(40px)" }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.2,
            }}
            className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent.tile} text-white shadow-lg`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </motion.div>
          <span
            className="font-mono text-sm text-muted-foreground/60"
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div
          className="relative"
          style={reduce ? undefined : { transform: "translateZ(24px)" }}
        >
          <p
            className={`mb-1 text-xs font-semibold uppercase tracking-wide ${accent.text}`}
          >
            {CATEGORY_LABEL[offer.category]}
          </p>
          <h2 className="mb-2 text-lg font-bold leading-snug">{offer.name}</h2>
          <p className="line-clamp-3 text-sm text-muted-foreground">
            {offer.tagline}
          </p>
        </div>

        <div
          className="relative mt-auto flex items-center justify-between gap-3 pt-5"
          style={reduce ? undefined : { transform: "translateZ(30px)" }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {offer.duration.replace(", fixed scope", "")}
          </span>
          {/* Clicking anywhere on the card opens the details; this button is for keyboard and screen-reader users. */}
          <button
            type="button"
            aria-label={`View details: ${offer.name}`}
            className={`inline-flex items-center gap-1 rounded text-sm font-semibold ${accent.text} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
          >
            Details
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    </motion.div>
  );
};
