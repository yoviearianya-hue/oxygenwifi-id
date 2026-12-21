import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Calculator, Flame, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { getAllHotNews, getFeaturedHotNews } from '@/data/hotNews';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { HotNewsIndexClient } from '@/components/HotNewsIndexClient';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/hot-news`;

export const metadata: Metadata = {
  title: {
    absolute: 'Hot News — Promo Terbaru, Info Layanan & Panduan WiFi | OxygenWiFi.id',
  },
  description:
    'Kumpulan berita promo WiFi Oxygen.id terbaru Desember 2026, ulasan paket Stream 75 Mbps Rp 185rb, apartemen prabayar tanpa kontrak, serta panduan teknis optimasi WiFi rumah.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hot News — Promo Terbaru & Panduan WiFi | OxygenWiFi.id',
    description:
      'Ulasan orisinal promo WiFi 75 Mbps Rp 185rb/bln, apartemen prabayar tanpa kontrak, beda true unlimited vs FUP, dan tips sinyal WiFi rumah 2 lantai.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/banners/banner-stream-400.webp`,
        width: 1280,
        height: 714,
        alt: 'Hot News OxygenWiFi.id — Promo & Panduan WiFi Fiber Optic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hot News — Promo & Panduan WiFi | OxygenWiFi.id',
    description:
      'Artikel orisinal seputar promo WiFi fiber tanpa FUP, apartemen prabayar, dan tips optimasi router rumah.',
    images: [`${BASE_URL}/images/banners/banner-stream-400.webp`],
  },
};

export default function HotNewsPage() {
  const articles = getAllHotNews();
  const featured = getFeaturedHotNews();

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Hot News', item: PAGE_URL },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: 'Hot News OxygenWiFi.id',
        description:
          'Portal artikel orisinal berisi update promo internet fiber, informasi layanan apartemen prabayar, dan panduan teknis optimasi WiFi rumah.',
        inLanguage: 'id-ID',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: articles.length,
          itemListElement: articles.map((article, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${BASE_URL}/hot-news/${article.slug}`,
            name: article.title,
          })),
        },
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
        badgeText="Hot News • Update & Panduan Orisinal"
        badgeIcon={<Flame className="h-3.5 w-3.5" aria-hidden="true" />}
        badgeTone="orange"
        title="Hot News OxygenWiFi.id"
        subtitle="Rangkuman promo WiFi fiber terbaru, ulasan info layanan apartemen prabayar tanpa kontrak, serta panduan teknis praktis agar koneksi di rumah selalu stabil tanpa drama."
        bgImage="/images/banners/hero-main-bg.webp"
      >
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-orange-300 transition-colors">
                Beranda
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-500">/</li>
            <li aria-current="page" className="text-orange-300 font-bold">
              Hot News
            </li>
          </ol>
        </nav>
      </PageHeroBanner>

      <div className="oxy-container mt-10 space-y-12">
        <HotNewsIndexClient articles={articles} featured={featured} />

        {/* Editorial Guide & Direct SSR Topical Index */}
        <section
          aria-labelledby="hot-news-editorial-guide"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-5"
        >
          <div className="max-w-3xl">
            <h2
              id="hot-news-editorial-guide"
              className="text-lg sm:text-xl font-extrabold text-[#1A1D20]"
            >
              Panduan Editorial Jaringan Fiber Optik &amp; Promo Oxygen.id ({articles.length} Artikel)
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Seluruh artikel di portal Hot News OxygenWiFi.id disusun orisinal oleh tim praktisi
              jaringan untuk membantu pemilik rumah, pekerja remote (WFH), gamer, dan penghuni
              apartemen memilih kapasitas internet fiber yang tepat tanpa jebakan FUP maupun biaya
              tersembunyi.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-1.5">
              <div className="font-extrabold text-[#C23B00]">Simulasi Promo &amp; Tarif 2026</div>
              <p className="text-slate-600 leading-relaxed">
                Panduan memilih{' '}
                <Link
                  href="/hot-news/panduan-memilih-paket-oxylite-nataru-2026-area-jawa"
                  className="font-bold text-[#1A1D20] underline hover:text-[#C23B00]"
                >
                  Promo Nataru 2026 Oxylite Pulau Jawa
                </Link>
                , paket Stream mulai Rp 185rb/bln, hingga total biaya internet setahun penuh.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-1.5">
              <div className="font-extrabold text-sky-800">Pemasangan, ODP &amp; Apartemen</div>
              <p className="text-slate-600 leading-relaxed">
                Panduan lapangan{' '}
                <Link
                  href="/hot-news/cara-cek-jalur-odp-fiber-optic-sebelum-pasang-wifi"
                  className="font-bold text-[#1A1D20] underline hover:text-sky-700"
                >
                  cek jalur ODP/FAT sebelum pasang WiFi
                </Link>
                , izin kerja teknisi gedung (BM), dan opsi apartemen prabayar tanpa penalti kontrak.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-1.5">
              <div className="font-extrabold text-emerald-800">Edukasi FUP, Ping &amp; Sinyal</div>
              <p className="text-slate-600 leading-relaxed">
                Bedah teknis{' '}
                <Link
                  href="/hot-news/perbedaan-wifi-true-unlimited-tanpa-fup-vs-fup"
                  className="font-bold text-[#1A1D20] underline hover:text-emerald-700"
                >
                  perbedaan True Unlimited tanpa FUP vs FUP
                </Link>
                , upload simetris 1:1, serta optimasi sinyal WiFi rumah 2 lantai.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-linking ke halaman utama layanan */}
        <section aria-label="Tautan layanan terkait" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/promo-nataru-2026"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#C23B00]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#C23B00] uppercase">Promo Nataru 2026</div>
                <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                  Oxylite 10–75 Mbps Mulai Rp 116.550/bln
                </div>
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 shrink-0 text-slate-400 group-hover:text-[#C23B00]" aria-hidden="true" />
          </Link>

          <Link
            href="/apartemen-prabayar"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-sky-600 hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-sky-700 uppercase">Apartemen</div>
                <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20] group-hover:text-sky-700">
                  Prabayar Rp 297rb Tanpa Kontrak
                </div>
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 shrink-0 text-slate-400 group-hover:text-sky-700" aria-hidden="true" />
          </Link>

          <Link
            href="/kalkulator-wifi"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-600 hover:shadow-md transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-emerald-700 uppercase">Alat Interaktif</div>
                <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20] group-hover:text-emerald-700">
                  Kalkulator Kecepatan WiFi
                </div>
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 shrink-0 text-slate-400 group-hover:text-emerald-700" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
