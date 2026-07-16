import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://uptreslegal.com',
  integrations: [],

  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['brecci.teemoboost.com'],
    },
  },
});