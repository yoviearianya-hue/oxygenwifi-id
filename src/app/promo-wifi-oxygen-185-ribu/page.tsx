import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Cpu,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG, formatIdr } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

const PAGE_URL = 'https://oxygenwifi.id/promo-wifi-oxygen-185-ribu';

export const metadata: Metadata = {
  title: 'Promo WiFi Oxygen 185 Ribu/Bulan — Stream 75 Mbps Unlimited Tanpa FUP',
  description:
    'Promo paket WiFi rumah Oxygen.id Stream 75 Mbps mulai Rp 185.000/bulan. 100% Fiber Optic unlimited tanpa FUP, info promo gratis instalasi, modem ONT Dual Band, dan garansi refund 100%.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Promo WiFi Oxygen 185 Ribu — Stream 75 Mbps Tanpa FUP | OxygenWiFi.id',
    description:
      'Rincian lengkap promo WiFi rumah Stream 75 Mbps mulai Rp 185.000/bln, perbandingan paket 75–400 Mbps, benefit tanpa FUP, gratis instalasi promo, dan FAQ.',
    url: PAGE_URL,
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://oxygenwifi.id/images/banners/banner-stream-400.jpg',
        width: 1280,
        height: 714,
        alt: 'Promo WiFi Oxygen Stream 75 Mbps mulai Rp 185.000 per bulan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Promo WiFi Oxygen 185 Ribu/Bulan — Stream 75 Mbps Tanpa FUP',
    description:
      'Internet rumah 100% Fiber Optic 75 Mbps mulai Rp 185.000/bln tanpa FUP, gratis pinjam modem ONT Dual Band, dan garansi refund 100%.',
    images: ['https://oxygenwifi.id/images/banners/banner-stream-400.jpg'],
  },
};

const PROMO_FAQS = [
  {
    question: 'Apa saja yang didapat dari Promo WiFi Oxygen Stream 75 Mbps Rp 185.000/bulan?',
    answer:
      'Anda mendapatkan koneksi internet rumah 100% Fiber Optic (FTTH) kecepatan hingga 75 Mbps unlimited tanpa batas kuota (tanpa FUP), gratis pinjam modem ONT WiFi Dual Band (2,4 GHz & 5 GHz), dukungan layanan pelanggan, serta jaminan pengembalian dana 100% (maksimal 14 hari kerja) apabila pemasangan di lokasi ternyata tidak dapat dilakukan.',
  },
  {
    question: 'Apakah paket Stream 75 Mbps benar-benar tanpa FUP (kecepatan tidak turun di akhir bulan)?',
    answer:
      'Ya. Seluruh paket Stream Oxygen.id menggunakan sistem True Unlimited tanpa FUP (Fair Usage Policy), sehingga kecepatan tidak otomatis diturunkan meski pemakaian data bulanan untuk streaming, WFH, atau unduhan keluarga tinggi.',
  },
  {
    question: 'Bagaimana ketentuan gratis biaya instalasi pada promo WiFi Oxygen 185 ribu?',
    answer:
      'Promo pembebasan atau keringanan biaya instalasi berlaku sesuai program periode berjalan dan kelayakan titik ODP/FAT di alamat pemasangan (dengan panjang tarikan kabel standar). Untuk memastikan status promo gratis instalasi di klaster rumah Anda, silakan konfirmasi alamat langsung melalui Live Chat admin sebelum registrasi.',
  },
  {
    question: 'Apakah harga Rp 185.000/bulan berlaku juga untuk apartemen?',
    answer:
      'Harga Rp 185.000/bulan untuk Stream 75 Mbps ditujukan khusus segmen rumah tapak / perumahan (area open). Untuk penghuni gedung apartemen & close area, tersedia paket khusus Apartemen Prabayar mulai Rp 297.000/bulan yang sudah bersih termasuk gratis instalasi (normal Rp 400.000), sewa ONT, dan PPN 11%.',
  },
  {
    question: 'Cukupkah kecepatan 75 Mbps untuk WFH, Zoom, CCTV, dan streaming TV?',
    answer:
      'Untuk 1–4 penghuni dengan sekitar 5–8 perangkat aktif bersamaan (1–2 laptop meeting HD, 3–4 smartphone, 1 Smart TV Full HD/4K, dan 1–2 CCTV), 75 Mbps sudah nyaman. Jika di rumah sering menyala 2 TV 4K serentak atau banyak unduhan game besar, selisih tipis ke Stream 100 Mbps (Rp 199.000/bln) atau Stream 200 Mbps (Rp 242.000/bln) lebih lega.',
  },
  {
    question: 'Bagaimana cara cek apakah rumah saya sudah ter-cover dan berapa lama proses pasang?',
    answer:
      'Anda dapat mengirim titik alamat lengkap via Live Chat agar admin memverifikasi ketersediaan port ODP terdekat secara real-time. Setelah registrasi, ID Pelanggan terbit, dan pembayaran resmi selesai, teknisi menjadwalkan instalasi sesuai slot yang dipilih.',
  },
];

