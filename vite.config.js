import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function spaFallbackPlugin() {
  return {
    name: 'github-pages-404-fallback',
    closeBundle() {
      const idx = resolve('dist/index.html');
      const fallback = resolve('dist/404.html');
      if (existsSync(idx)) copyFileSync(idx, fallback);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallbackPlugin()],
  base: '/',
});
