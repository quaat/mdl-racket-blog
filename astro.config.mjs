import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  site: 'https://quaat.github.io',
  base: '/mdl-racket-blog',
  image: {
    service: passthroughImageService(),
  },
});