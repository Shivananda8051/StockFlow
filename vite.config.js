import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  
  server: {
    host: '0.0.0.0',
    allowedHosts: ['stockflow-nf73.onrender.com']
  },

  preview: {
    host: '0.0.0.0',
    port: 10000,
    allowedHosts: ['stockflow-nf73.onrender.com']
  }
})
