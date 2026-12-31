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
import { createHash } from "node:crypto";
import { dirname, extname, join } from "node:path";
import { createServer } from "vite";

const dist = "dist";
const { base, routes } = JSON.parse(
  readFileSync("scripts/seo-routes.json", "utf8"),
);
// The stylesheet and theme script go inside each page, so the first response is
// enough to paint: no extra round trip for render-blocking files.
// Browsers hash inline scripts with LF line endings, whatever the file uses.
const themeScript = readFileSync(join(dist, "theme-init.js"), "utf8").replace(/\r\n/g, "\n");
const inlineBlockingFiles = (html) => {
  const swap = (pattern, build) => {
    if (!pattern.test(html)) throw new Error(`Nothing to inline for ${pattern}`);
    html = html.replace(pattern, (_, file) => build(file));
  };
  swap(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (file) =>
    `<style>${readFileSync(join(dist, file), "utf8")}</style>`,
  );
  swap(/<script src="\/theme-init\.js"><\/script>/, () => `<script>${themeScript}</script>`);
  return html;
};
const template = inlineBlockingFiles(readFileSync(join(dist, "index.html"), "utf8"));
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
  // Its own cache: sharing the default one breaks a dev server that is running
  // during the build (blank pages, "Outdated Optimize Dep").
  cacheDir: "node_modules/.vite-prerender",
  server: { middlewareMode: true },
  // CommonJS package with named imports: let Vite process it.
  ssr: { noExternal: ["react-helmet-async"] },
});
const { renderHomeShell } = await vite.ssrLoadModule("/src/prerender/hero.tsx");
const homeShell = withBuiltAssets(renderHomeShell(), "/");
const { renderPageShell, renderJsonLd, caseStudyRoutes, articleRoutes } = await vite.ssrLoadModule("/src/prerender/page.tsx");
// Case study titles live with their content, in src/data/caseStudies.ts.
Object.assign(routes, caseStudyRoutes, articleRoutes);
const shells = {};
const jsonLd = {};
for (const path of Object.keys(routes)) {
  shells[path] = path === "/" ? homeShell : withBuiltAssets(renderPageShell(path), path);
  jsonLd[path] = renderJsonLd(path);
}
await vite.close();

// What each page needs for its first screen. Home keeps the font preloads from
// index.html; every other page swaps them for the fonts its own heading uses.
const preloadFont = (file) =>
  `<link rel="preload" href="/fonts/${file}.woff2" as="font" type="font/woff2" crossorigin>`;
// Each page's own code and what it imports, announced in the HTML so it
// downloads together with the app instead of after it.
const pageFiles = { "/": "Index", "/about": "About", "/projects": "Projects", "/services": "Services", "/blog": "Blog", "/testimonials": "Testimonials", "/contact": "Contact" };
const pagePreloads = (path) => {
  const name = pageFiles[path] ?? (caseStudyRoutes[path] ? "CaseStudy" : articleRoutes[path] && "Article");
  if (!name) return [];
  const loaded = new Set(["index.html", ...manifest["index.html"].imports]);
  const files = [];
  const visit = (key) => {
    if (loaded.has(key)) return;
    loaded.add(key);
    files.push(manifest[key].file);
    manifest[key].imports?.forEach(visit);
  };
  visit(`src/pages/${name}.tsx`);
  return files.map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);
};
const interOnly = [preloadFont("inter-latin-var")];
const interAndPlex = [...interOnly, preloadFont("ibm-plex-sans-600")];
const fontPreloads = {
  "/testimonials": interAndPlex,
  "/contact": interAndPlex,
  ...Object.fromEntries(Object.keys({ ...caseStudyRoutes, ...articleRoutes }).map((path) => [path, interAndPlex])),
};
const extraHints = {
  "/blog": [
    '<link rel="preconnect" href="https://api.rss2json.com" crossorigin>',
    '<link rel="preconnect" href="https://miro.medium.com" crossorigin>',
  ],
};
const withResourceHints = (html, path) => {
  if (path !== "/") {
    html = html.replace(/\s*<link rel="preload"[^>]*as="font"[^>]*>/g, "");
  }
  const hints = [
    ...(path === "/" ? [] : (fontPreloads[path] ?? interOnly)),
    ...(extraHints[path] ?? []),
    ...pagePreloads(path),
  ];
  if (!hints.length) return html;
  return html.replace("</title>", () => `</title>\n    ${hints.join("\n    ")}`);
};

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
  // Case studies and articles have their own link preview, in public/previews/<slug>.png.
  if (caseStudyRoutes[path] || articleRoutes[path]) {
    const image = `${base}/previews/${path.split("/").pop()}.png`;
    html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g, (_, start) => start + image);
  }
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
  return withResourceHints(html, path);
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
// Allow exactly that inline script in the Content-Security-Policy.
const headersPath = join(dist, "_headers");
const themeHash = createHash("sha256").update(themeScript).digest("base64");
writeFileSync(
  headersPath,
  readFileSync(headersPath, "utf8").replace("script-src 'self'", `script-src 'self' 'sha256-${themeHash}'`),
);
rmSync(join(dist, ".vite"), { recursive: true });
console.log(`✓ Prerendered ${Object.keys(routes).length} routes + 404.html`);
