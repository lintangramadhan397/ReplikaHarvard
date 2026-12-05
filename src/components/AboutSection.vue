<script setup>
const highlights = [
  'Kurikulum liberal arts dengan kelas kecil dan bimbingan fakultas.',
  'Bantuan finansial penuh berbasis kebutuhan untuk mahasiswa sarjana.',
  'Akses ke 79 perpustakaan, museum, dan arsip penelitian.',
]
</script>

<template>
  <section id="about" class="scroll-mt-20 bg-parchment md:scroll-mt-28">
    <div class="grid gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-20">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.35em] text-crimson">About Harvard</p>
        <h2 class="mt-5 font-display text-3xl leading-snug text-ink sm:text-4xl">
          A community built on inquiry,<br class="hidden sm:block" />
          not on certainty.
        </h2>
        <p class="mt-6 max-w-prose text-base leading-relaxed text-slate-600">
          Harvard adalah universitas riset tertua di Amerika Serikat. Selama hampir empat abad,
          kampus ini menjadi tempat bertemunya tradisi akademik dan gagasan baru — dari filsafat
          hingga kecerdasan buatan.
        </p>
        <a
          href="#news"
          class="mt-8 inline-flex items-center gap-2 border-b-2 border-crimson pb-1 text-sm font-semibold text-crimson transition-opacity hover:opacity-70"
        >
          Read our story
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <div class="lg:pt-10">
        <ul class="divide-y divide-slate-300/70 border-y border-slate-300/70">
          <li
            v-for="(item, index) in highlights"
            :key="index"
            class="flex gap-5 py-6"
          >
            <span class="font-display text-xl text-crimson">0{{ index + 1 }}</span>
            <p class="text-sm leading-relaxed text-slate-700">{{ item }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
