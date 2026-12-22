// Post-build step: writes dist/<route>/index.html for every route with that
// route's own <title>, description and canonical already in the HTML, so
// crawlers (and the first paint) see the right head without running JS.
// Also writes dist/404.html (noindex), which hosts serve with a real 404
// status for unknown URLs. Edit titles in scripts/seo-routes.json and keep
// them in sync with each page's <Helmet>.
// Every page's content is rendered to static HTML inside #root, so its text is
// readable without JavaScript. The home page also gets its first screen rendered to static HTML inside #root
// (src/prerender/hero.tsx), so the hero text paints before any JavaScript runs.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { createServer } from "vite";

const dist = "dist";
const { base, routes } = JSON.parse(
  readFileSync("scripts/seo-routes.json", "utf8"),
);
const template = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Vite's dev-style render refers to images by source path; point them at the
// hashed files from the client build (tiny ones are inlined there, so inline them).
const manifestPath = join(dist, ".vite", "manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const mimeTypes = { ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg" };
const withBuiltAssets = (html, path) => {
  if (!html) throw new Error(`No prerendered page for ${path}`);
  return html.replace(/\/(src\/assets\/[^"'?)&\s]+)/g, (_, source) => {
    const built = manifest[source]?.file;
    if (built) return `/${built}`;
    const mime = mimeTypes[extname(source)];
    if (!mime) throw new Error(`Unmapped asset ${source} on ${path}`);
    return `data:${mime};base64,${readFileSync(source).toString("base64")}`;
  });
};

// Load the shell through Vite so the project's aliases, TSX and imports resolve.
const vite = await createServer({
  mode: "production",
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
  // CommonJS package with named imports: let Vite process it.
  ssr: { noExternal: ["react-helmet-async"] },
});
const { renderHomeShell } = await vite.ssrLoadModule("/src/prerender/hero.tsx");
const homeShell = renderHomeShell();
const { renderPageShell, renderJsonLd } = await vite.ssrLoadModule("/src/prerender/page.tsx");
const shells = {};
const jsonLd = {};
for (const path of Object.keys(routes)) {
  shells[path] = path === "/" ? homeShell : withBuiltAssets(renderPageShell(path), path);
  jsonLd[path] = renderJsonLd(path);
}
await vite.close();

const render = (path, { title, description }, { noindex = false } = {}) => {
  // GitHub Pages serves each route as <route>/index.html and 301-redirects the
  // slash-less URL to the slash one, so the canonical URL must end in a slash.
  const url = base + (path === "/" ? "/" : path + "/");
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(
      /<meta property="og:url"[^>]*>/,
      `<meta property="og:url" content="${url}" />`,
    );
  if (noindex) {
    html = html.replace(
      /<meta name="robots"[^>]*>/,
      '<meta name="robots" content="noindex" />',
    );
  }
  // data-rh marks these as managed by react-helmet-async, which then updates
  // them in place instead of adding a second copy.
  const head = noindex
    ? ""
    : `\n    <meta data-rh="true" name="description" content="${esc(description)}" />\n    <link data-rh="true" rel="canonical" href="${url}" />\n    <meta data-rh="true" property="og:title" content="${esc(title)}" />\n    <meta data-rh="true" property="og:description" content="${esc(description)}" />\n    ${jsonLd[path]}`;
  html = html.replace("</head>", () => `${head}\n  </head>`);
  if (shells[path]) {
    if (!html.includes("<div id=\"root\"></div>")) throw new Error("#root not found in template");
    html = html.replace("<div id=\"root\"></div>", () => `<div id="root">${shells[path]}</div>`);
  }
  return html;
};

for (const [path, meta] of Object.entries(routes)) {
  const out =
    path === "/" ? join(dist, "index.html") : join(dist, path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(path, meta));
}
writeFileSync(
  join(dist, "404.html"),
  render(
    "/404",
    { title: "404 - Page Not Found | Elanchezhiyan P", description: "" },
    { noindex: true },
  ),
);
rmSync(join(dist, ".vite"), { recursive: true });
console.log(`✓ Prerendered ${Object.keys(routes).length} routes + 404.html`);
