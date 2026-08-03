import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: [
    './src/default.ts',
    './src/advanced.ts',
    './src/minimum.ts',
    './src/cartoon.ts',
  ],
  platform: 'neutral',
  format: ['esm'],
  target: ['node20'],
});
