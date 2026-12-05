// Buka project ini di Chrome tanpa terminal manual.
// - build ulang hanya kalau dist/ belum ada atau source lebih baru
// - jalankan server statis kecil (tanpa dependency tambahan)
// - buka Chrome ke alamat lokal tersebut

import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat, readdir, mkdtemp, writeFile } from 'node:fs/promises'
import { spawn, spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

async function mtime(p) {
  try {
    return (await stat(p)).mtimeMs
  } catch {
    return 0
  }
}

async function newestMtime(dir) {
  let newest = 0
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    newest = Math.max(newest, entry.isDirectory() ? await newestMtime(full) : await mtime(full))
  }
  return newest
}

async function needsBuild() {
  const built = await mtime(path.join(dist, 'index.html'))
  if (!built) return true
  const sources = [
    await mtime(path.join(root, 'index.html')),
    await mtime(path.join(root, 'package.json')),
    await mtime(path.join(root, 'vite.config.js')),
    await newestMtime(path.join(root, 'src')),
    await newestMtime(path.join(root, 'public')),
  ]
  return sources.some((t) => t > built)
}

if (await needsBuild()) {
  console.log('Menyiapkan build (npm run build)...')
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
  const build = spawnSync(npm, ['run', 'build'], {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (build.status !== 0) {
    console.error('\nBuild gagal. Periksa pesan di atas.')
    process.exit(build.status ?? 1)
  }
}

const server = createServer(async (req, res) => {
  try {
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    if (pathname.endsWith('/')) pathname += 'index.html'
    let file = path.join(dist, pathname)
    if (!file.startsWith(dist)) {
      res.writeHead(403).end('Forbidden')
      return
    }
    let info = await stat(file).catch(() => null)
    if (!info?.isFile()) {
      file = path.join(dist, 'index.html')
      info = await stat(file).catch(() => null)
    }
    if (!info) {
      res.writeHead(404).end('Not found')
      return
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
    })
    createReadStream(file).pipe(res)
  } catch (err) {
    res.writeHead(500).end(String(err))
  }
})

function openChrome(url) {
  if (process.platform === 'win32') {
    const candidates = [
      path.join(process.env.PROGRAMFILES ?? '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(process.env['PROGRAMFILES(X86)'] ?? '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(process.env.LOCALAPPDATA ?? '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    ]
    for (const chrome of candidates) {
      const probe = spawnSync('cmd', ['/c', 'if exist', `"${chrome}"`, '(echo ok)'], { encoding: 'utf8' })
      if (probe.stdout?.includes('ok')) {
        spawn(chrome, ['--new-window', url], { detached: true, stdio: 'ignore' }).unref()
        return true
      }
    }
    spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref()
    return false
  }
  spawn(process.platform === 'darwin' ? 'open' : 'xdg-open', [url], { detached: true, stdio: 'ignore' }).unref()
  return true
}

const PORT = Number(process.env.PORT) || 4173

server.on('error', async (err) => {
  if (err.code === 'EADDRINUSE') {
    const url = `http://127.0.0.1:${PORT}/`
    console.log(`\nPort ${PORT} sudah dipakai. Mencoba membuka ${url} di Chrome...`)
    openChrome(url)
    process.exit(0)
  }
  throw err
})

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${PORT}/`
  if (process.env.NO_OPEN === '1') {
    console.log(`\nProject berjalan di ${url}`)
    return
  }
  const usedChrome = openChrome(url)
  console.log(`\nProject berjalan di ${url}`)
  console.log(usedChrome ? 'Chrome dibuka otomatis.' : 'Browser default dibuka (Chrome tidak ditemukan di lokasi standar).')
  console.log('Tutup jendela ini (atau tekan Ctrl+C) untuk mematikan server.')
})
