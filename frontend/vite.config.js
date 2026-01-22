import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        customer: resolve(__dirname, 'customer/index.html'),
        partner: resolve(__dirname, 'partner/index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
      },
    },
  },
})
