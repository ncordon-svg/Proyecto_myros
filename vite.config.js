import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH lo fija el flujo de GitHub Pages (/Proyecto_myros/). En local y en Vercel es «/».
const base = process.env.BASE_PATH || '/'

// GitHub Pages no sabe que es una SPA: al recargar /Proyecto_myros/recursos sirve 404.html.
// Una copia de index.html con ese nombre hace que la app arranque en cualquier ruta.
const spa404 = {
  name: 'spa-404',
  apply: 'build',
  closeBundle() {
    const dist = resolve(import.meta.dirname, 'dist')
    copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
  },
}

export default defineConfig({
  base,
  plugins: [react(), spa404],
})
