import { defineConfig } from 'vite';

// The game runs as a classic (non-module) script served from /public/game.js,
// exactly as it ran in the original page, so Vite copies it to dist untouched.
export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
