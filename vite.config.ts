import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    basicSsl() // Generates trusted HTTPS SSL certificates
  ],
  server: {
    host: '0.0.0.0', // Bind to all interfaces for LAN/WAN access
    port: 5173,
    https: true, // Force HTTPS
    cors: true,
    headers: {
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    }
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    https: true,
  },
  optimizeDeps: {
    include: ['pdfjs-dist', 'xlsx', 'canvas-confetti', 'lucide-react']
  }
});
