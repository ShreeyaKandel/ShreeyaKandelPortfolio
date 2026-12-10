import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.shreeya.info.np",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
});
