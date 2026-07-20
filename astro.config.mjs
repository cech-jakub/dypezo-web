// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.dypezosteel.cz',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
