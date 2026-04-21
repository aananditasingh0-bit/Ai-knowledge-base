import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',  // Listen on all network interfaces
    port: 5173,
    strictPort: false,
    sourcemap: false,  // Disable source maps to prevent /efs/ errors
  },
  build: {
    sourcemap: false,  // Disable source maps in production too
  }
})
