import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages el catálogo se publica en /Proyecto_myros/componentes/ (BASE_PATH lo fija el flujo).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
