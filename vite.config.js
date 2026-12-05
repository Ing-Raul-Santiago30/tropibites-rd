import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La web se publica en la raíz del dominio (Netlify)
export default defineConfig({
  plugins: [react()],
  base: '/',
})
