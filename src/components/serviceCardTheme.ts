import {
  ClipboardCheck,
  Cloud,
  Code2,
  Gauge,
  HeartPulse,
  Plug,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { OfferCategory, OfferId } from "@/data/offers";

export const OFFER_ICONS: Record<OfferId, LucideIcon> = {
  "performance-audit": Gauge,
  "azure-security": ShieldCheck,
  "azure-cloud": Cloud,
  "healthcare-integration": HeartPulse,
  "code-review": ClipboardCheck,
  "api-integration": Plug,
  "react-web": Code2,
  "react-native": Smartphone,
};

export const CATEGORY_LABEL: Record<OfferCategory, string> = {
  azure: "Azure & Cloud",
  backend: "Backend & Quality",
  frontend: "Frontend & Mobile",
};

/** Gradient accent per area; the green theme overrides them all. */
export const ACCENT: Record<
  OfferCategory,
  { tile: string; glow: string; text: string }
> = {
  azure: {
    tile: "from-sky-500 to-blue-600 theme-green:from-emerald-500 theme-green:to-green-600",
    glow: "from-sky-400 to-blue-500 theme-green:from-emerald-400 theme-green:to-green-500",
    text: "text-blue-600 dark:text-sky-400 theme-green:text-green-600 theme-green:dark:text-green-400",
  },
  backend: {
    tile: "from-indigo-500 to-violet-600 theme-green:from-emerald-500 theme-green:to-green-600",
    glow: "from-indigo-400 to-violet-500 theme-green:from-emerald-400 theme-green:to-green-500",
    text: "text-indigo-600 dark:text-indigo-400 theme-green:text-green-600 theme-green:dark:text-green-400",
  },
  frontend: {
    tile: "from-fuchsia-500 to-pink-600 theme-green:from-emerald-500 theme-green:to-green-600",
    glow: "from-fuchsia-400 to-pink-500 theme-green:from-emerald-400 theme-green:to-green-500",
    text: "text-fuchsia-600 dark:text-fuchsia-400 theme-green:text-green-600 theme-green:dark:text-green-400",
  },
};
