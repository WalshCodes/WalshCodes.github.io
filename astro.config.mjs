// @ts-check
import { defineConfig } from 'astro/config';

// Custom domain (bought on Cloudflare). It must also be set under Settings → Pages
// in the repo, with DNS pointing at GitHub Pages.
export default defineConfig({
  site: 'https://walshcodes.com',
});
