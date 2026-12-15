import { defineConfig } from "astro/config";
import vue from "@astrojs/vue";
import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// Public site URL. Set PUBLIC_SITE_URL in Vercel once the official domain is live.
const SITE_URL = (process.env.PUBLIC_SITE_URL || "https://obra-astro.vercel.app").replace(/\/$/, "");

export default defineConfig({
  site: SITE_URL,
  output: "static",
  adapter: vercel(),
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: [
    vue(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, "") || "/";
        const legacyRedirects = new Set([
          "/about",
          "/archive",
          "/blog",
          "/events",
          "/podcasts",
          "/press",
        ]);
        return !path.startsWith("/admin") && !legacyRedirects.has(path);
      },
    }),
  ],
});
