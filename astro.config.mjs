import { defineConfig } from "astro/config";
import vue from "@astrojs/vue";
import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://obra.xyz",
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
