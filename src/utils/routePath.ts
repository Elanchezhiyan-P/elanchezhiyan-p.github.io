/** Removes the trailing slash that GitHub Pages adds, so "/about/" equals "/about". */
export const normalizePath = (pathname: string): string =>
  pathname.replace(/\/+$/, "") || "/";
