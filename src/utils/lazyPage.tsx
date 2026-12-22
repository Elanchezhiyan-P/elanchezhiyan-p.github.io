import { lazy, useState, type ComponentType } from "react";

type PageModule = { default: ComponentType };

/**
 * React.lazy with a preload step. Once preloaded, the page renders immediately
 * instead of suspending, so the prerendered HTML is replaced by the real page
 * without a loading spinner in between.
 */
export const lazyPage = (load: () => Promise<PageModule>) => {
  let loaded: ComponentType | null = null;
  const loadOnce = () =>
    load().then((module) => {
      loaded = module.default;
      return module;
    });
  const LazyPage = lazy(loadOnce);

  const Page = () => {
    // Fixed per mount, so a page never remounts when its chunk finishes loading.
    const [Component] = useState<ComponentType>(() => loaded ?? LazyPage);
    return <Component />;
  };

  return Object.assign(Page, { preload: loadOnce });
};
