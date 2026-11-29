import { useEffect } from "react";
import { buildMeta } from "./seo.js";

const SITE = __SITE_URL__; // injected by Vite (see vite.config.js)

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/** Keeps <title>, meta, canonical and JSON-LD in sync with the current route (client-side navigation). */
export function useSeo(path) {
  useEffect(() => {
    const m = buildMeta(path, SITE);
    document.title = m.title;
    upsert('meta[name="description"]', "meta", { name: "description", content: m.description });
    upsert('meta[name="robots"]', "meta", { name: "robots", content: m.robots });
    upsert('meta[property="og:title"]', "meta", { property: "og:title", content: m.title });
    upsert('meta[property="og:description"]', "meta", { property: "og:description", content: m.description });
    upsert('meta[name="twitter:title"]', "meta", { name: "twitter:title", content: m.title });
    upsert('meta[name="twitter:description"]', "meta", { name: "twitter:description", content: m.description });
    const canon = document.head.querySelector('link[rel="canonical"]');
    if (m.canonical) {
      upsert('link[rel="canonical"]', "link", { rel: "canonical", href: m.canonical });
      upsert('meta[property="og:url"]', "meta", { property: "og:url", content: m.canonical });
    } else if (canon) canon.remove();
    let ld = document.getElementById("ld-page");
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "ld-page";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(m.jsonLd);
  }, [path]);
}
