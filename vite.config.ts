import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { rolldownOptions: { output: { codeSplitting: { groups: [
    { name: 'motion', test: /node_modules\/gsap\// },
    { name: 'react', test: /node_modules\/(?:react|react-dom|scheduler|react-router|react-router-dom)\// },
  ] } } } },
  test: { include: ['tests/**/*.test.{ts,tsx}'], environment: 'node' },
});
