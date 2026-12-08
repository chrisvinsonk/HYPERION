import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

// Vite dev server binds 0.0.0.0 inside the container so Compose port
// publishing reaches it from the host.
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  server: {
    host: '0.0.0.0',
    port: 51734,
    strictPort: true,
  },
});
