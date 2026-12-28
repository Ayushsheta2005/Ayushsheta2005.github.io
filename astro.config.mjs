// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://ayushsheta2005.github.io",
  build: { inlineStylesheets: "always" },
  integrations: [sitemap()],
  vite: { build: { assetsInlineLimit: 20000 } },
});
