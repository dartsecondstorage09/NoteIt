import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on your LAN IP so a phone on the same Wi-Fi can open it
    port: 5173,
  },
})
