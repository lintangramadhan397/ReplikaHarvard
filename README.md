# Harvard Replica

Replika beranda [Harvard University](https://www.harvard.edu/) dalam **satu halaman** (menu bar, isi, footer), dibuat untuk latihan magang dengan **Vue 3 + Vite + Tailwind CSS v4**.

Tujuannya berlatih tiga hal: memecah halaman jadi komponen SFC, styling penuh dengan utility Tailwind (tanpa CSS komponen), dan merancang navigasi/CTA satu halaman yang jujur — setiap label link sesuai dengan tujuannya (section, email, telepon, atau situs luar).

## Tampilan

Hasil build pada lebar desktop, dari menu bar sampai footer:

![Beranda Harvard Replica pada lebar desktop: hero bergambar, strip statistik, kartu Start here, section about dan news, lalu footer](docs/screenshots/review-desktop.png)

## Stack

| Bagian | Dipakai |
| --- | --- |
| Framework | Vue 3 (`<script setup>`) |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` (tanpa `tailwind.config.js`) |
| Font | Georgia / Times New Roman sebagai `font-display` |

Tidak ada router, tidak ada state global, tidak ada backend. Seluruh konten statis dan disimpan sebagai array `const` di dalam komponennya masing-masing.

## Buka satu klik (tanpa terminal)

Klik dua kali **`Buka di Chrome.bat`** di folder project.

Script itu:

1. memeriksa Node.js dan memasang dependency kalau `node_modules/` belum ada (sekali saja);
2. menjalankan `npm run build` hanya kalau `dist/` belum ada atau source-nya lebih baru;
3. menyalakan server statis kecil tanpa dependency tambahan di `http://127.0.0.1:4173/`;
4. membuka Chrome otomatis ke alamat itu.

Tutup jendela hitamnya (atau `Ctrl+C`) untuk mematikan server. Kalau Chrome tidak ada di lokasi standar, browser default yang dibuka. Logika yang sama bisa dijalankan manual: `node scripts/open-local.mjs`.

## Link online

Versi statis dari `dist/` diterbitkan lewat **GitHub Pages**, jadi bisa dibuka tanpa install apa pun:

- **https://lintangramadhan397.github.io/ReplikaHarvard/** — bagikan link ini ke pembimbing.

Aktifkan sekali di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Setelah itu setiap `git push` ke `main` otomatis build dan menerbitkan ulang (workflow ada di `.github/workflows/deploy-pages.yml`).

Menerbitkan manual tanpa GitHub Pages juga bisa: jalankan `npm run build`, lalu unggah isi folder `dist/` ke hosting statis apa pun.

## Menjalankan

```bash
npm install
```

Build produksi lalu jalankan preview:

```bash
npm run build
npx vite preview --host 127.0.0.1 --port 4173
```

Buka `http://127.0.0.1:4173/` di browser. Gunakan `--host 127.0.0.1` supaya tidak memicu prompt Windows Firewall.

Build saja (tanpa server):

```bash
npm run build      # hasil di dist/
```

Mematikan server preview: `taskkill //PID <pid> //T //F` (Windows) atau `Ctrl+C` di terminal tempat perintahnya jalan.

### Catatan blocker: `npm run dev` tidak jalan di komputer ini

`npm run dev` gagal dengan:

```
Error: Cannot find native binding
... node_modules/@rolldown/binding-win32-x64-msvc/rolldown-binding.win32-x64-msvc.node
An Application Control policy has blocked this file
```

Penyebabnya kebijakan **Application Control / WDAC** di Windows yang memblokir native binding Rolldown milik Vite 8 — bukan masalah pada kode project, dan bukan sesuatu yang diperbaiki dengan mengubah source. Karena `vite build` dan `vite preview` tidak memuat binding tersebut, pengembangan dan verifikasi dilakukan lewat build produksi + `vite preview` seperti di atas. Di mesin lain yang tidak punya kebijakan ini, `npm run dev` berjalan normal.

> Catatan: kalau `npm run dev` sudah berjalan di mesin Anda, boleh dipakai — script-nya masih ada di `package.json`.

## Struktur

```
index.html               cangkang halaman: <div id="app">, title, meta description
src/main.js              createApp(App).mount('#app')
src/style.css            @import "tailwindcss" + token @theme + scroll-behavior
src/App.vue              susunan halaman: <div id="top"> -> Navbar -> main -> SiteFooter
src/components/
  Navbar.vue             header sticky: logo, tombol Apply, tombol Menu + panel 7 link
  HeroSection.vue        hero bergambar, 2 CTA, strip 4 statistik
  QuickLinks.vue         grid 4 kartu "Start here"
  AboutSection.vue       section #about: narasi + 3 highlight
  NewsSection.vue        section #news: 3 kartu berita
  SiteFooter.vue         band CTA #visit, brand + alamat + telepon, 4 kolom link, baris legal
public/images/           foto hero dan berita
public/favicon.svg
docs/screenshots/        tangkapan layar hasil verifikasi visual
```

### Token desain

Warna brand dan font didefinisikan sekali di `src/style.css` lewat `@theme`, sehingga Tailwind menghasilkan utility seperti `bg-crimson`, `text-ink`, `border-crimson`, `hover:bg-crimson-dark`, dan `font-display`:

```css
@theme {
  --color-crimson: #a51c30;
  --color-crimson-dark: #7f1424;
  --color-ink: #1f2328;
  --color-parchment: #f7f4ef;
  --font-display: Georgia, "Times New Roman", serif;
}
```

Aturan CSS non-utility hanya tiga: blok `@theme`, `body` (warna dasar + antialiasing), dan `html { scroll-behavior: smooth }`.

## Navigasi satu halaman

- Section diberi `id`: `#about`, `#news`, `#visit`, ditambah empat kartu di `QuickLinks.vue` yang menyediakan `#admissions`, `#academics`, `#research`, dan `#campus-life`.
- Header sticky setinggi 109px (desktop) / 77px (mobile), jadi setiap target memakai `scroll-mt-20 md:scroll-mt-28` (80px / 112px) supaya judul section tidak tertutup header.
- `id="top"` dipasang di wrapper `App.vue`, bukan di hero: hero sudah mulai 109px dari atas karena header sticky, sehingga anchor di hero akan mendarat terlalu bawah.
- Tujuan link dibedakan sesuai aksinya:
  - section: `#about`, `#news`, `#visit`, dan empat anchor kartu;
  - email: `mailto:` pada tombol Apply, "Email admissions", "Book a visit", Careers, Contact Us;
  - telepon: `tel:+16174951000` di footer;
  - situs luar: berita ke `https://news.harvard.edu/gazette/` dengan `target="_blank" rel="noopener"`.
- Di `QuickLinks.vue` kartu berupa `<div>` (penampung `id` untuk anchor) dan hanya baris CTA-nya yang `<a>`, supaya klik di area kartu tidak tiba-tiba membuka klien email.

## Batasan yang diketahui

- Satu halaman, tanpa router: link yang secara alami butuh halaman detail diarahkan ke section terdekat, email, atau situs berita resmi. Beberapa link dalam satu kolom footer masih berbagi target yang sama (mis. "First-Year" dan "Transfer" sama-sama ke `#admissions`).
- Alamat email di `admissions@`, `visit@`, `careers@`, `info@harvard.edu` adalah placeholder latihan, bukan alamat resmi.
- `index.html` memakai `lang="en"` sementara isi halaman campuran Indonesia dan Inggris.
- Gambar di `public/images/` adalah aset latihan, bukan foto resmi Harvard.

## Verifikasi yang sudah dilakukan

- `npm run build` lolos (Vue 3 + Vite 8, ±79 kB JS / ±27 kB CSS sebelum gzip).
- Pemeriksaan di DOM hasil build (`vite preview`): semua `href="#..."` punya target, tidak ada `id` duplikat, empat kartu QuickLinks memakai CTA dan tujuan yang sesuai, dan tidak ada halaman yang menautkan ke dirinya sendiri.
- Jarak aman anchor diukur dari `scrollMarginTop` efektif dibanding tinggi header sticky (selisih 3px di kedua breakpoint).

### Ukuran gambar

Gambar dikompres ulang ke WebP. Hero dipertahankan pada lebar aslinya (1392 px) karena tampil selebar layar; foto berita diturunkan ke lebar 900 px karena di layar hanya tampil ±400 px:

| Berkas | Sebelum | Sesudah |
| --- | --- | --- |
| `campus-hero.webp` (dulu `.jpg`, 1392×752) | 236 KB | 188 KB (1392×752) |
| `news-research.webp` | 113 KB | 49 KB (900×669) |
| `news-library.webp` | 171 KB | 77 KB (900×669) |
| `news-commencement.webp` | 153 KB | 75 KB (900×669) |
| **Total** | **673 KB** | **389 KB (−42%)** |

Tiga foto berita juga memakai `loading="lazy"` dan `decoding="async"`, sedangkan hero sengaja dimuat langsung karena elemen terbesar di layar pertama (LCP). Hero tidak diturunkan ke 1200 px: di layar 1440–1920 px gambar itu melebar penuh, sehingga lebar asli 1392 px lebih tajam dan 1200 px akan diperbesar oleh peramban.

## Lisensi

Kode di repo ini memakai lisensi **MIT** (lihat berkas [`LICENSE`](LICENSE)).

Lisensi itu hanya berlaku untuk kode. Gambar di `public/images/`, `public/favicon.svg`, `public/og-image.jpg`, dan `docs/screenshots/` adalah aset latihan — bukan foto, logo, atau materi resmi Harvard University.
