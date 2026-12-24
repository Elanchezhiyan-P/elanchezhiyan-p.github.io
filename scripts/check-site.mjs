// Checks the built site in dist/ (run `npm run build` first). It fails when:
// - a link, image, script or font points at a file that is not in the build
// - a link's ?offer=, ?search= or #section does not match anything
// - a page has no title, description or canonical, or not exactly one <h1>
// - a page's link preview image is not in the build
// - sitemap.xml and the built pages do not list the same addresses
// - a review sentence is not word for word in testimonials.json
// - a page uses a UI kit file that tailwind.config.ts leaves out
// It makes no network requests, so links to other sites are not tested.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const problems = [];
const read = (file) => readFileSync(file, "utf8");
const unescape = (text) => text.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const filesIn = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath ?? entry.path, entry.name).replaceAll("\\", "/"));

if (!existsSync(join(dist, "index.html"))) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(1);
}

const base = JSON.parse(read("scripts/seo-routes.json")).base;
const projects = JSON.parse(read("src/data/projects.json")).filter((project) => !project.hidden);
const offerIds = [...read("src/data/offers.ts").matchAll(/^ {4}id: "([^"]+)"/gm)].map((match) => match[1]);
const pages = filesIn(dist).filter((file) => file.endsWith("index.html"));
const pagePath = (file) => file.slice(dist.length).replace(/index\.html$/, "");

const checkTarget = (address, page) => {
  const url = new URL(address, `${base}${pagePath(page)}`);
  if (url.origin !== base) return;
  const file = join(dist, decodeURIComponent(url.pathname));
  const target = existsSync(file) && statSync(file).isDirectory() ? join(file, "index.html") : file;
  if (!existsSync(target)) return problems.push(`${pagePath(page)} links to ${address}, which does not exist`);
  if (target.endsWith("index.html") && !url.pathname.endsWith("/")) {
    problems.push(`${pagePath(page)} links to ${address} without the final slash, which costs a redirect`);
  }
  const offer = url.searchParams.get("offer");
  if (offer && !offerIds.includes(offer)) problems.push(`${pagePath(page)}: no service called "${offer}"`);
  const search = url.searchParams.get("search")?.toLowerCase();
  if (search && !projects.some((project) => project.title.toLowerCase().includes(search))) {
    problems.push(`${pagePath(page)}: no visible project matches "${search}"`);
  }
  if (url.hash && !read(target).includes(`id="${url.hash.slice(1)}"`)) {
    problems.push(`${pagePath(page)} links to ${address}, but that section does not exist`);
  }
};

let links = 0;
for (const page of [...pages, join(dist, "404.html")]) {
  const html = read(page);
  const isError = page.endsWith("404.html");
  const addresses = new Set([
    ...[...html.matchAll(/<(?:a|link|img|script|source)\b[^>]*?\s(?:href|src)="([^"]+)"/g)].map((match) => match[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/gi)].flatMap((match) =>
      match[1].startsWith("data:") ? [] : match[1].split(",").map((part) => part.trim().split(/\s+/)[0]),
    ),
  ]);
  for (const address of addresses) {
    if (/^(data|mailto|tel):/.test(address)) continue;
    links++;
    checkTarget(unescape(address), page);
  }
  if (isError) continue;
  const previews = [...html.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]+)"/g)].map((match) => match[1]);
  if (previews.length !== 2) problems.push(`${pagePath(page)} has ${previews.length} link preview images instead of 2`);
  previews.forEach((address) => checkTarget(address, page));
  const headings = (html.match(/<h1[\s>]/g) ?? []).length;
  if (headings !== 1) problems.push(`${pagePath(page)} has ${headings} <h1> headings`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${pagePath(page)} has no title`);
  if (!/name="description" content="[^"]+"/.test(html)) problems.push(`${pagePath(page)} has no description`);
  if (!html.includes(`rel="canonical" href="${base}${pagePath(page)}"`)) problems.push(`${pagePath(page)} has a wrong canonical address`);
}

// Links that only appear after a click, such as data-driven ones, are in the source.
// These two define routes rather than link to them.
const routeFiles = ["src/pages/lazyPages.ts", "src/components/JsonLd.tsx"];
for (const file of filesIn("src").filter((name) => /\.(tsx?|json)$/.test(name) && !routeFiles.includes(name))) {
  for (const [, address] of read(file).matchAll(/["'`](\/(?:about|projects|services|blog|testimonials|contact)\/[^"'`$\s]*)["'`]/g)) {
    links++;
    checkTarget(address, `${dist}/index.html`);
  }
}

const listed = [...read(join(dist, "sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const built = pages.map((page) => base + pagePath(page));
listed.filter((address) => !built.includes(address)).forEach((address) => problems.push(`sitemap.xml lists ${address}, which is not a page`));
built.filter((address) => !listed.includes(address)).forEach((address) => problems.push(`sitemap.xml is missing ${address}`));

const reviews = JSON.parse(read("src/data/testimonials.json"));
for (const [, id, text] of read("src/data/relatedTestimonials.ts").matchAll(/id: (\d+), text: "([^"]+)"/g)) {
  if (!reviews.find((review) => review.id === Number(id))?.quote.includes(text)) {
    problems.push(`Review ${id} does not contain the sentence "${text}"`);
  }
}

const leftOut = read("tailwind.config.ts").match(/!\.\/src\/components\/ui\/\{([^}]+)\}/)?.[1].split(",") ?? [];
for (const file of filesIn("src").filter((name) => name.endsWith(".tsx") && !name.startsWith("src/components/ui/"))) {
  for (const [, name] of read(file).matchAll(/components\/ui\/([\w-]+)["']/g)) {
    if (leftOut.includes(name)) problems.push(`${file} uses ui/${name}: remove it from the left-out list in tailwind.config.ts`);
  }
}

if (problems.length) {
  console.error([...new Set(problems)].map((problem) => `- ${problem}`).join("\n"));
  console.error(`\n${new Set(problems).size} problem(s) found.`);
  process.exit(1);
}
console.log(`Checked ${pages.length} pages and ${links} links: no problems.`);
