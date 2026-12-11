import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Tailwind 3 runs as a PostCSS plugin (postcss.config.mjs). @astrojs/tailwind does not support
// Astro 6+, so this replaces its `applyBaseStyles` option: every page gets the Tailwind layers.
const tailwindBaseStyles = {
  name: 'tailwind-base-styles',
  hooks: {
    'astro:config:setup': ({ injectScript }) => {
      injectScript('page-ssr', `import '/src/assets/css/tailwind-base.css';`);
    }
  }
};

export default defineConfig({
  site: 'https://revanza.vercel.app',
  integrations: [tailwindBaseStyles, sitemap()],
  output: 'server',
  adapter: vercel(),
  // Keep Astro 4-6 whitespace handling; Astro 7 defaults to "jsx", which drops spaces between inline elements.
  compressHTML: true
});
