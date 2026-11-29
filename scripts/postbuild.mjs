// Runs after `vite build`: writes per-route HTML (unique title/meta/JSON-LD for crawlers & social previews),
// a 404 page, sitemap.xml and robots.txt into dist/.
import fs from "node:fs";
import path from "node:path";
import { SITE_URL as SITE, IS_PREVIEW } from "./site-url.mjs";
import { BRAND, buildMeta, notFound, paths, routes } from "../src/seo.js";

const dist = "dist";
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (!/<!--seo-start-->[\s\S]*<!--seo-end-->/.test(template)) throw new Error("SEO markers missing in dist/index.html");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

function headBlock(m) {
  const robots = IS_PREVIEW ? "noindex,nofollow" : m.robots;
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    m.canonical && `<link rel="canonical" href="${m.canonical}" />`,
    m.canonical && `<link rel="alternate" hreflang="en" href="${m.canonical}" />`,
    m.canonical && `<link rel="alternate" hreflang="x-default" href="${m.canonical}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical && `<meta property="og:url" content="${m.canonical}" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    m.jsonLd.length ? `<script type="application/ld+json" id="ld-page">${json(m.jsonLd)}</script>` : "",
  ].filter(Boolean).join("\n    ");
}

function noscript(m) {
  const links = paths.map((p) => `<li><a href="${p}">${esc(routes[p].name)}</a></li>`).join("");
  return `<noscript><header><h1>${esc(m.h1)}</h1><p>${esc(m.description)}</p><nav aria-label="Main"><ul>${links}</ul></nav></header></noscript>`;
}

function render(m) {
  return template
    .replace(/<!--seo-start-->[\s\S]*<!--seo-end-->/, `<!--seo-start-->\n    ${headBlock(m)}\n    <!--seo-end-->`)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscript(m)}`);
}

for (const p of paths) {
  const file = p === "/" ? path.join(dist, "index.html") : path.join(dist, p.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(buildMeta(p, SITE)));
}
fs.writeFileSync(path.join(dist, "404.html"), render(buildMeta("/__404__", SITE)));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  IS_PREVIEW ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
);
console.log(`[postbuild] ${BRAND}: ${paths.length} pages + 404 + sitemap + robots for ${SITE}${IS_PREVIEW ? " (preview: noindex)" : ""}`);
