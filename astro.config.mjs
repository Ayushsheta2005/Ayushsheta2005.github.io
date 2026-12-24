// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://ayushsheta2005.github.io",
  build: { inlineStylesheets: "always" },
  vite: { build: { assetsInlineLimit: 20000 } },
});
