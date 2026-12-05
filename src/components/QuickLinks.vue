<script setup>
const cards = [
  {
    id: 'admissions',
    title: 'Admissions',
    description: 'Program sarjana, pascasarjana, dan profesional dengan proses seleksi menyeluruh.',
    href: 'mailto:admissions@harvard.edu',
    cta: 'Email admissions',
  },
  {
    id: 'academics',
    title: 'Academics',
    description: 'Lebih dari 3.700 mata kuliah di 13 fakultas dan sekolah.',
    href: '#about',
    cta: 'Learn more',
  },
  {
    id: 'research',
    title: 'Research',
    description: 'Ratusan pusat riset yang menghubungkan laboratorium dengan kebijakan publik.',
    href: '#news',
    cta: 'Learn more',
  },
  {
    id: 'campus-life',
    title: 'Campus Life',
    description: 'Rumah bagi 400+ organisasi mahasiswa di sepanjang Sungai Charles.',
    href: '#visit',
    cta: 'Learn more',
  },
]
</script>

<template>
  <section class="bg-white">
    <div class="px-6 py-16 lg:py-20">
      <div class="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <h2 class="font-display text-2xl text-ink sm:text-3xl">Start here</h2>
        <p class="max-w-md text-sm text-slate-500">
          Empat pintu masuk utama untuk mengenal Harvard.
        </p>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="card in cards"
          :key="card.id"
          :id="card.id"
          class="group flex scroll-mt-20 flex-col border border-slate-200 bg-white p-6 transition-colors hover:border-crimson md:scroll-mt-28"
        >
          <span class="font-display text-lg font-semibold text-crimson">{{ card.title }}</span>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
            {{ card.description }}
          </p>
          <a
            :href="card.href"
            class="mt-6 inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 transition-colors group-hover:text-crimson"
          >
            {{ card.cta }}
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
