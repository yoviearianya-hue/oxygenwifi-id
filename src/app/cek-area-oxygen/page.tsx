import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  ChevronDown,
  HelpCircle,
  Home,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';
import {
  CoverageCheckerClient,
  type CoverageEntry,
} from '@/components/CoverageCheckerClient';

export const dynamic = 'force-dynamic';

const PAGE_URL = 'https://oxygenwifi.id/cek-area-oxygen';

export const metadata: Metadata = {
  title: 'Cek Area Jangkauan WiFi Oxygen.id — Jakarta Selatan, Bekasi, Tangerang & Bogor',
  description:
    'Cek jangkauan jaringan fiber optik Oxygen.id berdasarkan kecamatan, kelurahan, atau nama apartemen di Jakarta Selatan (Tebet, Pancoran, Mampang, Kalibata), Bekasi, Tangerang, dan Bogor.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Cek Area WiFi Oxygen.id Jabodetabek | OxygenWiFi.id',
    description:
      'Cari status jangkauan kecamatan, kelurahan, dan apartemen Oxygen.id di Jakarta Selatan, Bekasi, Tangerang, dan Bogor lalu konfirmasi titik ODP lewat Live Chat.',
    url: PAGE_URL,
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://oxygenwifi.id/images/banners/hero-main-bg.jpg',
        width: 1280,
        height: 714,
        alt: 'Pencarian Area Jangkauan WiFi Fiber Oxygen.id Jabodetabek',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cek Area Jangkauan WiFi Oxygen.id Jabodetabek',
    description:
      'Cari Tebet, Pancoran, Mampang, Kalibata, Bekasi, Tangerang, Bogor, atau nama apartemen Anda.',
    images: ['https://oxygenwifi.id/images/banners/hero-main-bg.jpg'],
  },
};

