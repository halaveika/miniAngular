import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    include: ['**/__tests__/**/*.spec.ts', '**/test/**/*.spec.ts', '**/*.spec.ts'],
  },
  resolve: {
    alias: {
      '@miniangular/common': path.resolve(__dirname, './packages/common/src'),
      '@miniangular/core': path.resolve(__dirname, './packages/core/src'),
      '@miniangular/compiler': path.resolve(__dirname, './packages/compiler/src'),
    },
  },
});
