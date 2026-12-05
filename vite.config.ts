import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/DeepNova/',
  plugins: [react()],
  build: { outDir: 'dist' },
});
