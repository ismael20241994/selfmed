import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // ou '0.0.0.0'
    port: 5174,
    hmr: {
    protocol: 'wss',
    host: 'grudge-sliver-library.ngrok-free.dev',
    clientPort: 443
  },

      proxy: {
      '/api': {
        target: 'https://grudge-backend.ngrok-free.dev', // backend local
        changeOrigin: true,
        ws: true, // habilita WebSocket upgrade
      },
    },
  }
})