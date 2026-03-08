import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    include: [
      'packages/**/test/**/*.spec.ts',
      'packages/**/*.spec.ts',
      'apps/**/test/**/*.spec.ts',
      'apps/**/*.spec.ts',
    ],
  },
  resolve: {
    alias: {
      '@miniangular/common': path.resolve(__dirname, './packages/common/src'),
      '@miniangular/core': path.resolve(__dirname, './packages/core/src'),
      '@miniangular/compiler': path.resolve(__dirname, './packages/compiler/src'),
    },
  },
});
