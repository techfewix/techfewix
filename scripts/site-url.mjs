// Single source of truth for the production URL (used by Vite + postbuild).
// Set SITE_URL in Vercel > Project > Settings > Environment Variables (e.g. https://www.yourdomain.com).
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL; // e.g. techfewix.vercel.app
export const SITE_URL = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : "https://techfewix.com")).replace(/\/+$/, "");
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview";
