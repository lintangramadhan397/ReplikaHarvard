<script setup>
import { ref, watch, computed, onBeforeUnmount } from 'vue'
import { newsUrl, newsStories } from '../data/news'
import SiteLogo from './SiteLogo.vue'

const isOpen = ref(false)
const menuButton = ref(null)
const dialog = ref(null)

const searchOpen = ref(false)
const query = ref('')
const searchButton = ref(null)
const searchInput = ref(null)

const sections = [
  {
    id: 'academics',
    label: 'Academics',
    blurb: 'Belajar di Harvard bisa terjadi untuk setiap jenis pembelajar, di setiap tahap kehidupan.',
    links: ['Degree Programs', 'Professional and Lifelong Learning', 'Harvard Online', 'Harvard Schools'],
  },
  {
    id: 'campus-life',
    label: 'Campus',
    blurb: 'Ruang belajar, laboratorium, dan 400+ organisasi mahasiswa di sepanjang Sungai Charles.',
    links: ['Housing & Residential Life', 'Student Organizations', 'Athletics', 'Museums & Libraries'],
  },
  {
    id: 'research',
    label: 'In Focus',
    blurb: 'Ratusan pusat riset yang menghubungkan laboratorium dengan kebijakan publik.',
    links: ['Research Centers', 'Innovation Labs', 'Faculty Directory', 'Publications'],
  },
  {
    id: 'visit',
    label: 'Visit',
    blurb: 'Tur kampus gratis setiap hari kerja, terbuka untuk umum dan calon mahasiswa.',
    links: ['Plan Your Visit', 'Campus Tours', 'Directions & Parking', 'Virtual Tour'],
  },
  {
    id: 'about',
    label: 'About',
    blurb: 'Sejarah sejak 1636, kepemimpinan, dan nilai yang menjaga Harvard sampai hari ini.',
    links: ['History', 'Leadership', 'Careers', 'Contact Us'],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    blurb: 'Program sarjana, pascasarjana, dan profesional dengan proses seleksi menyeluruh.',
    links: ['First-Year Applicants', 'Transfer Students', 'International Students', 'Financial Aid'],
  },
  {
    id: 'news',
    label: 'News',
    blurb: 'Kabar terbaru dari kampus, riset, dan kehidupan mahasiswa Harvard.',
    links: ['Latest Stories', 'Research News', 'Campus Announcements', 'Media Relations'],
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

// Hasil pencarian: bagian menu dan judul berita yang cocok dengan kata kunci.
const searchResults = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  if (!keyword) return []

  const hit = (text) => text.toLowerCase().includes(keyword)

  const sectionHits = sections
    .filter((section) => [section.label, section.blurb, ...section.links].some(hit))
    .map((section) => ({ label: section.label, href: `#${section.id}`, kind: 'Bagian', external: false }))

  const storyHits = newsStories
    .filter((story) => hit(story.title))
    .map((story) => ({ label: story.title, href: newsUrl, kind: 'Berita', external: true }))

  return [...sectionHits, ...storyHits]
})

function openMenu() {
  closeSearch()
  isOpen.value = true
}

function closeMenu() {
  isOpen.value = false
}

function closeAll() {
  closeSearch()
  closeMenu()
}

function closeSearch() {
  searchOpen.value = false
  query.value = ''
}

