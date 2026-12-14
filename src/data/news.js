// Tidak ada halaman artikel di proyek satu halaman ini, jadi berita mengarah ke situs berita resmi.
export const newsUrl = 'https://news.harvard.edu/gazette/'

const base = import.meta.env.BASE_URL

export const newsStories = [
  {
    category: 'Research',
    date: '28 Nov 2026',
    title: 'Laboratorium baru memetakan dampak perubahan iklim pada kota pesisir',
    image: `${base}images/news-research.webp`,
    alt: 'Mahasiswa dan dosen bekerja di laboratorium riset yang terang',
  },
  {
    category: 'Campus',
    date: '21 Nov 2026',
    title: 'Renovasi reading room perpustakaan utama dibuka untuk mahasiswa',
    image: `${base}images/news-library.webp`,
    alt: 'Ruang baca perpustakaan dengan jendela melengkung dan meja kayu panjang',
  },
  {
    category: 'Community',
    date: '14 Nov 2026',
    title: 'Upacara kelulusan musim gugur meluluskan 1.800 mahasiswa',
    image: `${base}images/news-commencement.webp`,
    alt: 'Mahasiswa berjas toga melempar topi kelulusan ke udara',
  },
]
