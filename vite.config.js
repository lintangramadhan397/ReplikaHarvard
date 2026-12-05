import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // './' supaya aset benar di root lokal maupun di subpath GitHub Pages
  base: './',
  plugins: [vue(), tailwindcss()],
})
