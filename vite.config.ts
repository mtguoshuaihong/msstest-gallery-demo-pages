import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      include: /\.(jsx|tsx)$/,
    }),
  ],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    chunkSizeWarningLimit: 3000,
  },
  esbuild: {
    jsx: 'automatic',
  },
});
