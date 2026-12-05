<script setup>
import { ref, watch } from 'vue'

const isOpen = ref(false)
const menuButton = ref(null)
const menuPanel = ref(null)

const menuLinks = [
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Research', href: '#research' },
  { label: 'Campus Life', href: '#campus-life' },
  { label: 'News', href: '#news' },
  { label: 'Visit', href: '#visit' },
]

function closeMenu() {
  isOpen.value = false
}

// Pindahkan fokus ke link pertama panel saat dibuka, kembalikan ke tombol saat ditutup.
// flush: 'post' menjalankan ini setelah DOM selesai diperbarui, jadi panel sudah ada saat dibuka.
watch(
  isOpen,
  (open) => {
    const target = open ? menuPanel.value?.querySelector('a') : menuButton.value
    target?.focus({ preventScroll: true })
  },
  { flush: 'post' },
)

// Tab / Shift+Tab berputar di dalam panel saja.
function trapFocus(event) {
  const links = menuPanel.value.querySelectorAll('a')
  const first = links[0]
  const last = links[links.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <header class="sticky top-0 z-50 shadow-sm" @keydown.escape="closeMenu">
    <!-- Utility bar -->
    <div class="hidden bg-ink px-6 py-2 text-center text-xs tracking-wide text-white/50 md:block">
      Cambridge, Massachusetts &middot; Established 1636
    </div>

    <!-- Main bar -->
    <div class="relative z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div class="flex items-center justify-between gap-6 px-6 py-4">
        <a href="#top" class="flex items-center gap-3" @click="closeMenu">
          <span
            class="grid h-11 w-11 place-items-center bg-crimson font-display text-2xl font-bold text-white"
          >
            H
          </span>
          <span class="leading-none">
            <span class="block font-display text-xl font-bold tracking-[0.2em] text-ink">
              HARVARD
            </span>
            <span class="mt-1 block text-[10px] font-medium uppercase tracking-[0.35em] text-slate-500">
              University
            </span>
          </span>
        </a>

        <div class="flex items-center gap-3">
          <a
            href="mailto:admissions@harvard.edu"
            class="hidden bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-dark sm:block"
            @click="closeMenu"
          >
            Apply
          </a>

          <button
            ref="menuButton"
            type="button"
            class="flex items-center gap-2 border border-slate-300 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-crimson hover:text-crimson"
            aria-controls="primary-menu"
            :aria-expanded="isOpen"
            @click="isOpen = !isOpen"
          >
            <span class="uppercase tracking-[0.15em]">Menu</span>
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path v-if="!isOpen" d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
              <path v-else d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <template v-if="isOpen">
      <!-- Click-away layer -->
      <div class="fixed inset-0 z-20" aria-hidden="true" @click="closeMenu"></div>

      <!-- Menu panel -->
      <nav
        ref="menuPanel"
        id="primary-menu"
        class="absolute right-6 top-full z-40 max-h-[calc(100dvh-5rem)] w-64 overflow-y-auto overscroll-contain border border-slate-200 bg-white shadow-xl md:max-h-[calc(100dvh-7rem)]"
        aria-label="Primary"
        @keydown.tab="trapFocus"
      >
        <ul class="divide-y divide-slate-100">
          <li v-for="link in menuLinks" :key="link.label">
            <a
              :href="link.href"
              class="block px-6 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-parchment hover:text-crimson focus-visible:bg-parchment focus-visible:text-crimson"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>
    </template>
  </header>
</template>
