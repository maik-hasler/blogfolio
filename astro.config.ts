import { defineConfig } from 'astro/config';

import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: 'https://maik-hasler.de',
  trailingSlash: 'ignore',
  integrations: [
    // German-framed posts point their canonical URL at the English page, so they stay out of the sitemap.
    sitemap({ filter: (page) => !/\/de\/blog\/[^/]+\/$/.test(new URL(page).pathname) }),
    // Astro 6.4 leaves markdown.gfm/smartypants undefined, and @astrojs/mdx 5
    // reads that as "off": tables and curly quotes vanish. Turn both on here.
    mdx({ gfm: true, smartypants: true })
  ],
  markdown: {
    shikiConfig: {
      theme: 'gruvbox-dark-medium',
    },
  },
  vite: {
    // @tailwindcss/vite resolves its own nested `vite` copy, whose Plugin type
    // doesn't structurally match the one Astro bundles - hence the cast.
    plugins: [
      tailwindcss() as any
    ],
  },
  output: 'static'
});