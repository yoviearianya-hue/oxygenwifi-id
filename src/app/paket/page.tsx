import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, Calculator, ChevronDown, HelpCircle } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { PackageCard } from '@/components/PackageCard';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { CoverageAreaSection } from '@/components/CoverageAreaSection';
import { Promo1212Section } from '@/components/Promo1212Section';
import { PromoNataruSection } from '@/components/PromoNataruSection';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/paket`;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ segment?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasQuery = Boolean(params.segment);

  return {
    title: {
      absolute: 'Tarif & Harga Paket Oxygen WiFi 2026 | Promo Pasang Baru',
    },
    description:
      'Daftar tarif Oxygen internet & harga paket WiFi rumah terbaru mulai 75–400 Mbps unlimited tanpa FUP. Cek promo oxygen internet resmi & pasang sekarang!',
    alternates: {
      canonical: PAGE_URL,
    },
    robots: hasQuery ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: 'Tarif & Harga Paket Oxygen WiFi 2026 | Promo Pasang Baru',
      description:
        'Daftar tarif Oxygen internet & harga paket WiFi rumah terbaru mulai 75–400 Mbps unlimited tanpa FUP. Cek promo oxygen internet resmi & pasang sekarang!',
      url: PAGE_URL,
      siteName: SITE_CONFIG.brandName,
      locale: 'id_ID',
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/images/banners/banner-stream-400.jpg`,
          width: 1280,
          height: 714,
          alt: 'Tarif dan Harga Paket Oxygen WiFi 2026',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Tarif & Harga Paket Oxygen WiFi 2026 | Promo Pasang Baru',
      description:
        'Daftar tarif Oxygen internet & harga paket WiFi rumah terbaru mulai 75–400 Mbps unlimited tanpa FUP plus promo pemasangan baru.',
      images: [`${BASE_URL}/images/banners/banner-stream-400.jpg`],
    },
  };
}

const TABS = [
  { key: 'all', label: 'Semua Paket', href: '/paket' },
  { key: 'stream', label: 'Perumahan (Stream 75–400)', href: '/paket/stream' },
  { key: 'apartment_mall', label: 'Apartemen & Close Area (Prabayar)', href: '/paket/apartment-mall' },
];

const PAKET_TRANSACTIONAL_FAQS = [
  {
    question: 'Berapa tarif dan harga paket Oxygen internet rumah terbaru?',
    answer:
      'Tarif resmi paket perumahan Oxygen WiFi (seri Stream 100% fiber optik unlimited tanpa FUP) dimulai dari Stream 75 Mbps Rp 185.000/bulan, Stream 100 Mbps Rp 199.000/bulan, Stream 200 Mbps Rp 242.000/bulan, Stream 300 Mbps Rp 306.000/bulan, hingga Stream 400 Mbps Rp 356.000/bulan. Spesial Promo 12.12 (8–31 Desember 2026), tersedia skema Advance Payment 3 Get 1 (Stream 300 Rp 827.027 / After PPN Rp 918.000; Stream 400 Rp 962.162 / After PPN Rp 1.068.000) dan 12 Get 12 untuk 24 bulan aktif (Stream 300 Rp 3.308.108 / After PPN Rp 3.672.000 setara Rp 137.838/bln; Stream 400 Rp 3.848.649 / After PPN Rp 4.272.000 setara Rp 160.360/bln). Untuk apartemen & close area, tersedia paket prabayar mulai Rp 297.000/bulan all-in.',
  },
  {
    question: 'Bagaimana cara daftar WiFi Oxygen dan alur pemasangannya?',
    answer:
      'Anda dapat daftar WiFi Oxygen secara online langsung lewat tombol Live Chat di website ini atau menghubungi tim sales resmi Yovi Oxygen (0817 9088 885) dengan menyebutkan alamat lengkap atau nama apartemen. Setelah slot port ODP terkonfirmasi tersedia secara real-time, proses dilanjutkan dengan registrasi data, penerbitan ID pelanggan resmi, pembayaran ke kanal pembayaran resmi perusahaan, dan penjadwalan teknisi hingga layanan WiFi aktif.',
  },
  {
    question: 'Apa saja promo pasang baru Oxygen internet yang berlaku bulan ini?',
    answer:
      'Selama periode 8–31 Desember 2026 berlaku Promo 12.12 berupa Advance Payment 3 Get 1 dan 12 Get 12 untuk Stream 300 & 400 Mbps, serta Promo Add-On Vidio Platinum hanya Rp 39.000 per 3 bulan (After PPN Rp 43.290) yang berlaku untuk semua paket Oxygen.id. Selain itu tersedia program ajak tetangga Oxygen Circle (MGM) potongan tagihan Rp 100.000, opsi Apartemen Prabayar Yearly hemat setara 2 bulan, dan Jaminan Pengembalian Dana 100% tanpa potongan apabila pemasangan tidak dapat dilakukan sesuai syarat dan ketentuan.',
  },
  {
    question: 'Apakah layanan Oxygen WiFi tersedia di area Tendean Jakarta Selatan dan Bandung?',
    answer:
      'Ya, jaringan fiber optik Oxygen WiFi melayani area Jakarta Selatan termasuk koridor Mampang, Tendean, Tebet, Pancoran, Kuningan, serta wilayah DKI Jakarta lainnya, Bandung & Cimahi, dan Bodetabek (Bogor, Depok, Tangerang, Bekasi). Karena ketersediaan port ODP bergantung pada titik tiang atau jalur shaft di lokasi Anda, klik tombol Cek Ketersediaan ODP Alamat Anda agar tim sales memeriksa titik alamat secara real-time.',
  },
];

