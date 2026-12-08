import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite dev server must bind 0.0.0.0 inside the container so Compose port
// publishing reaches it from the host.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 51734,
    strictPort: true,
  },
});
