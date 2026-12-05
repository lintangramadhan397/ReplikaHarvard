<script setup>
const footerColumns = [
  {
    title: 'Academics',
    links: [
      { label: 'Undergraduate', href: '#academics' },
      { label: 'Graduate & Professional', href: '#academics' },
      { label: 'Online Learning', href: '#academics' },
      { label: 'Libraries', href: '#about' },
    ],
  },
  {
    title: 'Admissions',
    links: [
      { label: 'First-Year', href: '#admissions' },
      { label: 'Transfer', href: '#admissions' },
      { label: 'International', href: '#admissions' },
      { label: 'Financial Aid', href: '#about' },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'Centers & Institutes', href: '#research' },
      { label: 'Faculty Directory', href: '#research' },
      { label: 'Innovation Labs', href: '#research' },
      { label: 'Publications', href: '#news' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'History', href: '#about' },
      { label: 'Leadership', href: '#about' },
      { label: 'Careers', href: 'mailto:careers@harvard.edu' },
      { label: 'Contact Us', href: 'mailto:info@harvard.edu' },
    ],
  },
]
</script>

<template>
  <footer class="bg-ink text-white">
    <!-- CTA band -->
    <section id="visit" class="scroll-mt-20 bg-crimson md:scroll-mt-28">
      <div
        class="flex flex-col gap-6 px-6 py-14 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 class="font-display text-2xl sm:text-3xl">Come see the campus for yourself.</h2>
          <p class="mt-2 text-sm text-white/80">
            Tur mahasiswa tersedia setiap hari kerja, gratis dan terbuka untuk umum.
          </p>
        </div>
        <a
          href="mailto:visit@harvard.edu"
          class="inline-flex shrink-0 items-center justify-center bg-white px-7 py-3.5 text-sm font-semibold text-crimson transition-colors hover:bg-parchment"
        >
          Book a visit
        </a>
      </div>
    </section>

    <!-- Link columns -->
    <div class="px-6 py-16">
      <div class="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
        <div>
          <div class="flex items-center gap-3">
            <span
              class="grid h-11 w-11 place-items-center bg-crimson font-display text-2xl font-bold text-white"
            >
              H
            </span>
            <span class="leading-none">
              <span class="block font-display text-xl font-bold tracking-[0.2em]">HARVARD</span>
              <span class="mt-1 block text-[10px] uppercase tracking-[0.35em] text-white/50">
                University
              </span>
            </span>
          </div>
          <p class="mt-5 text-sm leading-relaxed text-white/60">
            Massachusetts Hall<br />
            Cambridge, MA 02138<br />
            United States
          </p>
          <p class="mt-5 text-sm text-white/60">
            <a href="tel:+16174951000" class="transition-colors hover:text-white">+1 617 495 1000</a>
          </p>
        </div>

        <div class="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div v-for="column in footerColumns" :key="column.title">
            <h3 class="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              {{ column.title }}
            </h3>
            <ul class="mt-4 space-y-2.5">
              <li v-for="link in column.links" :key="link.label">
                <a
                  :href="link.href"
                  class="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom row -->
    <div class="border-t border-white/10">
      <div
        class="flex flex-col gap-4 px-6 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>&copy; 2026 President and Fellows of Harvard College. Replica untuk latihan.</p>
        <ul class="flex flex-wrap items-center gap-5">
          <li><a href="#top" class="transition-colors hover:text-white">Privacy</a></li>
          <li><a href="#top" class="transition-colors hover:text-white">Accessibility</a></li>
          <li><a href="#top" class="transition-colors hover:text-white">Terms</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
