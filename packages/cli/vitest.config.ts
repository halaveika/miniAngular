import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    globals: true,
    include: ["test/**/*.spec.ts"],
  },
  resolve: {
    alias: {
      // keep same aliases as root to compile references
      '@miniangular/common': path.resolve(__dirname, '../../packages/common/src'),
      '@miniangular/core': path.resolve(__dirname, '../../packages/core/src'),
      '@miniangular/compiler': path.resolve(__dirname, '../../packages/compiler/src'),
    },
  },
});
