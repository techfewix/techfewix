import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { SITE_URL } from "./scripts/site-url.mjs";


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    { name: "site-url", transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", SITE_URL) },
  ],
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
})
