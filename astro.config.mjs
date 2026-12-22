import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://license.foxdenlab.dev',
  output: 'static',
  compressHTML: true,
  server: {
    host: '127.0.0.1',
    port: 4321,
  },
  build: {
    format: 'directory',
  },
});
