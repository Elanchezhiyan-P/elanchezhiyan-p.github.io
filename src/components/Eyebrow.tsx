import React from "react";

/** Small coloured label above a section heading (AIT-style "sub-title"). */
export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <span
    className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 theme-green:text-green-600 ${
      className ?? ""
    }`}
  >
    <span
      aria-hidden="true"
      className="h-px w-8 bg-gradient-to-r from-transparent to-current"
    />
    {children}
    <span
      aria-hidden="true"
      className="h-px w-8 bg-gradient-to-l from-transparent to-current"
    />
  </span>
);

export default Eyebrow;
