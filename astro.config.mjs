import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.musicall.lu',
  // The Survey page used to be called Call; old links keep working.
  redirects: {
    '/call': '/survey',
  },
});
