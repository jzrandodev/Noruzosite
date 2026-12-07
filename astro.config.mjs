// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The main site is noruzostudio.com on Vercel. A copy also builds to GitHub
// Pages under /Noruzosite; its canonical links point back to the main domain.
const onGitHubPages = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  site: "https://noruzostudio.com",
  base: onGitHubPages ? "/Noruzosite" : "/",
  integrations: onGitHubPages
    ? []
    : [
        sitemap({
          // Keep the private studio and the dynamic blog template out of the sitemap.
          filter: (page) => !/\/(studio|blog\/post)\/?$/.test(page),
        }),
      ],
  vite: {
    assetsInclude: ["**/*.frag", "**/*.vert"],
  },
});
