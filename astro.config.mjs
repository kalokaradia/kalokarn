import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.kalokarn.my.id",

  trailingSlash: "always",

  integrations: [sitemap()],

  build: {
    format: "directory",
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
