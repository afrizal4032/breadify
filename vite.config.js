import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/breadify/', // Sesuai nama repo di GitHub. Jika menggunakan custom domain nanti, ganti menjadi '/'
})