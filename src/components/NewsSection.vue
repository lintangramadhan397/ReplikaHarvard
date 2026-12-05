<script setup>
// Tidak ada halaman artikel di proyek satu halaman ini, jadi berita mengarah ke situs berita resmi.
const newsUrl = 'https://news.harvard.edu/gazette/'

// BASE_URL ('./') menjaga path tetap benar di root maupun di subpath hosting statis.
const base = import.meta.env.BASE_URL

const stories = [
  {
    category: 'Research',
    date: '28 Nov 2026',
    title: 'Laboratorium baru memetakan dampak perubahan iklim pada kota pesisir',
    image: `${base}images/news-research.jpg`,
    alt: 'Mahasiswa dan dosen bekerja di laboratorium riset yang terang',
  },
  {
    category: 'Campus',
    date: '21 Nov 2026',
    title: 'Renovasi reading room perpustakaan utama dibuka untuk mahasiswa',
    image: `${base}images/news-library.jpg`,
    alt: 'Ruang baca perpustakaan dengan jendela melengkung dan meja kayu panjang',
  },
  {
    category: 'Community',
    date: '14 Nov 2026',
    title: 'Upacara kelulusan musim gugur meluluskan 1.800 mahasiswa',
    image: `${base}images/news-commencement.jpg`,
    alt: 'Mahasiswa berjas toga melempar topi kelulusan ke udara',
  },
]
</script>

<template>
  <section id="news" class="scroll-mt-20 bg-white md:scroll-mt-28">
    <div class="px-6 py-20">
      <div class="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.35em] text-crimson">News</p>
          <h2 class="mt-4 font-display text-3xl text-ink sm:text-4xl">Stories from campus</h2>
        </div>
        <a
          :href="newsUrl"
          target="_blank"
          rel="noopener"
          class="text-sm font-semibold text-slate-500 transition-colors hover:text-crimson"
        >
          All news &rarr;
        </a>
      </div>

      <div class="mt-10 grid gap-10 md:grid-cols-3">
        <article v-for="story in stories" :key="story.title" class="group flex flex-col">
          <a :href="newsUrl" target="_blank" rel="noopener" class="overflow-hidden">
            <img
              :src="story.image"
              :alt="story.alt"
              class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>

          <div class="mt-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span class="text-crimson">{{ story.category }}</span>
            <span class="text-slate-300" aria-hidden="true">|</span>
            <span class="text-slate-400">{{ story.date }}</span>
          </div>

          <h3 class="mt-3 font-display text-xl leading-snug text-ink">
            <a :href="newsUrl" target="_blank" rel="noopener" class="transition-colors hover:text-crimson">
              {{ story.title }}
            </a>
          </h3>

          <a
            :href="newsUrl"
            target="_blank"
            rel="noopener"
            class="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 transition-colors hover:text-crimson"
          >
            Read story
            <span aria-hidden="true">&rarr;</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
