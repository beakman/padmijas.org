import { defineConfig, envField } from "astro/config";
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";
import node from "@astrojs/node";
import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";

// Read at runtime from process.env, never inlined in the build
const secret = (options = {}) =>
  envField.string({ context: "server", access: "secret", ...options });

// https://astro.build/config
export default defineConfig({
  site: "https://padmijas.org/",
  security: {
    // Trust the proxy headers for this domain only. Without it Astro.url is
    // http://localhost and the origin check rejects every form submission.
    allowedDomains: [{ hostname: "padmijas.org", protocol: "https" }],
  },
  env: {
    schema: {
      DIRECTUS_URL: secret({ url: true }),
      DIRECTUS_TOKEN: secret(),
      // Optional so that CI can build without them. /health requires them.
      BREVO_API_URL: secret({ optional: true }),
      BREVO_API_KEY: secret({ optional: true }),
      RECIPIENT_EMAIL: secret({ optional: true }),
      BCC_EMAIL: secret({ optional: true }),
      RECAPTCHA_SITE_KEY: secret({ optional: true }),
      RECAPTCHA_SECRET_KEY: secret({ optional: true }),
    },
  },
  integrations: [
    tailwind(),
    icon(),
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: "es",
        locales: {
          en: "en-US",
          es: "es-ES",
        },
      },
    }),
  ],
  output: "static",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  adapter: node({
    mode: "standalone",
  }),
});