// Fokus pindah ke kolom pencarian saat dibuka, kembali ke tombol Search saat ditutup.
watch(
  searchOpen,
  (open) => {
    const target = open ? searchInput.value : searchButton.value
    target?.focus({ preventScroll: true })
  },
  { flush: 'post' },
)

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
  <header class="absolute inset-x-0 top-0 z-50 text-white">
    <div class="flex min-h-[72px] items-stretch justify-between gap-4">
      <!-- Logo + pengumuman -->
      <div class="flex min-w-0 items-center gap-6 px-4 sm:px-6 lg:gap-8 lg:px-10">
        <a href="#top" class="flex items-center gap-3" @click="closeAll">
          <SiteLogo />
        </a>

        <a
          href="#news"
          class="hidden items-center gap-3 text-sm text-white/90 transition-colors hover:text-white md:flex"
        >
          <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true"></span>
          Pelajari langkah hukum kami untuk melindungi mahasiswa dan peneliti
        </a>
      </div>

      <!-- Tombol di kanan: blok gelap terpisah -->
      <div class="flex shrink-0 items-stretch divide-x divide-white/10 text-sm">
        <button
          ref="searchButton"
          type="button"
          class="flex items-center gap-3 bg-[#141414] px-4 transition-colors hover:bg-black sm:px-5 lg:px-6"
          aria-controls="site-search"
          :aria-expanded="searchOpen"
          @click="searchOpen = !searchOpen"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M16.5 16.5L21 21" stroke-linecap="round" />
          </svg>
          <span class="hidden sm:inline">Search</span>
        </button>

        <button
          ref="menuButton"
          type="button"
          class="flex items-center gap-3 bg-[#141414] px-4 transition-colors hover:bg-black sm:px-5 lg:px-6"
          aria-controls="primary-menu"
          :aria-expanded="isOpen"
          @click="openMenu"
        >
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
          Menu
        </button>
      </div>
    </div>

    <!-- Kolom pencarian -->
    <div
      v-if="searchOpen"
      id="site-search"
      class="absolute inset-x-0 top-full border-t border-white/10 bg-[#0b0b0c] px-4 py-4 shadow-2xl sm:inset-x-auto sm:right-0 sm:w-[26rem] sm:px-6"
      @keydown.escape="closeSearch"
    >
      <label for="site-search-input" class="sr-only">Cari bagian menu atau berita</label>
      <input
        id="site-search-input"
        ref="searchInput"
        v-model="query"
        type="search"
        placeholder="Cari bagian atau berita"
        autocomplete="off"
        class="w-full border-b border-white/25 bg-transparent px-1 py-2 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
      />

      <p v-if="!query.trim()" class="mt-3 text-xs text-white/50">
        Ketik nama bagian menu atau judul berita.
      </p>
      <p v-else-if="!searchResults.length" class="mt-3 text-xs text-white/50">
        Tidak ada hasil untuk "{{ query.trim() }}".
      </p>
      <ul v-else class="mt-3 max-h-[60vh] space-y-1 overflow-y-auto">
        <li v-for="result in searchResults" :key="result.kind + result.label">
          <a
            :href="result.href"
            :target="result.external ? '_blank' : undefined"
            :rel="result.external ? 'noopener' : undefined"
            class="flex items-start justify-between gap-4 px-1 py-2 text-sm leading-snug text-white/85 transition-colors hover:bg-white/5 hover:text-white"
            @click="closeSearch"
          >
            <span>{{ result.label }}</span>
            <span class="mt-0.5 shrink-0 text-[10px] uppercase tracking-[0.2em] text-white/40">
              {{ result.kind }}
            </span>
          </a>
        </li>
      </ul>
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
          <a href="#top" class="flex items-center gap-3" @click="closeAll">
            <SiteLogo />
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
              class="flex flex-col gap-1 px-6 pb-8 pt-4 sm:px-10 lg:h-full lg:overflow-y-auto lg:pb-10 lg:pt-10"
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
            <div class="px-6 pb-10 pt-6 sm:px-10 lg:h-full lg:overflow-y-auto lg:py-16 lg:pl-16 lg:pr-12">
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
                  <li v-for="link in activeSection.links" :key="link">
                    <a
                      :href="`#${activeSection.id}`"
                      class="group flex w-fit items-baseline gap-2 text-base font-semibold leading-snug text-white/95 transition-colors hover:text-crimson"
                      @click="closeMenu"
                    >
                      {{ link }}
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
        <div class="shrink-0 border-t border-white/15 px-6 py-3.5 sm:px-10 lg:py-4">
          <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold sm:text-sm lg:gap-x-7">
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
