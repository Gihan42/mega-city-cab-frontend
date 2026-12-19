import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Preserve Create React App's default URL for payment provider return URLs.
    port: 3000,
    strictPort: true,
  },
});
