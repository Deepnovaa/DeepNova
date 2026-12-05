import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/deep-nova-tech/', // IMPORTANT: Change this to your exact GitHub repo name
  plugins: [react()],
  build: { outDir: 'dist' },
});
