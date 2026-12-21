type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Runs `cb` when the browser is idle (Safari has no requestIdleCallback, so it
 *  falls back to a timer). Returns a function that cancels it. */
export const onIdle = (cb: () => void, timeout = 2500): (() => void) => {
  const w = window as IdleWindow;
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(cb, { timeout });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(cb, Math.min(timeout, 1500));
  return () => window.clearTimeout(id);
};

/** Runs `cb` on the visitor's first interaction, or after `maxWait` ms. For
 *  purely decorative work that should never compete with first load. */
export const onFirstInteractionOrDelay = (cb: () => void, maxWait = 6000): (() => void) => {
  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    cleanup();
    cb();
  };
  const timer = window.setTimeout(run, maxWait);
  const cleanup = () => {
    window.clearTimeout(timer);
    events.forEach((e) => window.removeEventListener(e, run));
  };
  events.forEach((e) => window.addEventListener(e, run, { passive: true, once: true }));
  return cleanup;
};
