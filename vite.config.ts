import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { memberLegalPagesPlugin } from './legal/render-member-documents.mjs';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react(), memberLegalPagesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});
