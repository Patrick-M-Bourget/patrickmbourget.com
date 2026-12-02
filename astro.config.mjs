// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.patrickmbourget.com',
  redirects: {
    // Product pages from the previous site now live inside their company's case study.
    '/work/landr-stems': '/work/landr',
    '/work/landr-sampler': '/work/landr',
    '/work/landr-composer': '/work/landr',
    '/work/landr-synth-x': '/work/landr',
    '/work/pro-services-marketplace': '/work/landr',
    '/work/repitch-2': '/work/synchro-arts',
    '/work/vocalign-6': '/work/synchro-arts',
    '/work/reason-rack': '/work/reason-studios',
  },
});
