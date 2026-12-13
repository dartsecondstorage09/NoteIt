// Reference for client/vite.config.js (Part 6): the proxy lets the client call /api/... on its own
// origin (5173); Vite forwards those requests to Express on 3001, so no CORS setup is needed in development.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
