import { resolve } from 'node:path';
import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';
import { siteData } from './scripts/exercise-plugin.ts';

export default defineConfig({
  base: './',
  plugins: [preact(), siteData()],
  worker: { format: 'es' },
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        proof: resolve(import.meta.dirname, 'proof.html'),
        cases: resolve(import.meta.dirname, 'cases.html'),
        study: resolve(import.meta.dirname, 'study.html'),
      },
    },
  },
  test: { include: ['tests/**/*.test.ts'], environment: 'node', pool: 'threads', maxWorkers: 2 },
} as import('vite').UserConfig);
