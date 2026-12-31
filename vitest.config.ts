import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

process.env.NODE_COMPILE_CACHE ??= resolve('.cache/node-compile-cache');
mkdirSync(process.env.NODE_COMPILE_CACHE, { recursive: true });

export default defineConfig({
  test: {
    fileParallelism: true,
    pool: 'forks',
    isolate: true,
    testTimeout: 30_000,
    include: [
      'celeborn-worker/oracle/test/**/*.test.ts',
      'geos/oracle/test/**/*.test.ts',
      'libarchive/oracle/test/**/*.test.ts',
      'postgres/oracle/test/**/*.test.ts',
    ],
  },
});
