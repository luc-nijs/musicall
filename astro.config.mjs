import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.musicall.lu',
  // Old addresses of the Survey page (first /call, then /survey) keep working.
  redirects: {
    '/call': '/contribute/survey',
    '/survey': '/contribute/survey',
    '/fr/survey': '/fr/contribute/survey',
  },
});
