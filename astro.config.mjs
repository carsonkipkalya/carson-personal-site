// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const SITE_URL = "https://carsonkipkalya.netlify.app";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404/"),
    }),
  ],
});