export default async function PaketOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ segment?: string }>;
}) {
  const params = await searchParams;
  const segment = params.segment === 'apartemen' ? 'apartemen' : params.segment === 'rumah' ? 'rumah' : 'all';
  const cms = await readCmsStore();

  const activePackages = cms.packages.filter((p) => {
    if (p.status !== 'active') return false;
    if (segment === 'apartemen') {
      return p.category === 'apartment_mall';
    }
    if (segment === 'rumah') {
      return p.category === 'stream';
    }
    return true;
  });

  const paketSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Tarif & Harga Paket Oxygen WiFi', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: PAKET_TRANSACTIONAL_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(paketSchemaGraph) }}
      />
      <PageHeroBanner
        badgeText="Paket & Harga OxygenWiFi.id"
        title={
          segment === 'apartemen'
            ? 'Paket Apartemen & Close Area (Prabayar)'
            : segment === 'rumah'
            ? 'Paket Internet Perumahan (Stream 75–400 Mbps)'
            : 'Katalog Lengkap Paket Perumahan & Apartemen'
        }
        subtitle="Pilih WiFi Rumah Super Cepat (Stream 75–400 Mbps mulai Rp 185rb/bln) atau Paket Prabayar Apartemen & Close Area (Bulanan Rp 297rb & Yearly Rp 2,97jt). Semua 100% Fiber Optic Bebas FUP."
        bgImage="/images/banners/banner-stream-400.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#0F172A]/85 to-[#1E293B]/60"
      >
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <Link
              key={tab.key}
              href={tab.href}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                tab.key === 'all'
                  ? 'bg-[#FF5500] text-white shadow-md shadow-orange-500/25'
                  : 'bg-white/10 border border-white/15 text-slate-100 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </PageHeroBanner>

      <div className="oxy-container mt-10 space-y-10">
        {/* Promo Nataru 2026 Oxygen.id — Oxylite 10–75 Mbps All-In PPN (Khusus Area Pulau Jawa) */}
        <PromoNataruSection variant="full" trackingPrefix="paket" />

        {/* Promo 12.12 Oxygen.id — AP 3 Get 1, AP 12 Get 12 & Add-On Vidio Platinum */}
        <Promo1212Section variant="full" trackingPrefix="paket" />

        {/* Helper Banner -> /kalkulator-wifi */}
        <section
          aria-label="Panduan memilih kecepatan WiFi"
          className="rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#0F172A] p-5 sm:p-7 text-white shadow-lg border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C23B00] text-white shadow-md">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                Bingung menentukan Mbps? Hitung di Kalkulator WiFi
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Masukkan jumlah HP, laptop WFH, Smart TV 4K, CCTV, dan kondisi 1 atau 2 lantai
                untuk mendapat rekomendasi kecepatan yang akurat.
              </p>
            </div>
          </div>
          <Link
            href="/kalkulator-wifi"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md hover:bg-[#A63200] transition-colors"
          >
            <span>Buka Kalkulator WiFi</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Segment Filter Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Link
              href="/paket"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Semua Segmen
            </Link>
            <Link
              href="/paket/stream"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'rumah'
                  ? 'bg-[#FF5500] text-white border-[#FF5500]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Perumahan (Stream)
            </Link>
            <Link
              href="/apartemen-prabayar"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'apartemen'
                  ? 'bg-[#FF5500] text-white border-[#FF5500]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Apartemen / Close Area
            </Link>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Menampilkan {activePackages.length} paket aktif
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        {/* Cakupan Area Layanan Oxygen WiFi (Jakarta Selatan / Tendean, DKI, Bandung & Cimahi, Bodetabek) */}
        <CoverageAreaSection variant="full" trackingPrefix="paket" />

        {/* FAQ Transaksional (selaras 1:1 dengan JSON-LD FAQPage Schema) */}
        <section
          id="faq-paket"
          aria-labelledby="paket-faq-heading"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs space-y-5 scroll-mt-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                FAQ Tarif, Daftar &amp; Cakupan Area
              </span>
              <h2
                id="paket-faq-heading"
                className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
              >
                Pertanyaan Umum Seputar Harga &amp; Pendaftaran Oxygen WiFi
              </h2>
            </div>
            <Link
              href="/faq-pemasangan"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
            >
              <span>Baca Panduan &amp; FAQ Pemasangan Lengkap</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3">
            {PAKET_TRANSACTIONAL_FAQS.map((faq, idx) => (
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

        {/* Contextual Hot News Guides for Stream 75 & Apartemen */}
        <section
          aria-labelledby="paket-guides-heading"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="paket-guides-heading"
              className="text-lg font-extrabold text-[#1A1D20] flex items-center gap-2"
            >
              <BookOpen className="h-5 w-5 text-[#C23B00]" aria-hidden="true" />
              <span>Panduan &amp; Ulasan Paket Sebelum Berlangganan</span>
            </h2>
            <Link
              href="/hot-news"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00] hover:underline"
            >
              <span>Semua Artikel Hot News</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/hot-news/promo-wifi-75-mbps-185-ribu-desember-2026"
              className="group rounded-2xl bg-orange-50/60 border border-orange-200/80 p-4 hover:border-[#C23B00] transition-colors flex items-start justify-between gap-3"
            >
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C23B00]">
                  Ulasan Stream 75 Mbps
                </span>
                <div className="mt-1 text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                  Rincian Promo WiFi 75 Mbps Rp 185 Ribu/Bulan &amp; Gratis Instalasi
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Pelajari rincian biaya bulanan, kebijakan tanpa FUP, dan perbandingan hemat
                  Stream 75 hingga 400 Mbps untuk perumahan.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#C23B00] mt-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/hot-news/solusi-wifi-apartemen-prabayar-tanpa-kontrak"
              className="group rounded-2xl bg-sky-50/60 border border-sky-200/80 p-4 hover:border-sky-600 transition-colors flex items-start justify-between gap-3"
            >
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                  Ulasan Paket Apartemen
                </span>
                <div className="mt-1 text-sm font-extrabold text-[#1A1D20] group-hover:text-sky-700">
                  Solusi WiFi Apartemen Prabayar Tanpa Kontrak Mulai Rp 297 Ribu
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Simak fleksibilitas sistem prabayar all-in (instalasi, sewa ONT &amp; PPN 11%)
                  untuk penyewa jangka pendek maupun opsi Yearly hemat 2 bulan.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-sky-700 mt-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
