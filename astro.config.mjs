import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.shreeya.info.np",
  trailingSlash: "ignore",
  redirects: { "/cv": "/assets/Shreeya-Kandel-CV.pdf" },
  build: { inlineStylesheets: "always" },
});
