import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  ChevronDown,
  HelpCircle,
  MapPin,
  MessageCircle,
  Wifi,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { readCmsStore } from '@/lib/cms-store';
import { toJsonLd } from '@/lib/structured-data';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import {
  WifiCalculatorClient,
  type CalculatorPackageOption,
} from '@/components/WifiCalculatorClient';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

const PAGE_URL = 'https://oxygenwifi.id/kalkulator-wifi';
const ARTICLE_TITLE =
  'Panduan Menghitung Kecepatan WiFi Rumah: Kapan Cukup 50 Mbps, 100 Mbps, atau Wajib 200 Mbps?';
const PUBLISHED_ISO = '2026-12-06T02:23:00+07:00';

export const metadata: Metadata = {
  title: 'Kalkulator Kecepatan WiFi Rumah — Cek Kebutuhan 50, 100, atau 200 Mbps',
  description:
    'Hitung kebutuhan kecepatan WiFi rumah secara real-time berdasarkan jumlah HP, laptop WFH, TV 4K, CCTV, gaming, dan lantai bangunan. Lengkap dengan panduan 50–200 Mbps.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Kalkulator Kecepatan WiFi Rumah (50, 100, atau 200 Mbps) | OxygenWiFi.id',
    description:
      'Simulasi real-time kebutuhan bandwidth rumah Anda lengkap dengan rekomendasi router 1–2 lantai dan panduan teknis memilih 50, 100, atau 200 Mbps.',
    url: PAGE_URL,
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'article',
    publishedTime: PUBLISHED_ISO,
    modifiedTime: PUBLISHED_ISO,
    images: [
      {
        url: 'https://oxygenwifi.id/images/banners/hero-main-bg.jpg',
        width: 1280,
        height: 714,
        alt: 'Kalkulator Kebutuhan Kecepatan WiFi Rumah OxygenWiFi.id',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kalkulator Kecepatan WiFi Rumah | OxygenWiFi.id',
    description:
      'Hitung kebutuhan Mbps rumah Anda secara otomatis berdasarkan perangkat aktif dan jumlah lantai bangunan.',
    images: ['https://oxygenwifi.id/images/banners/hero-main-bg.jpg'],
  },
};

interface BandwidthRow {
  activity: string;
  download: string;
  upload: string;
  profile: string;
  note: string;
}

const BANDWIDTH_TABLE: BandwidthRow[] = [
  {
    activity: 'Zoom / Google Meet (720p, grup)',
    download: '2 – 4 Mbps',
    upload: '2 – 3 Mbps',
    profile: 'Dua arah konstan',
    note: 'Sensitif terhadap jitter & kehilangan paket',
  },
  {
    activity: 'Zoom / Google Meet (1080p HD + screen share)',
    download: '4 – 8 Mbps',
    upload: '4 – 6 Mbps',
    profile: 'Dua arah konstan',
    note: 'Butuh jalur upload stabil agar suara tidak putus',
  },
  {
    activity: 'Netflix / YouTube Full HD (1080p)',
    download: '5 – 8 Mbps',
    upload: '< 0,5 Mbps',
    profile: 'Burst download',
    note: 'Buffer awal sempat melonjak sesaat',
  },
  {
    activity: 'Netflix / YouTube / Disney+ 4K UHD HDR',
    download: '15 – 25 Mbps',
    upload: '< 1 Mbps',
    profile: 'Download berat',
    note: 'Disarankan 25 Mbps per layar agar tidak turun resolusi',
  },
  {
    activity: 'Online Gaming (FPS / MOBA gameplay)',
    download: '2 – 5 Mbps',
    upload: '1 – 3 Mbps',
    profile: 'Latensi rendah',
    note: 'Bukan boros kuota, tetapi sangat sensitif ping & bufferbloat',
  },
  {
    activity: 'Unduh Patch / Update Game (PS5 / PC)',
    download: '50 – 200+ Mbps',
    upload: '1 – 2 Mbps',
    profile: 'Menyapu bandwidth',
    note: 'Bisa menyedot seluruh jalur bila tidak dibatasi',
  },
  {
    activity: 'CCTV Online 1080p (cloud 24 jam)',
    download: '< 1 Mbps',
    upload: '2 – 3 Mbps',
    profile: 'Upload kontinu',
    note: 'Berjalan terus-menerus per kamera meski rumah kosong',
  },
  {
    activity: 'CCTV Online 2K / 4MP (cloud + live view)',
    download: '2 – 4 Mbps',
    upload: '4 – 6 Mbps',
    profile: 'Upload kontinu',
    note: '4 kamera 2K bisa memakai 16–24 Mbps upload serentak',
  },
  {
    activity: 'Medsos Video Pendek (TikTok / Reels / Shorts)',
    download: '4 – 8 Mbps',
    upload: '1 – 2 Mbps',
    profile: 'Burst acak',
    note: 'Pre-load otomatis beberapa video berikutnya saat scroll',
  },
  {
    activity: 'Backup Cloud (Google Drive / iCloud / Foto)',
    download: '1 – 5 Mbps',
    upload: '10 – 50+ Mbps',
    profile: 'Upload berat',
    note: 'Sering berjalan diam-diam begitu HP tersambung WiFi',
  },
];

interface FaqItem {
  question: string;
  answer: string;
}

const CALCULATOR_FAQS: FaqItem[] = [
  {
    question:
      'Apakah kecepatan 50 Mbps cukup untuk kerja dari rumah (WFH) dan Zoom setiap hari?',
    answer:
      'Cukup jika di dalam rumah hanya ada 1–2 laptop yang mengikuti rapat video bersamaan, 2–3 smartphone untuk aktivitas ringan, dan belum ada streaming 4K serentak. Namun begitu ditambah Smart TV 4K, 2–4 CCTV cloud, atau backup foto otomatis di jam kerja, ruang cadangan 50 Mbps cepat menipis sehingga kelas 75–100 Mbps jauh lebih aman.',
  },
  {
    question:
      'Bagaimana cara tahu saya harus upgrade ke 100/200 Mbps atau cukup memperbaiki posisi router?',
    answer:
      'Lakukan tes sederhana dengan kabel LAN langsung ke modem ONT (atau berdiri 1 meter di depan modem pada jaringan WiFi 5 GHz). Jika kecepatannya sesuai paket tetapi di kamar/lantai 2 anjlok di bawah 20 Mbps, masalahnya ada pada sebaran sinyal (dinding bata/hebel atau dak beton)—solusinya menambah Access Point/Mesh WiFi, bukan sekadar upgrade paket. Sebaliknya, jika koneksi melambat di semua ruangan saat banyak orang online bersamaan, barulah Anda perlu naik tier kecepatan.',
  },
  {
    question:
      'Mengapa hasil speedtest di HP lebih rendah dibandingkan kecepatan paket yang saya pilih?',
    answer:
      'Ada tiga penyebab paling umum: pertama, HP tersambung ke pita WiFi 2,4 GHz yang secara praktik di area perumahan padat mentok di 40–70 Mbps; kedua, ada redaman tembok atau jarak yang jauh dari router; ketiga, perangkat lain di rumah sedang mengunduh update atau backup cloud saat pengujian berlangsung. Gunakan pita 5 GHz di dekat router untuk membaca kapasitas sebenarnya.',
  },
  {
    question: 'Apakah kamera CCTV online sangat menguras kecepatan WiFi rumah?',
    answer:
      'Untuk download hampir tidak terasa, tetapi CCTV yang merekam langsung ke cloud (atau sering dipantau dari luar rumah) mengonsumsi bandwidth upload secara terus-menerus—rata-rata 2–4 Mbps per kamera 1080p hingga 6 Mbps untuk 2K. Jika rumah memakai koneksi asimetris dengan upload kecil, 4–6 kamera CCTV sudah cukup membuat rapat Zoom macet. Pada jaringan fiber optik simetris 1:1, beban tersebut jauh lebih mudah ditangani.',
  },
];

export default async function KalkulatorWifiPage() {
  const cms = await readCmsStore();
  const calculatorPackages: CalculatorPackageOption[] = cms.packages
    .filter((p) => p.status === 'active' && p.speed_mbps > 0)
    .map((p) => ({
      id: p.id,
      category: p.category,
      name: p.name,
      speed_mbps: p.speed_mbps,
      billing_cycle: p.billing_cycle,
      price_idr: p.price_idr,
      normal_price_idr: p.normal_price_idr ?? null,
      device_info: p.device_info,
      badge: p.badge,
    }));
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: `${baseUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Kalkulator WiFi',
            item: PAGE_URL,
          },
        ],
      },
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#app`,
        name: 'Kalkulator Kebutuhan Kecepatan WiFi Rumah OxygenWiFi.id',
        url: PAGE_URL,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        inLanguage: 'id-ID',
        isAccessibleForFree: true,
        description:
          'Alat hitung interaktif real-time untuk mengestimasi total kebutuhan bandwidth download dan upload WiFi rumah (50, 100, atau 200 Mbps) berdasarkan perangkat aktif bersamaan dan jumlah lantai bangunan.',
        featureList: [
          'Input real-time Smartphone, Laptop WFH, Smart TV 4K, CCTV Online, dan Konsol/PC Gaming',
          'Pilihan kondisi bangunan 1 lantai atau 2 lantai berdinding bata/hebel',
          'Estimasi terpisah beban download, upload, dan margin overhead jaringan',
          'Rekomendasi paket 50 Mbps, 100 Mbps, atau 200 Mbps beserta alasan teknis',
          'Perbandingan harga paket real-time Perumahan & Apartemen (biaya per perangkat & per Mbps)',
          'Simulasi waktu download & upload file (simetris 1:1 vs asimetris 1:5)',
          'Tautan & ringkasan hasil simulasi yang bisa dibagikan',
          'Saran penempatan router, Access Point LAN, dan Mesh WiFi untuk rumah bertingkat',
        ],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
        },
        provider: {
          '@id': `${baseUrl}/#organization`,
        },
      },
      {
        '@type': 'Article',
        '@id': `${PAGE_URL}#article`,
        headline: ARTICLE_TITLE,
        description:
          'Panduan praktis menghitung kebutuhan kecepatan internet rumah secara realistis, tabel simulasi bandwidth Zoom, Netflix 4K, gaming, dan CCTV, serta penjelasan upload-download simetris fiber optik.',
        image: [`${baseUrl}/images/banners/hero-main-bg.jpg`],
        inLanguage: 'id-ID',
        wordCount: 1580,
        datePublished: PUBLISHED_ISO,
        dateModified: PUBLISHED_ISO,
        author: {
          '@type': 'Organization',
          name: 'Tim Teknis OxygenWiFi.id',
          url: `${baseUrl}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.legalCorporateName,
          url: `${baseUrl}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/images/logo-oxygen.png`,
          },
        },
        mainEntityOfPage: PAGE_URL,
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: CALCULATOR_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(schemaGraph) }}
      />

      <PageHeroBanner
        badgeText="Alat Hitung & Panduan Teknis"
        badgeIcon={<Calculator className="h-3.5 w-3.5" />}
        title="Kalkulator Kebutuhan Kecepatan WiFi Rumah"
        subtitle="Ukur berapa Mbps yang benar-benar dipakai rumah Anda saat semua perangkat aktif bersamaan—lengkap dengan margin redaman bangunan 1–2 lantai dan panduan memilih 50, 100, atau 200 Mbps."
        bgImage="/images/banners/hero-main-bg.jpg"
      >
        <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
          <Link href="/" className="hover:text-orange-300 transition-colors">
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-white">Kalkulator WiFi</span>
        </nav>
      </PageHeroBanner>

      <div className="oxy-container mt-8 space-y-12">
        {/* 1. Interactive Calculator + Live Price Compare + Transfer ETA */}
        <WifiCalculatorClient packages={calculatorPackages} />

        {/* 2. Original Long-Form Practical Guide Article */}
        <article className="mx-auto max-w-4xl rounded-3xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-10 lg:p-12 text-slate-700 leading-relaxed">
          <header className="pb-6 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-slate-500">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-[#C23B00] uppercase tracking-wider font-extrabold">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Panduan Praktis
              </span>
              <span>•</span>
              <span>Estimasi baca: 8 menit</span>
              <span>•</span>
              <time dateTime="2026-12-06">Diperbarui 6 Desember 2026</time>
            </div>
            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1D20] tracking-tight leading-tight">
              {ARTICLE_TITLE}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Memilih kecepatan WiFi rumah itu mirip menentukan daya listrik: terlalu kecil bikin
              sering &ldquo;jeglek&rdquo; alias buffering tepat saat rapat penting, sedangkan terlalu
              besar tanpa perangkat pendukung yang pas justru membuat sebagian tagihan bulanan
              terbuang percuma. Artikel ini membedah cara menghitung kebutuhan bandwidth rumah secara
              jujur dan terukur—bukan sekadar menebak dari angka brosur.
            </p>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label="Daftar isi panduan"
            className="my-7 rounded-2xl bg-[#F5F7FA] border border-slate-200 p-5 text-xs sm:text-sm"
          >
            <p className="font-extrabold uppercase tracking-wider text-slate-700 text-xs mb-2.5">
              Ringkasan Isi Panduan
            </p>
            <ol className="space-y-1.5 list-decimal list-inside text-slate-700 font-medium">
              <li>
                <a href="#salah-kaprah-hitung" className="hover:text-[#C23B00] hover:underline">
                  Kenapa menghitung dari jumlah orang saja sering meleset
                </a>
              </li>
              <li>
                <a href="#tabel-simulasi-bandwidth" className="hover:text-[#C23B00] hover:underline">
                  Tabel simulasi pemakaian bandwidth per aktivitas harian
                </a>
              </li>
              <li>
                <a href="#simetris-fiber-optik" className="hover:text-[#C23B00] hover:underline">
                  Perbedaan upload–download simetris fiber optik dan efek bufferbloat
                </a>
              </li>
              <li>
                <a href="#pilih-50-100-200" className="hover:text-[#C23B00] hover:underline">
                  Kapan cukup 50 Mbps, pas di 100 Mbps, atau wajib 200 Mbps
                </a>
              </li>
              <li>
                <a href="#dinding-dua-lantai" className="hover:text-[#C23B00] hover:underline">
                  Pengaruh dinding bata, hebel, dan rumah 2 lantai pada sinyal WiFi
                </a>
              </li>
              <li>
                <a href="#faq-kalkulator" className="hover:text-[#C23B00] hover:underline">
                  Pertanyaan umum seputar pemilihan kecepatan WiFi rumah
                </a>
              </li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="salah-kaprah-hitung" className="space-y-4 scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20] pt-2">
              Dasar Menghitung Kebutuhan Internet Rumah Tanpa Menebak
            </h2>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Kenapa Menghitung dari Jumlah Anggota Keluarga Saja Sering Meleset?
            </h3>
            <p className="text-sm sm:text-base">
              Kesalahan paling sering ketika memasang internet rumah adalah memakai patokan kasar
              seperti &ldquo;di rumah cuma berdua, pasti 30–50 Mbps cukup&rdquo; atau &ldquo;kami
              berlima, ambil 100 Mbps saja&rdquo;. Masalahnya, jaringan tidak menghitung jumlah KTP
              di dalam rumah—router menghitung <strong>berapa banyak aliran data yang berjalan di
              detik yang sama</strong>.
            </p>
            <p className="text-sm sm:text-base">
              Pasangan muda yang hanya tinggal berdua di apartemen, misalnya, bisa saja menyalakan
              Smart TV 4K di ruang tamu, dua laptop untuk rapat Google Meet dengan kamera menyala,
              dua smartphone yang diam-diam mencadangkan foto ke iCloud atau Google Photos, plus dua
              kamera CCTV peliharaan yang merekam ke cloud 24 jam. Secara fisik penghuninya hanya
              dua orang, tetapi perangkat yang aktif secara bersamaan sudah delapan unit dengan
              profil trafik yang jauh lebih berat daripada rumah berisi empat orang yang hanya
              membaca berita dan berkirim pesan teks.
            </p>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Memahami Satuan Mbps vs MBps (Supaya Tidak Kaget Saat Download)
            </h3>
            <p className="text-sm sm:text-base">
              Satu hal teknis kecil yang sering memicu salah paham adalah huruf <strong>b</strong>{' '}
              kecil dan <strong>B</strong> besar. Penyedia internet—baik di Indonesia maupun di
              seluruh dunia—menulis kecepatan dalam <strong>Mbps</strong> (<em>Megabit per
              second</em>), sementara browser, Steam, atau Windows Explorer menampilkan kecepatan
              unduh file dalam <strong>MB/s</strong> (<em>Megabyte per second</em>). Karena 1 Byte
              setara dengan 8 bit, kecepatan maksimal unduh file secara kasar adalah angka paket
              dibagi delapan (dikurangi sedikit overhead jaringan sekitar 5–10%).
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm sm:text-base pl-1">
              <li>
                <strong>50 Mbps</strong> setara ±<strong>6,25 MB/s</strong> — mengunduh file 1 GB
                butuh sekitar 2 menit 45 detik jika jalur sedang kosong.
              </li>
              <li>
                <strong>100 Mbps</strong> setara ±<strong>12,5 MB/s</strong> — file 1 GB selesai
                dalam ±1 menit 20 detik; update game 20 GB butuh sekitar 27 menit.
              </li>
              <li>
                <strong>200 Mbps</strong> setara ±<strong>25 MB/s</strong> — file 1 GB selesai
                sekitar 40 detik; update game 20 GB tuntas di kisaran 13–14 menit.
              </li>
            </ul>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Rumus Praktis Menghitung Total Bandwidth dan Margin Cadangan
            </h3>
            <p className="text-sm sm:text-base">
              Jangan pernah memilih paket yang angkanya persis sama dengan total konsumsi perangkat.
              Protokol TCP/IP, enkripsi WiFi WPA2/WPA3, serta lonjakan <em>burst</em> saat aplikasi
              memuat video selalu memakan ruang ekstra. Rumus lapangan yang aman dan mudah diingat:
            </p>
            <div className="rounded-2xl bg-slate-900 text-slate-100 p-4 sm:p-5 font-mono text-xs sm:text-sm overflow-x-auto">
              Total Kebutuhan = Max(Total Download Aktif, Total Upload Aktif) × Faktor Margin
              <div className="mt-2 text-slate-300 font-sans text-xs">
                • Faktor Margin <strong>1,20 (+20%)</strong> untuk rumah 1 lantai / ruang terbuka.
                <br />• Faktor Margin <strong>1,35 (+35%)</strong> untuk rumah 2 lantai dengan dak
                beton &amp; dinding bata/hebel.
              </div>
            </div>
            <p className="text-sm sm:text-base">
              Kenapa mengambil nilai terbesar antara <em>download</em> dan <em>upload</em>? Supaya
              rumah yang memasang banyak CCTV cloud atau studio kerja kreatif dengan unggahan video
              rutin tidak tertipu oleh angka download yang tampak kecil. Persamaan inilah yang juga
              dipakai secara otomatis pada kalkulator di bagian atas halaman ini.
            </p>
          </section>

          {/* Section 2: Table */}
          <section id="tabel-simulasi-bandwidth" className="mt-10 space-y-4 scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20] pt-2">
              Tabel Simulasi Pemakaian Bandwidth per Aktivitas Harian
            </h2>
            <p className="text-sm sm:text-base">
              Angka pada tabel di bawah merangkum konsumsi nyata di jam sibuk untuk satu sesi aktif
              per perangkat. Perhatikan kolom <strong>Upload</strong>—banyak pengguna baru sadar
              aktivitas kerjanya ternyata berat di jalur unggah setelah melihat rincian ini.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Aktivitas / Aplikasi
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Download
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Upload
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Karakter Beban
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Catatan Lapangan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {BANDWIDTH_TABLE.map((row, idx) => (
                    <tr
                      key={row.activity}
                      className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}
                    >
                      <th scope="row" className="px-4 py-3 font-bold text-[#1A1D20]">
                        {row.activity}
                      </th>
                      <td className="px-4 py-3 whitespace-nowrap font-semibold text-slate-800">
                        {row.download}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap font-semibold text-emerald-800">
                        {row.upload}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-slate-600">{row.profile}</td>
                      <td className="px-4 py-3 text-slate-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-2">
              Contoh Perhitungan Nyata di Tiga Tipe Rumah
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-2">
                <span className="inline-block rounded-md bg-emerald-700 px-2 py-0.5 text-[11px] font-extrabold text-white">
                  Contoh A • 1 Lantai
                </span>
                <p className="font-extrabold text-[#1A1D20]">Apartemen 2 Penghuni</p>
                <p className="text-slate-600">
                  2 smartphone (12 Mbps), 1 laptop Zoom HD (12 Mbps), 1 CCTV 1080p (2↓/4↑ Mbps).
                  Beban dasar 26 Mbps + margin 20% = <strong>32 Mbps</strong>. Kelas{' '}
                  <strong>50 Mbps</strong> sudah lapang.
                </p>
              </div>
              <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-4 space-y-2">
                <span className="inline-block rounded-md bg-[#C23B00] px-2 py-0.5 text-[11px] font-extrabold text-white">
                  Contoh B • 1 Lantai
                </span>
                <p className="font-extrabold text-[#1A1D20]">Keluarga WFH (4 Orang)</p>
                <p className="text-slate-600">
                  3 smartphone (18 Mbps), 2 laptop WFH (24 Mbps), 1 Smart TV 4K (25 Mbps), 2 CCTV
                  (4↓/8↑ Mbps). Beban dasar 71 Mbps + margin 20% = <strong>86 Mbps</strong>. Pas di{' '}
                  <strong>100 Mbps</strong>.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-300 bg-slate-900 text-slate-200 p-4 space-y-2">
                <span className="inline-block rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                  Contoh C • 2 Lantai
                </span>
                <p className="font-extrabold text-white">Rumah Ramai &amp; Gaming</p>
                <p className="text-slate-300">
                  4 smartphone (24 Mbps), 2 laptop (24 Mbps), 2 TV 4K (50 Mbps), 3 CCTV (6↓/12↑
                  Mbps), 1 konsol gaming (18 Mbps). Dasar 122 Mbps + margin 35% ={' '}
                  <strong>165 Mbps</strong>. Wajib <strong>200 Mbps</strong>.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Symmetrical Fiber */}
          <section id="simetris-fiber-optik" className="mt-10 space-y-4 scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20] pt-2">
              Upload vs Download Simetris pada Jaringan Fiber Optik
            </h2>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Beda Koneksi Asimetris Lama dan Fiber Optik Simetris (1:1)
            </h3>
            <p className="text-sm sm:text-base">
              Dulu, pola pemakaian internet rumah hampir sepenuhnya satu arah: pengguna mengunduh
              halaman web atau menonton video, lalu nyaris tidak pernah mengirim data besar ke luar.
              Karena itu, banyak paket kabel tembaga (ADSL/coaxial) maupun sebagian paket fiber
              lama menerapkan rasio <strong>asimetris</strong>, misalnya <strong>3:1</strong> atau{' '}
              <strong>5:1</strong>—paket berlabel 100 Mbps download tetapi kecepatan upload-nya
              dibatasi hanya 20 Mbps atau bahkan 15 Mbps.
            </p>
            <p className="text-sm sm:text-base">
              Sebaliknya, jaringan <strong>fiber optik penuh (FTTH) simetris 1:1</strong> memberi
              lebar pita upload yang seimbang dengan download. Pada paket 100 Mbps simetris, Anda
              tidak hanya menarik data cepat hingga 100 Mbps, tetapi juga mengirim data keluar dengan
              kapasitas yang jauh lebih lega. Perbedaan ini terasa drastis dalam penggunaan modern
              sehari-hari, meskipun di atas kertas angka &ldquo;100 Mbps&rdquo;-nya terlihat sama.
            </p>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Aktivitas Rumah yang Sebenarnya Paling Haus Upload
            </h3>
            <p className="text-sm sm:text-base">
              Jika Anda sering bertanya kenapa video lawan bicara di Zoom terlihat jelas tetapi
              suara Anda terdengar seperti robot di telinga rekan kantor, biang keladinya hampir
              pasti jalur <strong>upload</strong>. Empat aktivitas rumahan yang paling cepat
              menghabiskan upload adalah:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm sm:text-base pl-1">
              <li>
                <strong>Rapat video + screen sharing:</strong> saat Anda menyalakan kamera 1080p
                sambil membagikan slide atau spreadsheet, laptop terus mengirim stream video keluar.
              </li>
              <li>
                <strong>CCTV cloud 24 jam:</strong> setiap kamera mengunggah rekaman tanpa henti.
                Empat kamera 2K yang berjalan di rasio upload 15 Mbps langsung memakan nyaris
                seluruh jalur upload rumah.
              </li>
              <li>
                <strong>Sinkronisasi foto &amp; file kerja:</strong> begitu pulang ke rumah, HP
                otomatis mengunggah video 4K ke Google Photos/iCloud, sementara laptop mendorong
                folder proyek ke Google Drive, Dropbox, atau GitHub.
              </li>
              <li>
                <strong>Live streaming &amp; jualan online:</strong> siaran langsung TikTok/Shopee
                Live atau YouTube 1080p 60fps menuntut upload stabil di 6–10 Mbps tanpa drop.
              </li>
            </ul>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Efek &ldquo;Bufferbloat&rdquo;: Saat Satu Upload Penuh Membuat Semua HP Lemot
            </h3>
            <p className="text-sm sm:text-base">
              Bahkan aktivitas <em>download</em> tetap butuh jalur <em>upload</em> untuk mengirim
              paket konfirmasi kecil bernama <strong>TCP ACK</strong>. Begitu satu perangkat
              mengunggah video besar dan memenuhi 100% pipa upload pada koneksi asimetris, paket
              ACK dari perangkat lain ikut mengantre di dalam buffer router. Dampaknya dikenal
              sebagai <strong>bufferbloat</strong>: ping game mendadak melonjak dari 18 ms menjadi
              300 ms, panggilan WhatsApp putus-putus, dan membuka halaman Google saja terasa
              lambat—padahal jalur download Anda sebenarnya masih kosong melompong. Kapasitas upload
              yang lebar pada fiber optik simetris mengurangi risiko antrean macet ini secara
              signifikan.
            </p>
          </section>

          {/* Section 4: 50 vs 100 vs 200 */}
          <section id="pilih-50-100-200" className="mt-10 space-y-4 scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20] pt-2">
              Kapan Rumah Anda Cukup 50 Mbps, Pas di 100 Mbps, atau Wajib 200 Mbps?
            </h2>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Skenario 50 Mbps — Minimalis, Efisien, dan Tanpa Banyak Layar 4K
            </h3>
            <p className="text-sm sm:text-base">
              Pilih kelas <strong>50 Mbps</strong> jika rumah atau unit apartemen dihuni 1–3 orang
              dengan total <strong>3–6 perangkat aktif bersamaan</strong>. Streaming masih dominan
              Full HD (1080p) atau paling banyak satu layar 4K saat perangkat lain tidak sedang
              mengunduh file besar. Untuk satu orang yang rutin WFH dan sesekali bermain game
              online, 50 Mbps fiber optik tanpa FUP sudah memadai selama Anda rajin menjadwalkan
              unduhan game besar di luar jam kerja. Sebagai catatan praktis, pada daftar{' '}
              <Link
                href="/paket"
                className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200]"
              >
                tarif oxygen internet
              </Link>{' '}
              seri Stream terbaru yang dimulai dari <strong>Stream 75 Mbps</strong> (Rp 185.000/bln
              untuk perumahan), pengguna yang targetnya 50 Mbps langsung mendapatkan bonus ruang
              napas ekstra sekitar 25 Mbps.
            </p>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Skenario 100 Mbps — Titik Seimbang untuk Keluarga Aktif &amp; WFH
            </h3>
            <p className="text-sm sm:text-base">
              Bagi mayoritas keluarga urban di Indonesia saat ini, <strong>100 Mbps</strong> adalah{' '}
              <em>sweet spot</em> terbaik antara biaya bulanan dan kenyamanan harian. Di angka ini,
              dua orang bisa rapat Zoom/Google Meet HD sambil anak menonton Netflix 4K di ruang
              keluarga, dua kamera CCTV terus merekam, dan tiga smartphone aktif menggulir video
              pendek tanpa perlu saling mengingatkan &ldquo;tolong matikan WiFi sebentar&rdquo;.
              Selisih harganya terhadap tier pemula biasanya sangat tipis—pada katalog perumahan
              Oxygen.id, <strong>Stream 100 Mbps</strong> berada di kisaran Rp 199.000/bln—sehingga
              naik ke 100 Mbps nyaris selalu terasa sepadan ketika jumlah perangkat mulai melewati 7
              unit. Anda juga dapat langsung mengecek alur{' '}
              <Link
                href="/"
                className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200]"
              >
                daftar wifi oxygen
              </Link>{' '}
              resmi di beranda setelah menemukan kapasitas yang pas.
            </p>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Skenario 200 Mbps — Rumah Ramai, Banyak TV 4K, Gaming, dan CCTV
            </h3>
            <p className="text-sm sm:text-base">
              Anda mulai <strong>wajib mempertimbangkan 200 Mbps</strong> ketika dua atau lebih
              kondisi berikut terjadi bersamaan di rumah: ada <strong>lebih dari satu Smart TV 4K</strong>{' '}
              yang sering menyala di jam yang sama, anggota keluarga lebih dari 5 orang (12–18
              perangkat aktif), ada gamer PC/PS5 yang sering menarik patch puluhan gigabyte, rumah
              dipasang 4+ kamera CCTV online resolusi tinggi, atau ada pekerjaan kreatif yang rutin
              mengunggah materi foto RAW dan video ke cloud. Dengan 200 Mbps (di katalog perumahan
              tersedia <strong>Stream 200 Mbps</strong> Rp 242.000/bln, hingga 300–400 Mbps untuk
              kantor rumahan), lonjakan trafik satu pengguna tidak mudah mengganggu penghuni lain.
            </p>
          </section>

          {/* Section 5: 2 Floors & Walls */}
          <section id="dinding-dua-lantai" className="mt-10 space-y-4 scroll-mt-28">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20] pt-2">
              Pengaruh Dinding Bata, Hebel, dan Rumah 2 Lantai terhadap Sinyal WiFi
            </h2>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Kenapa Paket Kencang Tetap Bisa Terasa Lambat di Lantai Atas?
            </h3>
            <p className="text-sm sm:text-base">
              Banyak pelanggan kecewa setelah menaikkan paket dari 50 Mbps ke 200 Mbps, lalu
              menemukan WiFi di kamar tidur lantai 2 tetap tersendat di 15 Mbps. Penyebabnya bukan
              kabel fiber optiknya, melainkan fisika gelombang radio di dalam bangunan. Router
              modern memancarkan dua pita utama:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm sm:text-base pl-1">
              <li>
                <strong>Pita 5 GHz:</strong> mampu mengalirkan kecepatan tinggi (100–400+ Mbps) dan
                minim gangguan, tetapi gelombangnya pendek sehingga cepat melemah saat menembus
                dinding bata merah, bata ringan (hebel) berlapis plester, apalagi{' '}
                <strong>dak beton bertulang besi</strong> antar lantai. Satu dak beton saja dapat
                memangkas kekuatan sinyal 5 GHz hingga 12–20 dB.
              </li>
              <li>
                <strong>Pita 2,4 GHz:</strong> lebih tahan menembus tembok dan jangkauannya lebih
                jauh, tetapi lebar kanalnya sempit dan padat dipakai WiFi tetangga, Bluetooth,
                serta microwave—kecepatan nyatanya di komplek perumahan umumnya berada di kisaran
                35–70 Mbps.
              </li>
            </ul>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Repeater Murah vs Access Point Kabel LAN vs Mesh WiFi
            </h3>
            <p className="text-sm sm:text-base">
              Jika rumah Anda 2 lantai atau memanjang dengan banyak sekat bata/hebel, ada tiga cara
              umum memperluas jangkauan—dengan hasil yang sangat berbeda:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 text-[#1A1D20]">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Perangkat Tambahan
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Efisiensi Kecepatan
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Dampak ke Ping
                    </th>
                    <th scope="col" className="px-4 py-3 font-extrabold">
                      Cocok untuk Paket
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <th scope="row" className="px-4 py-3 font-bold text-[#1A1D20]">
                      Repeater / Extender colok (single-band)
                    </th>
                    <td className="px-4 py-3 text-rose-700 font-semibold">Turun 40–60%</td>
                    <td className="px-4 py-3 text-slate-600">Sering naik &amp; kurang stabil</td>
                    <td className="px-4 py-3 text-slate-600">Darurat / 50 Mbps ringan saja</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="px-4 py-3 font-bold text-[#1A1D20]">
                      Mesh WiFi (wireless backhaul)
                    </th>
                    <td className="px-4 py-3 text-amber-800 font-semibold">60–80% kapasitas</td>
                    <td className="px-4 py-3 text-slate-600">Cukup stabil, 1 SSID otomatis</td>
                    <td className="px-4 py-3 text-slate-600">50–100 Mbps (tanpa tarik kabel)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 font-bold text-[#1A1D20]">
                      Access Point / Mesh via kabel LAN Cat6
                    </th>
                    <td className="px-4 py-3 text-emerald-800 font-semibold">95–100% kapasitas</td>
                    <td className="px-4 py-3 text-slate-600">Minimal, nyaris setara lantai 1</td>
                    <td className="px-4 py-3 text-slate-600">100–200+ Mbps &amp; gaming</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] pt-1">
              Checklist Penempatan Router Sebelum Memutuskan Upgrade Paket
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-sm sm:text-base pl-1">
              <li>
                Letakkan modem ONT di ketinggian 1,2–1,5 meter di ruang tengah atau dekat bukaan
                tangga, bukan di lantai atau tersembunyi di balik TV/lemari.
              </li>
              <li>
                Jauhkan router minimal 1,5 meter dari benda logam besar, kulkas, akuarium, cermin
                lebar, dan microwave karena semuanya memantulkan atau menyerap sinyal WiFi.
              </li>
              <li>
                Pastikan perangkat utama (laptop kerja, HP, Smart TV) memakai nama jaringan{' '}
                <strong>5 GHz</strong> jika berada satu lantai dengan router.
              </li>
              <li>
                Gunakan kabel LAN Gigabit (Cat5e/Cat6) untuk PC desktop, konsol game, atau Smart TV
                yang posisinya berdekatan dengan modem.
              </li>
              <li>
                Jika ada satu lantai tambahan, rencanakan jalur satu kabel LAN ke koridor lantai 2
                untuk memasang Access Point atau node Mesh—investasi satu kali yang efeknya jauh
                lebih terasa daripada terus menaikkan tagihan bulanan.
              </li>
            </ol>
          </section>

          {/* Section 6: 4 FAQs matching FAQPage JSON-LD */}
          <section id="faq-kalkulator" className="mt-12 pt-8 border-t border-slate-200 scroll-mt-28">
            <div className="mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                FAQ Kecepatan WiFi
              </span>
              <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
                Pertanyaan Umum Seputar Pemilihan Kecepatan WiFi Rumah
              </h2>
            </div>

            <div className="space-y-3">
              {CALCULATOR_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
                >
                  <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#C23B00]"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-4 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Bottom Article CTA — ZERO WhatsApp number */}
          <aside className="mt-10 rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-lg sm:text-xl font-extrabold">
                Sudah Tahu Kebutuhan Mbps Rumah Anda?
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                Cek langsung apakah jalur fiber optik Oxygen.id sudah menjangkau alamat Anda, atau
                diskusikan topologi router rumah 2 lantai lewat Live Chat bersama admin kami.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/#cek-area"
                className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Cek Jaringan di Alamat Saya</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <TawkChatButton
                trackingSource="kalkulator_wifi_article_footer_chat"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#0F172A] px-5 py-3 text-xs sm:text-sm font-extrabold hover:bg-orange-50 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
                <span>Tanya Admin Live Chat</span>
              </TawkChatButton>
            </div>
          </aside>

          {/* Crawl Hub Footer Links — Direct Text Anchors ke /paket, /apartemen-prabayar, /faq-pemasangan */}
          <section
            aria-labelledby="kalkulator-crawl-hub-heading"
            className="mt-10 pt-8 border-t border-slate-200 space-y-4"
          >
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                  Langkah Lanjutan Setelah Menghitung Kecepatan
                </p>
                <h2
                  id="kalkulator-crawl-hub-heading"
                  className="mt-1 text-lg sm:text-xl font-extrabold text-[#1A1D20]"
                >
                  Panduan &amp; Layanan Internet Oxygen Terkait
                </h2>
              </div>
              <Link
                href="/hot-news"
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00] hover:underline"
              >
                <span>Artikel &amp; Tips Jaringan Fiber Optik 2026</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/paket"
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 hover:border-[#C23B00] hover:bg-orange-50/40 transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C23B00]">
                    <Wifi className="h-4 w-4" aria-hidden="true" />
                    <span>Paket WiFi Rumah</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] leading-snug">
                    Daftar Harga Paket WiFi Rumah Unlimited
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Bandingkan paket Stream 75–400 Mbps tanpa FUP sesuai hasil kalkulator Anda.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]">
                  <span>Buka Halaman Paket</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/apartemen-prabayar"
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 hover:border-sky-600 hover:bg-sky-50/40 transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>Apartemen &amp; Close Area</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-sky-700 leading-snug">
                    Paket WiFi Apartemen Prabayar Tanpa Kontrak
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Solusi prabayar mulai Rp 297rb/bln all-in instalasi, sewa ONT, dan PPN 11%.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-sky-700">
                  <span>Lihat Paket Apartemen</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/faq-pemasangan"
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 hover:border-emerald-600 hover:bg-emerald-50/40 transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Panduan Instalasi</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-emerald-700 leading-snug">
                    Syarat, Biaya Pasang &amp; Ketentuan Perangkat ONT
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Cek alur pemasangan fiber optik, syarat unit sewa, serta ketentuan perangkat modem ONT.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                  <span>Baca FAQ Pemasangan</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