const REGISTRATION_STEPS = [
  {
    step: '01',
    title: 'Cek Titik ODP Alamat',
    desc: 'Sebutkan kecamatan, kelurahan, atau patokan alamat lewat Live Chat untuk verifikasi port fiber terdekat.',
  },
  {
    step: '02',
    title: 'Registrasi & ID Pelanggan',
    desc: 'Lengkapi data pemasangan Stream 75 Mbps (atau tier pilihan) hingga Nomor ID Pelanggan resmi diterbitkan.',
  },
  {
    step: '03',
    title: 'Pembayaran Resmi',
    desc: 'Selesaikan pembayaran lewat Virtual Account bank, QRIS, E-Wallet, atau gerai ritel Alfamart/Indomaret.',
  },
  {
    step: '04',
    title: 'Pemasangan & Aktivasi',
    desc: 'Teknisi menarik kabel fiber optik, memasang modem ONT Dual Band, dan memastikan WiFi aktif optimal.',
  },
];

const DEVICE_FIT_MAP: Record<number, string> = {
  75: '5 – 8 perangkat aktif',
  100: '8 – 12 perangkat aktif',
  200: '12 – 18 perangkat aktif',
  300: '16 – 22 perangkat aktif',
  400: '20+ perangkat & kantor rumah',
};

