// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Served from the custom domain via GitHub Pages (see public/CNAME).
export default defineConfig({
  site: "https://noruzostudio.com",
  integrations: [
    sitemap({
      // Keep the private studio and the dynamic blog template out of the sitemap.
      filter: (page) => !/\/(studio|blog\/post)\/?$/.test(page),
    }),
  ],
  vite: {
    assetsInclude: ["**/*.frag", "**/*.vert"],
  },
});
