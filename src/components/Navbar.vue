<script setup>
import { ref, watch, computed, onBeforeUnmount } from 'vue'

const isOpen = ref(false)
const menuButton = ref(null)
const dialog = ref(null)

const sections = [
  {
    id: 'academics',
    label: 'Academics',
    blurb: 'Belajar di Harvard bisa terjadi untuk setiap jenis pembelajar, di setiap tahap kehidupan.',
    links: [
      { label: 'Degree Programs', href: '#academics' },
      { label: 'Professional and Lifelong Learning', href: '#academics' },
      { label: 'Harvard Online', href: '#academics' },
      { label: 'Harvard Schools', href: '#academics' },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus',
    blurb: 'Ruang belajar, laboratorium, dan 400+ organisasi mahasiswa di sepanjang Sungai Charles.',
    links: [
      { label: 'Housing & Residential Life', href: '#campus-life' },
      { label: 'Student Organizations', href: '#campus-life' },
      { label: 'Athletics', href: '#campus-life' },
      { label: 'Museums & Libraries', href: '#campus-life' },
    ],
  },
  {
    id: 'research',
    label: 'In Focus',
    blurb: 'Ratusan pusat riset yang menghubungkan laboratorium dengan kebijakan publik.',
    links: [
      { label: 'Research Centers', href: '#research' },
      { label: 'Innovation Labs', href: '#research' },
      { label: 'Faculty Directory', href: '#research' },
      { label: 'Publications', href: '#news' },
    ],
  },
  {
    id: 'visit',
    label: 'Visit',
    blurb: 'Tur kampus gratis setiap hari kerja, terbuka untuk umum dan calon mahasiswa.',
    links: [
      { label: 'Plan Your Visit', href: '#visit' },
      { label: 'Campus Tours', href: '#visit' },
      { label: 'Directions & Parking', href: '#visit' },
      { label: 'Virtual Tour', href: '#visit' },
    ],
  },
  {
    id: 'about',
    label: 'About',
    blurb: 'Sejarah sejak 1636, kepemimpinan, dan nilai yang menjaga Harvard sampai hari ini.',
    links: [
      { label: 'History', href: '#about' },
      { label: 'Leadership', href: '#about' },
      { label: 'Careers', href: '#about' },
      { label: 'Contact Us', href: '#about' },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    blurb: 'Program sarjana, pascasarjana, dan profesional dengan proses seleksi menyeluruh.',
    links: [
      { label: 'First-Year Applicants', href: '#admissions' },
      { label: 'Transfer Students', href: '#admissions' },
      { label: 'International Students', href: '#admissions' },
      { label: 'Financial Aid', href: '#admissions' },
    ],
  },
  {
    id: 'news',
    label: 'News',
    blurb: 'Kabar terbaru dari kampus, riset, dan kehidupan mahasiswa Harvard.',
    links: [
      { label: 'Latest Stories', href: '#news' },
      { label: 'Research News', href: '#news' },
      { label: 'Campus Announcements', href: '#news' },
      { label: 'Media Relations', href: '#news' },
    ],
  },
]

const quickLinks = [
  { label: 'A to Z index', href: '#about' },
  { label: 'Find a person', href: '#about' },
  { label: 'Events', href: '#news' },
  { label: 'Media Relations', href: '#news' },
  { label: 'Alumni', href: '#about' },
  { label: 'Give Now', href: '#visit' },
  { label: 'Emergency', href: '#visit' },
]

const activeId = ref(sections[0].id)
const activeSection = computed(() => sections.find((section) => section.id === activeId.value))

function closeMenu() {
  isOpen.value = false
}

// Satu tempat untuk semua efek samping saat menu dibuka atau ditutup:
// kunci gulir halaman, lalu pindahkan fokus ke panel atau kembali ke tombol Menu.
watch(
  isOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
    const target = open
      ? dialog.value?.querySelector('[data-menu-first]')
      : menuButton.value
    target?.focus({ preventScroll: true })
  },
  { flush: 'post' },
)

// Tab / Shift+Tab berputar di dalam panel saja.
function trapFocus(event) {
  const items = dialog.value?.querySelectorAll('a[href], button:not([disabled])')
  if (!items?.length) return

  const first = items[0]
  const last = items[items.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="sticky top-0 z-50 shadow-sm">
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
            @click="isOpen = true"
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
              <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Menu layar penuh -->
    <Transition name="mega">
      <div
        v-if="isOpen"
        id="primary-menu"
        ref="dialog"
        class="fixed inset-0 z-[60] flex flex-col bg-[#0b0b0c] text-white"
        role="dialog"
        aria-modal="true"
        aria-label="Menu utama"
        @keydown.escape="closeMenu"
        @keydown.tab="trapFocus"
      >
        <!-- Bar atas -->
        <div class="flex shrink-0 items-center justify-between gap-6 px-6 py-5 sm:px-10">
          <a href="#top" class="flex items-center gap-3" @click="closeMenu">
            <span
              class="grid h-10 w-10 place-items-center bg-crimson font-display text-xl font-bold text-white"
            >
              H
            </span>
            <span class="leading-none">
              <span class="block font-display text-lg font-bold tracking-[0.2em]">HARVARD</span>
              <span class="mt-1 block text-[10px] uppercase tracking-[0.35em] text-white/50">
                University
              </span>
            </span>
          </a>

          <button
            type="button"
            data-menu-first
            class="group flex items-center gap-3 text-sm font-semibold text-white/85 transition-colors hover:text-white"
            @click="closeMenu"
          >
            Close
            <span
              class="grid h-9 w-9 place-items-center rounded-full border border-white/30 transition-colors group-hover:border-white"
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
              </svg>
            </span>
          </button>
        </div>

        <!-- Isi: kolom kiri + kolom kanan -->
        <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:overflow-hidden">
          <div class="grid h-full lg:grid-cols-[minmax(0,0.38fr)_1px_minmax(0,1fr)]">
            <!-- Daftar bagian -->
            <nav
              class="flex flex-col gap-1 px-6 pb-10 pt-4 sm:px-10 lg:h-full lg:overflow-y-auto lg:pt-10"
              aria-label="Bagian"
            >
              <button
                v-for="section in sections"
                :key="section.id"
                type="button"
                class="mega-item w-fit text-left font-display text-[clamp(2.1rem,4.4vw,3.9rem)] leading-[1.15]"
                :aria-current="section.id === activeId ? 'true' : null"
                @click="activeId = section.id"
                @mouseenter="activeId = section.id"
                @focus="activeId = section.id"
              >
                <span>{{ section.label }}</span>
              </button>
            </nav>

            <!-- Garis pemisah -->
            <div class="hidden bg-white/15 lg:block" aria-hidden="true"></div>

            <!-- Detail bagian aktif -->
            <div class="px-6 pb-12 pt-8 sm:px-10 lg:h-full lg:overflow-y-auto lg:py-16 lg:pl-16 lg:pr-12">
              <div :key="activeSection.id" class="menu-detail max-w-xl">
                <a
                  :href="`#${activeSection.id}`"
                  class="group inline-flex items-center gap-3 text-lg font-semibold text-white"
                  @click="closeMenu"
                >
                  {{ activeSection.label }}
                  <svg
                    class="h-4 w-4 text-white/60 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </a>

                <p class="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                  {{ activeSection.blurb }}
                </p>

                <ul class="mt-8 space-y-4 sm:mt-10">
                  <li v-for="link in activeSection.links" :key="link.label">
                    <a
                      :href="link.href"
                      class="group flex w-fit items-baseline gap-2 text-base font-semibold leading-snug text-white/95 transition-colors hover:text-crimson"
                      @click="closeMenu"
                    >
                      {{ link.label }}
                      <svg
                        class="h-3.5 w-3.5 shrink-0 self-center text-white/50 transition-transform duration-300 group-hover:translate-x-1"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        aria-hidden="true"
                      >
                        <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Bar bawah -->
        <div class="shrink-0 border-t border-white/15 px-6 py-4 sm:px-10">
          <div class="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-semibold">
            <span class="flex items-center gap-2 text-white/45">
              Quick Links
              <svg
                class="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <a
              v-for="link in quickLinks"
              :key="link.label"
              :href="link.href"
              class="text-white/90 transition-colors hover:text-crimson"
              @click="closeMenu"
            >
              {{ link.label }}
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
/* Butir menu: putih bergaris bawah saat aktif, redup saat tidak. */
.mega-item {
  color: rgb(255 255 255 / 0.35);
  transition: color 0.3s ease;
}

.mega-item:hover {
  color: rgb(255 255 255 / 0.7);
}

.mega-item span {
  border-bottom: 2px solid transparent;
  padding-bottom: 0.25rem;
}

.mega-item[aria-current='true'],
.mega-item[aria-current='true']:hover {
  color: #fff;
}

.mega-item[aria-current='true'] span {
  border-bottom-color: #fff;
}

/* Panel muncul: redup lalu naik sedikit. */
.mega-enter-active,
.mega-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.mega-enter-from,
.mega-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* Butir menu masuk bergiliran dari bawah. */
.mega-enter-active .mega-item {
  animation: mega-item-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.mega-enter-active .mega-item:nth-child(2) {
  animation-delay: 0.1s;
}
.mega-enter-active .mega-item:nth-child(3) {
  animation-delay: 0.15s;
}
.mega-enter-active .mega-item:nth-child(4) {
  animation-delay: 0.2s;
}
.mega-enter-active .mega-item:nth-child(5) {
  animation-delay: 0.25s;
}
.mega-enter-active .mega-item:nth-child(6) {
  animation-delay: 0.3s;
}
.mega-enter-active .mega-item:nth-child(7) {
  animation-delay: 0.35s;
}

@keyframes mega-item-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Isi kolom kanan berganti dengan animasi masuk singkat. */
.menu-detail {
  animation: detail-in 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes detail-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mega-enter-active,
  .mega-leave-active,
  .mega-enter-active .mega-item,
  .menu-detail {
    transition: none;
    animation: none;
  }

  .mega-enter-from,
  .mega-leave-to {
    transform: none;
  }
}
</style>
