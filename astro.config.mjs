// @ts-check
import { defineConfig } from 'astro/config';

// Static output for Cloudflare Pages (build: `npm run build`, output: `dist`).
export default defineConfig({
  output: 'static',
});
