// Post-build step: writes dist/<route>/index.html for every route with that
// route's own <title>, description and canonical already in the HTML, so
// crawlers (and the first paint) see the right head without running JS.
// Also writes dist/404.html (noindex), which hosts serve with a real 404
// status for unknown URLs. Edit titles in scripts/seo-routes.json and keep
// them in sync with each page's <Helmet>.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const dist = "dist";
const { base, routes } = JSON.parse(
  readFileSync("scripts/seo-routes.json", "utf8"),
);
const template = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const render = (path, { title, description }, { noindex = false } = {}) => {
  const url = base + (path === "/" ? "" : path);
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
  const head = noindex
    ? ""
    : `\n    <meta name="description" content="${esc(description)}" />\n    <link rel="canonical" href="${url}" />\n    <meta property="og:title" content="${esc(title)}" />\n    <meta property="og:description" content="${esc(description)}" />`;
  return html.replace("</head>", `${head}\n  </head>`);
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
console.log(`✓ Prerendered ${Object.keys(routes).length} routes + 404.html`);
