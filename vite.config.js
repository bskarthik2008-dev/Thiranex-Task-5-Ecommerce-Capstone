import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/' works on Vercel and Netlify (site served from the domain root).
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