const BASE_COVERAGE_ENTRIES: CoverageEntry[] = [
  // Jakarta Selatan
  {
    id: 'jks-tebet',
    name: 'Kecamatan Tebet',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Tebet',
    subdistricts: [
      'Tebet Barat',
      'Tebet Timur',
      'Kebon Baru',
      'Bukit Duri',
      'Manggarai Selatan',
      'Menteng Dalam',
    ],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Rumah mulai Rp 185rb/bln • Apt mulai Rp 297rb/bln',
    note: 'Koridor utama FTTH Jakarta Selatan termasuk sekitar Jl. KH Abdullah Syafei, Saharjo, dan area permukiman Tebet.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'jks-pancoran',
    name: 'Kecamatan Pancoran & Kalibata',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Pancoran',
    subdistricts: [
      'Kalibata',
      'Duren Tiga',
      'Pengadegan',
      'Cikoko',
      'Rawajati',
      'Pancoran',
    ],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Rumah mulai Rp 185rb/bln • Apt mulai Rp 297rb/bln',
    note: 'Mencakup perumahan sekitar Kalibata, Duren Tiga, Pengadegan, hingga apartemen mitra Kalibata City & sekitar MT Haryono.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'jks-mampang',
    name: 'Kecamatan Mampang Prapatan & Kemang',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Mampang Prapatan',
    subdistricts: [
      'Mampang Prapatan',
      'Bangka',
      'Kemang',
      'Pela Mampang',
      'Tegal Parang',
      'Kuningan Barat',
    ],
    propertyType: 'rumah',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Tersedia di banyak ruas hunian Bangka, Kemang, dan Mampang Prapatan. Verifikasi nomor rumah & port ODP via Live Chat.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'jks-setiabudi',
    name: 'Setiabudi & Kuningan',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Setiabudi',
    subdistricts: ['Karet Kuningan', 'Karet Semanggi', 'Menteng Atas', 'Pasar Manggis', 'Guntur'],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Rumah Rp 185rb/bln • Apt Prabayar Rp 297rb/bln',
    note: 'Dekat backbone pusat Jakarta Selatan; tersedia untuk rumah tapak dan apartemen tertentu di koridor Rasuna Said.',
    recommendedHref: '/wifi-apartemen-prabayar-oxygen',
  },
  {
    id: 'jks-pasar-minggu',
    name: 'Pasar Minggu & Pejaten',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Pasar Minggu',
    subdistricts: ['Pejaten Barat', 'Pejaten Timur', 'Jati Padang', 'Ragunan', 'Kebagusan'],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Cakupan luas di klaster dan jalan permukiman Pejaten, Jati Padang, dan Pasar Minggu.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'jks-kebayoran',
    name: 'Kebayoran Baru & Kebayoran Lama',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Kebayoran',
    subdistricts: ['Gandaria', 'Cipete Utara', 'Pondok Pinang', 'Kebayoran Lama', 'Radio Dalam'],
    propertyType: 'both',
    status: 'partial',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Tersedia di beberapa klaster & jalan utama. Cek koordinat/patokan alamat bersama admin untuk kepastian ODP.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'jks-cilandak-jagakarsa',
    name: 'Cilandak & Jagakarsa',
    cityGroup: 'Jakarta Selatan',
    cityLabel: 'Jakarta Selatan',
    district: 'Cilandak / Jagakarsa',
    subdistricts: ['Cipete Selatan', 'Lebak Bulus', 'Pondok Labu', 'Ciganjur', 'Lenteng Agung'],
    propertyType: 'rumah',
    status: 'partial',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Cakupan parsial pada area perumahan; kirim share lokasi lewat Live Chat untuk verifikasi instan.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  // Bekasi
  {
    id: 'bks-selatan',
    name: 'Bekasi Selatan (Galaxy & Pekayon)',
    cityGroup: 'Bekasi',
    cityLabel: 'Kota Bekasi',
    district: 'Bekasi Selatan',
    subdistricts: ['Pekayon Jaya', 'Jaka Setia', 'Taman Galaxy', 'Kayuringin Jaya', 'Marga Jaya'],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Rumah Rp 185rb/bln • Apt Prabayar Rp 297rb/bln',
    note: 'Mencakup perumahan Taman Galaxy, Pekayon, Kayuringin, serta apartemen Grand Kamala Lagoon.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'bks-utara',
    name: 'Bekasi Utara (Summarecon & Harapan Indah)',
    cityGroup: 'Bekasi',
    cityLabel: 'Kota Bekasi',
    district: 'Bekasi Utara',
    subdistricts: ['Marga Mulya', 'Summarecon Bekasi', 'Harapan Baru', 'Perwira', 'Kaliabang'],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Area permukiman sekitar Summarecon dan koridor Bekasi Utara telah terjangkau jalur FTTH.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'bks-barat-pondok-gede',
    name: 'Bekasi Barat & Pondok Gede',
    cityGroup: 'Bekasi',
    cityLabel: 'Kota Bekasi',
    district: 'Bekasi Barat',
    subdistricts: ['Bintara', 'Jakasampurna', 'Kranji', 'Jatiwaringin', 'Jatibening'],
    propertyType: 'rumah',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Tersedia di banyak komplek perumahan perbatasan Jakarta Timur – Bekasi Barat.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'bks-jatiasih-cibubur',
    name: 'Jatiasih & Jatisampurna (Cibubur)',
    cityGroup: 'Bekasi',
    cityLabel: 'Kota Bekasi',
    district: 'Jatiasih',
    subdistricts: ['Jatiasih', 'Jatimekar', 'Jatikramat', 'Jatisampurna', 'Kranggan'],
    propertyType: 'rumah',
    status: 'partial',
    maxSpeedMbps: 300,
    startingPriceLabel: 'Stream 75–300 Mbps mulai Rp 185rb/bln',
    note: 'Beberapa klaster sudah aktif; konfirmasi nama perumahan & blok ke admin Live Chat.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  // Tangerang
  {
    id: 'tng-bsd-serpong',
    name: 'BSD City & Serpong',
    cityGroup: 'Tangerang',
    cityLabel: 'Tangerang Selatan',
    district: 'Serpong',
    subdistricts: ['BSD City', 'Rawa Buntu', 'Lengkong Gudang', 'Sampora', 'Cisauk'],
    propertyType: 'both',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Rumah Rp 185rb/bln • Apt Prabayar Rp 297rb/bln',
    note: 'Mencakup klaster perumahan BSD/Serpong serta apartemen mitra Casa de Parco BSD.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'tng-bintaro',
    name: 'Bintaro Jaya & Pondok Aren',
    cityGroup: 'Tangerang',
    cityLabel: 'Tangerang Selatan',
    district: 'Pondok Aren',
    subdistricts: ['Bintaro Sektor 1–9', 'Pondok Jaya', 'Jurang Mangu', 'Pondok Kacang', 'Parigi'],
    propertyType: 'rumah',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Area permukiman Bintaro Jaya dan sekitar Pondok Aren dengan jalur fiber penuh tanpa FUP.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'tng-ciputat-pamulang',
    name: 'Ciputat & Pamulang',
    cityGroup: 'Tangerang',
    cityLabel: 'Tangerang Selatan',
    district: 'Ciputat / Pamulang',
    subdistricts: ['Ciputat Timur', 'Rempoa', 'Cirendeu', 'Pamulang Barat', 'Pondok Cabe'],
    propertyType: 'rumah',
    status: 'covered',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Siap cek titik ODP untuk komplek hunian di koridor Ciputat – Rempoa – Pamulang.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'tng-kota-gading',
    name: 'Tangerang Kota, Alam Sutera & Gading Serpong',
    cityGroup: 'Tangerang',
    cityLabel: 'Tangerang',
    district: 'Ciledug / Kelapa Dua',
    subdistricts: ['Ciledug', 'Karang Tengah', 'Cikokol', 'Gading Serpong', 'Karawaci'],
    propertyType: 'both',
    status: 'partial',
    maxSpeedMbps: 400,
    startingPriceLabel: 'Stream 75–400 Mbps mulai Rp 185rb/bln',
    note: 'Tersedia pada ruas dan apartemen tertentu; cek langsung nama klaster/tower lewat Live Chat.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  // Bogor
  {
    id: 'bgr-kota',
    name: 'Kota Bogor (Tengah, Utara & Tanah Sareal)',
    cityGroup: 'Bogor',
    cityLabel: 'Kota Bogor',
    district: 'Bogor Tengah / Utara',
    subdistricts: ['Pajajaran', 'Bantarjati', 'Tegal Gundil', 'Tanah Sareal', 'Yasmin'],
    propertyType: 'rumah',
    status: 'covered',
    maxSpeedMbps: 300,
    startingPriceLabel: 'Stream 75–300 Mbps mulai Rp 185rb/bln',
    note: 'Jaringan aktif di beberapa koridor perumahan utama Kota Bogor (verifikasi per blok/jalan).',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'bgr-cibinong-sentul',
    name: 'Cibinong, Sentul City & Gunung Putri',
    cityGroup: 'Bogor',
    cityLabel: 'Kabupaten Bogor',
    district: 'Cibinong / Babakan Madang',
    subdistricts: ['Cibinong', 'Sentul City', 'Bojonggede', 'Gunung Putri', 'Kota Wisata'],
    propertyType: 'rumah',
    status: 'partial',
    maxSpeedMbps: 300,
    startingPriceLabel: 'Stream 75–300 Mbps mulai Rp 185rb/bln',
    note: 'Cakupan parsial di klaster perumahan Cibinong, Sentul, dan Kota Wisata. Cek ODP via Live Chat.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
  {
    id: 'bgr-cisarua',
    name: 'Cisarua / Puncak (Area Ekspansi)',
    cityGroup: 'Bogor',
    cityLabel: 'Kabupaten Bogor',
    district: 'Cisarua',
    subdistricts: ['Cisarua', 'Cipayung', 'Megamendung'],
    propertyType: 'rumah',
    status: 'expansion',
    maxSpeedMbps: 200,
    startingPriceLabel: 'Waiting list / cek perluasan ODP',
    note: 'Masuk tahap ekspansi jaringan berikutnya. Anda dapat menitipkan lokasi melalui Live Chat.',
    recommendedHref: '/promo-wifi-oxygen-185-ribu',
  },
];

const COVERAGE_FAQS = [
  {
    question: 'Bagaimana cara memastikan rumah atau apartemen saya benar-benar bisa dipasang Oxygen.id?',
    answer:
      'Ketik nama kecamatan, kelurahan, atau gedung apartemen pada kolom pencarian di atas untuk melihat indikasi cakupan wilayah. Setelah itu, klik tombol Live Chat dan kirim alamat lengkap (atau share lokasi patokan) agar admin mengecek ketersediaan port ODP terdekat secara real-time.',
  },
  {
    question: 'Area Jakarta Selatan mana saja yang menjadi cakupan utama Oxygen.id?',
    answer:
      'Wilayah utama Jakarta Selatan meliputi Tebet (termasuk Cervino Village), Pancoran & Kalibata (termasuk Kalibata City Residence), Mampang Prapatan & Kemang, Setiabudi/Kuningan, Pasar Minggu/Pejaten, serta cakupan parsial di Kebayoran, Cilandak, dan Jagakarsa.',
  },
  {
    question: 'Apakah Bekasi, Tangerang, dan Bogor sudah bisa mendaftar paket Stream mulai Rp 185rb/bln?',
    answer:
      'Ya, untuk rumah tapak yang sudah ter-cover jalur FTTH open-area di Bekasi (Galaxy, Pekayon, Summarecon, Bekasi Barat), Tangerang/Tangsel (BSD City, Bintaro Jaya, Ciputat, Pamulang), dan sebagian Kota/Kabupaten Bogor, Anda dapat mengajukan paket Stream 75–400 Mbps mulai Rp 185.000/bulan.',
  },
  {
    question: 'Bagaimana jika nama jalan atau apartemen saya belum ada di daftar pencarian?',
    answer:
      'Daftar di halaman ini adalah ringkasan area populer, bukan keseluruhan titik ODP lapangan. Tetap klik tombol Live Chat dan informasikan alamat lengkap Anda—sering kali jalur fiber baru sudah aktif di sekitar klaster meski belum tercantum di ringkasan web.',
  },
  {
    question: 'Bagaimana jika sudah membayar tetapi ternyata teknisi tidak bisa menarik kabel?',
    answer:
      'Anda dilindungi Jaminan Pengembalian Dana 100% tanpa potongan (maksimal 14 hari kerja) apabila setelah survei lapangan instalasi dinyatakan tidak dapat dilakukan.',
  },
];

function mapCityGroup(city: string): CoverageEntry['cityGroup'] | null {
  const c = city.toLowerCase();
  if (c.includes('jakarta selatan')) return 'Jakarta Selatan';
  if (c.includes('jakarta')) return 'Jakarta Lainnya';
  if (c.includes('bekasi')) return 'Bekasi';
  if (c.includes('tangerang')) return 'Tangerang';
  if (c.includes('bogor')) return 'Bogor';
  return null;
}

export default async function CekAreaOxygenPage() {
  const cms = await readCmsStore();

  const apartmentEntries: CoverageEntry[] = cms.apartments
    .map((apt): CoverageEntry | null => {
      const group = mapCityGroup(apt.city);
      if (!group) return null;
      return {
        id: `cms-${apt.id}`,
        name: apt.name,
        cityGroup: group,
        cityLabel: apt.city,
        district: apt.area,
        subdistricts: [apt.area, apt.towers],
        propertyType: 'apartemen',
        status: apt.odp_status === 'available' ? 'covered' : 'partial',
        maxSpeedMbps: apt.max_speed_mbps,
        startingPriceLabel: 'Prabayar Apartemen mulai Rp 297rb/bln (All-In)',
        note: `${apt.address}. ${
          apt.odp_status === 'available'
            ? 'Port in-building tersedia — konfirmasi nomor tower & lantai via Live Chat.'
            : 'Port terbatas — cek slot unit aktif via Live Chat.'
        }`,
        recommendedHref: '/wifi-apartemen-prabayar-oxygen',
      };
    })
    .filter((entry): entry is CoverageEntry => entry !== null);

  const allEntries: CoverageEntry[] = [...apartmentEntries, ...BASE_COVERAGE_ENTRIES];
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Cek Area Oxygen.id', item: PAGE_URL },
        ],
      },
      {
        '@type': 'WebApplication',
        '@id': `${PAGE_URL}#checker`,
        name: 'Pencarian Jangkauan Area WiFi Oxygen.id',
        url: PAGE_URL,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        inLanguage: 'id-ID',
        isAccessibleForFree: true,
        description:
          'Alat pencarian interaktif jangkauan fiber optik Oxygen.id untuk kecamatan, kelurahan, dan apartemen di Jakarta Selatan, Bekasi, Tangerang, dan Bogor.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
        provider: { '@id': `${baseUrl}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: COVERAGE_FAQS.map((item) => ({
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
        badgeText="Cek Jangkauan Fiber Optic"
        badgeIcon={<MapPin className="h-3.5 w-3.5" />}
        title="Cek Area Jangkauan WiFi Oxygen.id (Jabodetabek)"
        subtitle="Cari kecamatan, kelurahan, atau nama apartemen di Jakarta Selatan (Tebet, Pancoran, Mampang, Kalibata), Bekasi, Tangerang, dan Bogor—lalu verifikasi titik ODP langsung lewat Live Chat."
        bgImage="/images/banners/hero-main-bg.jpg"
      >
        <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
          <Link href="/" className="hover:text-orange-300 transition-colors">
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-white">Cek Area Oxygen.id</span>
        </nav>
      </PageHeroBanner>

      <div className="oxy-container mt-8 space-y-12">
        {/* Interactive Coverage Checker */}
        <CoverageCheckerClient entries={allEntries} />

        {/* Contextual SEO Region Guide */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
            <h2 className="text-base font-extrabold text-[#1A1D20]">Jakarta Selatan</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fokus cakupan kuat di <strong>Tebet</strong>, <strong>Pancoran</strong>,{' '}
              <strong>Kalibata</strong>, <strong>Mampang Prapatan</strong>, Kemang, Setiabudi, dan
              Pasar Minggu—untuk rumah tapak maupun apartemen seperti Cervino Village &amp; Kalibata
              City.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
            <h2 className="text-base font-extrabold text-[#1A1D20]">Bekasi</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Melayani Bekasi Selatan (Taman Galaxy, Pekayon, Grand Kamala Lagoon), Bekasi Utara
              (Summarecon), Bekasi Barat, Pondok Gede, serta klaster terpilih di Jatiasih &amp;
              Cibubur.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
            <h2 className="text-base font-extrabold text-[#1A1D20]">Tangerang &amp; Tangsel</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tersedia di BSD City (termasuk Casa de Parco), Bintaro Jaya Sektor 1–9, Ciputat,
              Pamulang, serta ruas terpilih di Gading Serpong, Karawaci, dan Ciledug.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
            <h2 className="text-base font-extrabold text-[#1A1D20]">Bogor</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Menjangkau area hunian utama Kota Bogor (Pajajaran, Bantarjati, Tanah Sareal, Yasmin)
              serta cakupan parsial Cibinong, Sentul City, dan Gunung Putri / Kota Wisata.
            </p>
          </div>
        </section>

        {/* Cross-linking cards to Promo, Apartemen, & Calculator */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/promo-wifi-oxygen-185-ribu"
            className="group rounded-3xl bg-white border border-slate-200 p-6 hover:border-[#C23B00] hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-extrabold text-[#C23B00]">
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                Rumah Tapak
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] transition-colors">
                Promo Stream 75 Mbps — Rp 185rb/bln
              </h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Unlimited tanpa FUP, gratis pinjam modem ONT Dual Band, dan info promo gratis
                instalasi.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C23B00]">
              Lihat Rincian Promo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/wifi-apartemen-prabayar-oxygen"
            className="group rounded-3xl bg-white border border-slate-200 p-6 hover:border-sky-600 hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-extrabold text-sky-800">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Apartemen / Close Area
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#1A1D20] group-hover:text-sky-800 transition-colors">
                WiFi Apartemen Prabayar — Rp 297rb/bln
              </h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Tanpa kontrak 1 tahun, bebas FUP, sudah termasuk gratis instalasi Rp 400rb, ONT, dan
                PPN 11%.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-800">
              Lihat Daftar Apartemen <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/kalkulator-wifi"
            className="group rounded-3xl bg-white border border-slate-200 p-6 hover:border-emerald-600 hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Belum Tahu Pilih Mbps?
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-[#1A1D20] group-hover:text-emerald-800 transition-colors">
                Kalkulator Kecepatan WiFi Rumah
              </h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Hitung kebutuhan 50, 100, atau 200 Mbps dari jumlah HP, laptop WFH, TV 4K, CCTV, dan
                lantai rumah.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
              Hitung Sekarang <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </section>

        {/* FAQ matching FAQPage JSON-LD */}
        <section
          aria-labelledby="faq-cek-area"
          className="mx-auto max-w-4xl rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            FAQ Jangkauan Area
          </span>
          <h2 id="faq-cek-area" className="mt-2.5 text-2xl font-extrabold text-[#1A1D20]">
            Pertanyaan Umum Cek Area &amp; Titik ODP Oxygen.id
          </h2>

          <div className="mt-6 space-y-3">
            {COVERAGE_FAQS.map((faq, idx) => (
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

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E293B] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="h-6 w-6 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-base sm:text-lg font-extrabold">
                  Butuh Pengecekan Titik ODP Tepat di Depan Rumah?
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Kirim alamat lengkap atau nama tower apartemen Anda—admin akan mengecek langsung
                  lewat Live Chat.
                </p>
              </div>
            </div>
            <TawkChatButton
              trackingSource="cek_area_bottom_cta"
              trackingEvent="click_cek_area"
              packageName="Cek Titik ODP Alamat"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Tanya Admin Live Chat</span>
            </TawkChatButton>
          </div>
        </section>
      </div>
    </div>
  );
}
