// Pure data + builders (no React) so both the app and scripts/postbuild.mjs can use them.
import { faqs, services } from "./data.js";

export const BRAND = "Techfewix";
export const routes = {
  "/": {
    name: "Home",
    title: "Techfewix | Web, Mobile & Custom Software Development",
    description: "Techfewix is an IT consultancy building fast, scalable websites, mobile apps and custom software that help businesses grow. Start your project today.",
    h1: "Transforming Ideas Into Powerful Digital Experiences",
  },
  "/services": {
    name: "Services",
    title: "IT Services: Web, Mobile, Cloud & Software | Techfewix",
    description: "Website and mobile app development, custom software, UI/UX design, SEO, cloud hosting, system optimization and ongoing support from Techfewix.",
    h1: "Everything you need to build, launch & scale",
  },
  "/projects": {
    name: "Projects",
    title: "Projects & Case Studies | Techfewix",
    description: "Explore sample projects across web, mobile, software and e-commerce built with React, Next.js, Django, Supabase and AWS.",
    h1: "Work we’re proud to build",
  },
  "/about": {
    name: "About",
    title: "About Techfewix | Our Story, Values & Team",
    description: "Meet Techfewix, a product-minded IT consultancy focused on quality, clarity and long-term partnerships with growing businesses.",
    h1: "We turn complex ideas into simple, powerful software",
  },
  "/contact": {
    name: "Contact",
    title: "Contact Techfewix | Start Your Project",
    description: "Tell us about your website, app or software idea. Reach Techfewix by form, email or WhatsApp and get a clear plan and quote.",
    h1: "Let’s talk about your project",
  },
};
export const notFound = {
  name: "Not found",
  title: "Page not found | Techfewix",
  description: "The page you are looking for does not exist.",
  h1: "Page not found",
};
export const paths = Object.keys(routes);

const url = (site, p) => site + (p === "/" ? "/" : p);

export function jsonLd(path, site) {
  const r = routes[path];
  if (!r) return [];
  const page = (type) => ({ "@context": "https://schema.org", "@type": type, "@id": `${url(site, path)}#webpage`, url: url(site, path), name: r.title, description: r.description, isPartOf: { "@id": `${site}/#website` }, inLanguage: "en-IN" });
  const out = [];
  const typeByPath = { "/": "WebPage", "/services": "CollectionPage", "/projects": "CollectionPage", "/about": "AboutPage", "/contact": "ContactPage" };
  out.push(page(typeByPath[path] || "WebPage"));
  if (path !== "/") {
    out.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [...(r.parent ? [{ "@type": "ListItem", position: 2, name: r.parent.name, item: url(site, r.parent.path) }] : []), { "@type": "ListItem", position: r.parent ? 3 : 2, name: r.name, item: url(site, path) }] });
  }
  if (path === "/services") {
    out.push({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: s.title, description: s.desc, provider: { "@id": `${site}/#org` } } })) });
  }
  if (path === "/services" || path === "/contact") {
    out.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  }
  return out;
}

export function buildMeta(path, site) {
  const r = routes[path];
  if (!r) return { ...notFound, canonical: null, robots: "noindex,nofollow", image: `${site}/og-image.png`, jsonLd: [] };
  return { ...r, canonical: url(site, path), robots: "index,follow,max-image-preview:large", image: `${site}/og-image.png`, jsonLd: jsonLd(path, site) };
}
