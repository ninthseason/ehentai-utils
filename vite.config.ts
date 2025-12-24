import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import monkey from 'vite-plugin-monkey';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    solidPlugin(),
    tailwindcss(),
    monkey({
      entry: 'src/index.tsx',
      userscript: {
        icon: 'https://exhentai.org/favicon.ico',
        namespace: 'Kl1nge5/ehentai-utils',
        description: 'Auto turn page in e-hentai/exhentai.',
        match: ['https://exhentai.org/s/*', 'https://e-hentai.org/s/*'],
      },
    }),
  ],
});
