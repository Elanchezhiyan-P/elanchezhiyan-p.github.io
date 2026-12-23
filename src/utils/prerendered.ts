/**
 * True while the page's build-time HTML (see src/prerender) is still on screen,
 * and during the build-time render itself. Above-the-fold entrance animations
 * check this once on mount and are skipped: that content is already visible
 * and must not vanish and fade back in.
 */
export const hasPrerenderedContent = (): boolean =>
  typeof document === "undefined" ||
  document.querySelector("#home-shell, #page-shell") !== null;