export default async function PromoWifi185RibuPage() {
  const cms = await readCmsStore();
  const streamPackages = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'stream')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);

  const stream75 = streamPackages.find((p) => p.speed_mbps === 75) || streamPackages[0];
  const basePrice = stream75?.price_idr ?? 185000;
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Promo', item: `${baseUrl}/promo` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Promo WiFi Oxygen 185 Ribu',
            item: PAGE_URL,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service-stream-75`,
        name: 'Promo WiFi Oxygen.id Stream 75 Mbps (Mulai Rp 185.000/bulan)',
        serviceType: 'Fiber Optic Broadband Internet (FTTH)',
        description:
          'Paket internet rumah 100% Fiber Optic Oxygen.id Stream 75 Mbps mulai Rp 185.000/bulan, Unlimited tanpa FUP, gratis pinjam modem ONT WiFi Dual Band, dan garansi refund 100%.',
        category: 'WiFi Rumah (Perumahan)',
        image: `${baseUrl}/images/logo-oxygen.png`,
        brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
        provider: { '@id': `${baseUrl}/#organization` },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        offers: {
          '@type': 'Offer',
          price: basePrice,
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
          url: PAGE_URL,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: basePrice,
            priceCurrency: 'IDR',
            unitCode: 'MON',
            unitText: 'bulan',
          },
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: PROMO_FAQS.map((item) => ({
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
        badgeText="Promo Perumahan • Stream 75 Mbps"
        badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
        title="Promo WiFi Oxygen 185 Ribu/Bulan — Stream 75 Mbps Tanpa FUP"
        subtitle="Internet rumah 100% Fiber Optic (FTTH) berkecepatan hingga 75 Mbps mulai Rp 185.000/bulan. True Unlimited tanpa penurunan kecepatan, gratis pinjam modem ONT Dual Band, promo gratis instalasi*, dan jaminan refund 100%."
        bgImage="/images/banners/banner-stream-400.jpg"
      >
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-orange-300 transition-colors">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/promo" className="hover:text-orange-300 transition-colors">
              Promo
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">Promo WiFi 185 Ribu</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <TawkChatButton
              trackingSource="promo_185_hero_chat"
              packageName="Promo Stream 75 Mbps (Rp 185.000/bln)"
              className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Klaim Promo via Live Chat</span>
            </TawkChatButton>
            <Link
              href="/#cek-area"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/25 transition-colors"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Cek Area Alamat Saya</span>
            </Link>
          </div>
        </div>
      </PageHeroBanner>

      <div className="oxy-container mt-10 space-y-12">
        {/* Highlight Price & Benefit Breakdown */}
        <section
          aria-labelledby="rincian-stream-75"
          className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#0F172A] p-7 sm:p-9 text-white flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Paling Hemat • Perumahan
              </span>
              <h2 id="rincian-stream-75" className="mt-4 text-2xl sm:text-3xl font-extrabold">
                Oxygen.id Stream 75 Mbps
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Setara ±{formatIdr(Math.round(basePrice / 75))}/Mbps — pas untuk keluarga kecil,
                WFH harian, dan streaming stabil tanpa kuota.
              </p>

              <div className="mt-6 rounded-2xl bg-white/10 border border-white/15 p-5">
                <div className="text-xs font-semibold text-orange-300 uppercase tracking-wider">
                  Tarif Promo Mulai
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                    {formatIdr(basePrice)}
                  </span>
                  <span className="text-sm font-semibold text-slate-300">/bulan</span>
                </div>
                <p className="mt-2 text-[11px] text-slate-300 leading-relaxed">
                  *Syarat &amp; ketentuan promo area berlaku. Konfirmasi total tagihan &amp; status
                  gratis instalasi di alamat Anda bersama admin via Live Chat.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <TawkChatButton
                trackingSource="promo_185_card_daftar"
                packageName="Stream 75 (Rp 185.000/bln)"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Daftar Stream 75 via Live Chat</span>
              </TawkChatButton>
              <Link
                href="/kalkulator-wifi"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 border border-white/20 px-5 py-2.5 text-xs font-bold text-slate-100 hover:bg-white/20 transition-colors"
              >
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Uji apakah 75 Mbps cukup di Kalkulator WiFi</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-9 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
                Rincian Fitur &amp; Keunggulan Paket 185 Ribu
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Dirancang sebagai paket pembuka jaringan 100% serat optik MoraRepublic yang jujur
                soal kapasitas—tanpa kuota tersembunyi dan tanpa penurunan kecepatan otomatis di
                pertengahan bulan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4 space-y-1.5">
                <Wifi className="h-5 w-5 text-[#C23B00]" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Unlimited Tanpa FUP</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dipakai rapat Zoom, sekolah online, streaming Smart TV, maupun CCTV cloud setiap
                  hari tanpa khawatir kena batas FUP.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4 space-y-1.5">
                <Cpu className="h-5 w-5 text-[#C23B00]" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Modem ONT Dual Band</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Gratis pinjam perangkat modem ONT WiFi (2,4 GHz untuk jangkauan jauh &amp; 5 GHz
                  untuk kecepatan penuh dekat router).
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4 space-y-1.5">
                <Sparkles className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Promo Gratis Instalasi*</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tersedia program pembebasan biaya instalasi standar sesuai periode &amp; area
                  promo aktif. Bisa digabung referral Oxygen Circle Rp 100.000.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4 space-y-1.5">
                <ShieldCheck className="h-5 w-5 text-sky-700" aria-hidden="true" />
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Garansi Refund 100%</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jika hasil survei lapangan menyatakan pemasangan tidak bisa dilakukan, dana
                  dikembalikan penuh tanpa potongan (maks. 14 hari kerja).
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#8A2900]">Tips Hemat Tambahan:</strong> Sudah punya tetangga
              atau saudara yang memakai Oxygen.id? Gunakan program{' '}
              <Link
                href="/promo/oxygen-circle-mgm"
                className="font-extrabold text-[#C23B00] underline"
              >
                Oxygen Circle (MGM)
              </Link>{' '}
              untuk mendapatkan potongan tagihan <strong>Rp 100.000</strong>. Tinggal di gedung
              apartemen? Lihat{' '}
              <Link
                href="/apartemen-prabayar"
                className="font-extrabold text-[#C23B00] underline"
              >
                Paket Apartemen Prabayar mulai Rp 297rb/bln
              </Link>
              .
            </div>
          </div>
        </section>

        {/* Full Package Comparison Table */}
        <section
          aria-labelledby="tabel-perbandingan-stream"
          className="rounded-3xl bg-white border border-slate-200/90 shadow-xs p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                Perbandingan Katalog Perumahan
              </span>
              <h2
                id="tabel-perbandingan-stream"
                className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
              >
                Bandingkan Stream 75 Mbps (185rb) dengan Paket Lainnya
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Perhatikan selisih harga per bulan antar tier—bila selisih Rp 14.000 memberi tambahan
                25 Mbps ke Stream 100, Anda bisa langsung menimbang mana yang paling pas.
              </p>
            </div>
            <Link
              href="/paket"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
            >
              <span>Lihat Semua Paket</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#0F172A] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Nama Paket
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Kecepatan
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Harga / Bulan
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Biaya / Mbps
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Ideal Untuk
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    FUP &amp; ONT
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-right">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {streamPackages.map((pkg) => {
                  const is75 = pkg.speed_mbps === 75;
                  const perMbps = Math.round(pkg.price_idr / Math.max(pkg.speed_mbps, 1));
                  return (
                    <tr
                      key={pkg.id}
                      className={is75 ? 'bg-orange-50/70' : 'bg-white hover:bg-slate-50/80'}
                    >
                      <th scope="row" className="px-4 py-3.5 font-extrabold text-[#1A1D20]">
                        <div className="flex items-center gap-2">
                          <span>{pkg.name}</span>
                          {is75 && (
                            <span className="rounded-full bg-[#C23B00] px-2 py-0.5 text-[10px] font-extrabold text-white">
                              Promo 185rb
                            </span>
                          )}
                          {!is75 && pkg.badge === 'Terpopuler' && (
                            <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-extrabold text-white">
                              Terpopuler
                            </span>
                          )}
                        </div>
                      </th>
                      <td className="px-4 py-3.5 font-bold text-slate-800 whitespace-nowrap">
                        Up to {pkg.speed_mbps} Mbps
                      </td>
                      <td className="px-4 py-3.5 font-extrabold text-[#C23B00] whitespace-nowrap">
                        {formatIdr(pkg.price_idr)}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                        ±{formatIdr(perMbps)}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {DEVICE_FIT_MAP[pkg.speed_mbps] || 'Multi-perangkat'}
                      </td>
                      <td className="px-4 py-3.5 text-emerald-800 font-semibold whitespace-nowrap">
                        Tanpa FUP • Free ONT
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <TawkChatButton
                          trackingSource="promo_185_compare_table"
                          trackingParams={{ package_id: pkg.id }}
                          packageName={`${pkg.name} (${formatIdr(pkg.price_idr)}/bln)`}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                            is75
                              ? 'bg-[#C23B00] text-white hover:bg-[#A63200]'
                              : 'bg-[#0F172A] text-white hover:bg-[#C23B00]'
                          }`}
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pilih</span>
                        </TawkChatButton>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Fit Guidance & 4-Step Flow */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#1A1D20]">
              Siapa yang Paling Cocok Memakai Stream 75 Mbps?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dengan kecepatan unduh efektif ±8,4 MB/detik (<em>75 Mbps ÷ 8 dengan efisiensi ~90%</em>
              ), paket Rp 185.000/bulan ini cocok untuk:
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Pasangan muda atau keluarga 2–4 orang</strong> dengan 5–8 perangkat aktif
                  bersamaan (HP, laptop, dan 1 Smart TV).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Pekerja remote / WFH &amp; mahasiswa</strong> yang rutin mengikuti rapat
                  Zoom/Google Meet HD sambil mengunggah dokumen kerja.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Rumah 1 lantai dengan 1–2 kamera CCTV online</strong> yang memantau rumah
                  24 jam tanpa mengganggu browsing harian.
                </span>
              </li>
            </ul>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Masih ragu? Hitung otomatis berdasarkan jumlah HP, laptop, TV 4K, CCTV, dan lantai di{' '}
              <Link href="/kalkulator-wifi" className="font-bold text-[#C23B00] hover:underline">
                Kalkulator Kecepatan WiFi
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#1A1D20]">
                Alur Pemasangan Resmi (4 Langkah)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Transparan tanpa biaya tak terduga—pembayaran hanya melalui kanal resmi setelah ID
                Pelanggan diterbitkan.
              </p>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {REGISTRATION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#F5F7FA] border border-slate-200/80 p-4"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#C23B00] text-[11px] font-extrabold text-white">
                      {item.step}
                    </span>
                    <h3 className="mt-2.5 text-sm font-extrabold text-[#1A1D20]">{item.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
              <TawkChatButton
                trackingSource="promo_185_bottom_cek_area"
                trackingEvent="click_cek_area"
                packageName="Cek Area — Promo Stream 75 Mbps (Rp 185.000/bln)"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#C23B00] transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cek Area via Live Chat</span>
              </TawkChatButton>
              <Link
                href="/apartemen-prabayar"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
              >
                <span>Khusus Apartemen Prabayar (297rb)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section matching FAQPage JSON-LD */}
        <section
          aria-labelledby="faq-promo-185"
          className="mx-auto max-w-4xl rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            FAQ Promo 185 Ribu
          </span>
          <h2 id="faq-promo-185" className="mt-2.5 text-2xl font-extrabold text-[#1A1D20]">
            Pertanyaan Umum Seputar Promo Stream 75 Mbps
          </h2>

          <div className="mt-6 space-y-3">
            {PROMO_FAQS.map((faq, idx) => (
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
            <div>
              <h3 className="text-base sm:text-lg font-extrabold">
                Siap Pasang Stream 75 Mbps (Rp 185.000/bln)?
              </h3>
              <p className="mt-1 text-xs text-slate-300">
                Tanyakan ketersediaan port ODP &amp; promo gratis instalasi di alamat rumah Anda
                lewat Live Chat.
              </p>
            </div>
            <TawkChatButton
              trackingSource="promo_185_bottom_cta"
              packageName="Promo Stream 75 Mbps (Rp 185.000/bln)"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat Admin Live Chat</span>
            </TawkChatButton>
          </div>
        </section>
      </div>
    </div>
  );
}
