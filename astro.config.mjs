import { defineConfig } from 'astro/config';
//import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bhopaljourney.com', // Apna live domain yahan update karein
  integrations: [sitemap()],
});
