<script setup>
// BASE_URL ('./') menjaga path tetap benar di root maupun di subpath hosting statis.
const heroImage = `${import.meta.env.BASE_URL}images/campus-hero.jpg`
</script>

<template>
  <section class="relative isolate overflow-hidden">
    <img
      :src="heroImage"
      alt="Gedung universitas bergaya kolonial dengan halaman berumput di musim gugur"
      class="absolute inset-0 -z-10 h-full w-full object-cover"
    />
    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/25"></div>

    <div class="flex min-h-[560px] flex-col justify-center px-6 py-24 lg:min-h-[640px]">
      <p class="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
        Cambridge, Massachusetts
      </p>

      <h1 class="mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
        Veritas.<br />
        Knowledge for a changing world.
      </h1>

      <p class="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
        Sejak 1636, Harvard mendidik generasi pemimpin, peneliti, dan pemikir yang
        membawa gagasan dari ruang kelas ke dunia nyata.
      </p>

      <div class="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="#admissions"
          class="bg-crimson px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-dark"
        >
          Explore admissions
        </a>
        <a
          href="#about"
          class="border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
        >
          About the University
        </a>
      </div>
    </div>

    <!-- Stat strip -->
    <div class="border-t border-white/15 bg-black/40 backdrop-blur">
      <dl class="grid grid-cols-2 divide-white/10 px-6 sm:grid-cols-4 sm:divide-x">
        <div class="px-2 py-6 text-center sm:px-4">
          <dt class="text-[11px] uppercase tracking-[0.2em] text-white/55">Founded</dt>
          <dd class="mt-1 font-display text-2xl text-white">1636</dd>
        </div>
        <div class="px-2 py-6 text-center sm:px-4">
          <dt class="text-[11px] uppercase tracking-[0.2em] text-white/55">Students</dt>
          <dd class="mt-1 font-display text-2xl text-white">21,000+</dd>
        </div>
        <div class="px-2 py-6 text-center sm:px-4">
          <dt class="text-[11px] uppercase tracking-[0.2em] text-white/55">Faculty</dt>
          <dd class="mt-1 font-display text-2xl text-white">2,400</dd>
        </div>
        <div class="px-2 py-6 text-center sm:px-4">
          <dt class="text-[11px] uppercase tracking-[0.2em] text-white/55">Schools</dt>
          <dd class="mt-1 font-display text-2xl text-white">13</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
