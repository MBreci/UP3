import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  integrations: [],

  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['brecci.teemoboost.com'],
    },
  },

  adapter: cloudflare(),
});