import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // './' membuat aset tetap benar baik di root (server lokal) maupun di
  // subpath seperti https://<user>.github.io/<repo>/
  base: './',
  plugins: [vue(), tailwindcss()],
})
