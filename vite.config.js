import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Satu sumber untuk URL publik (og:url dan og:image). Di GitHub Actions,
// GITHUB_REPOSITORY berisi "owner/repo", jadi ganti nama repo atau pemilik
// tidak perlu mengedit index.html maupun berkas ini.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? 'lintangramadhan397/ReplikaHarvard').split('/')
const siteUrl = `https://${owner.toLowerCase()}.github.io/${repo}/`

/** Ganti placeholder __SITE_URL__ di index.html saat build. */
const siteUrlPlugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
}

export default defineConfig({
  // './' supaya aset benar di root lokal maupun di subpath GitHub Pages
  base: './',
  plugins: [vue(), tailwindcss(), siteUrlPlugin],
})
