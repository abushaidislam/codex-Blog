import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'html'],
      exclude: [
        'node_modules/**',
        'dist/**',
        '.next/**',
        'coverage/**',
        '**/*.config.{js,ts}',
        '**/*.d.ts',
        '**/tests/**',
      ],
      branches: 85,
      functions: 85,
      lines: 85,
      statements: 85,
    },
  },
});
