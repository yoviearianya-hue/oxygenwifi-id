import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen, Calculator } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';
import { PackageCard } from '@/components/PackageCard';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/paket`;

export const metadata: Metadata = {
  title: 'Semua Paket & Harga Internet Unlimited',
  description:
    'Daftar lengkap paket resmi OxygenWiFi.id: Perumahan Stream 75–400 Mbps mulai Rp 185rb/bln dan Apartemen / Close Area Prabayar mulai Rp 297rb/bln atau Yearly Rp 2,97jt/thn Bebas FUP.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Semua Paket & Harga Internet Unlimited | OxygenWiFi.id',
    description:
      'Katalog lengkap paket WiFi rumah Stream 75–400 Mbps mulai Rp 185rb/bln dan paket apartemen prabayar mulai Rp 297rb/bln tanpa FUP.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/banners/banner-stream-400.jpg`,
        width: 1280,
        height: 714,
        alt: 'Daftar Paket dan Harga OxygenWiFi.id',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Semua Paket & Harga Internet Unlimited | OxygenWiFi.id',
    description:
      'Paket WiFi rumah Stream 75–400 Mbps dan apartemen prabayar bebas FUP mulai Rp 185rb/bln.',
    images: [`${BASE_URL}/images/banners/banner-stream-400.jpg`],
  },
};

const TABS = [
  { key: 'all', label: 'Semua Paket', href: '/paket' },
  { key: 'stream', label: 'Perumahan (Stream 75–400)', href: '/paket/stream' },
  { key: 'apartment_mall', label: 'Apartemen & Close Area (Prabayar)', href: '/paket/apartment-mall' },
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

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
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

      <div className="oxy-container mt-10 space-y-8">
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
              href="/paket?segment=rumah"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'rumah'
                  ? 'bg-[#FF5500] text-white border-[#FF5500]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Perumahan (Stream)
            </Link>
            <Link
              href="/paket?segment=apartemen"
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
