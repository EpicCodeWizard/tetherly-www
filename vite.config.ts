import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { copyFileSync, existsSync } from 'fs'

function spaFallback(): Plugin {
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    closeBundle() {
      const index = path.resolve('dist/index.html')
      if (existsSync(index)) {
        copyFileSync(index, path.resolve('dist/404.html'))
      }
    },
  }
}

// https://vitejs.dev/config/
// BASE_PATH: a sub-path to serve the site from; unset, it is the domain root (tetherly.tools)
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), spaFallback()],
  // pnpm preview serves the production build at http://localhost:4173/
  preview: { port: 4173 },
  resolve: {
    alias: {
      '@': path.resolve(path.resolve(), 'src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run)[\\/]/.test(
              id,
            )
          ) {
            return 'react-vendor'
          }
        },
      },
    },
  },
})
