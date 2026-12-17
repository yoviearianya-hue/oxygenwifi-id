import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Flame,
  HelpCircle,
  MessageCircle,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { formatHotNewsDate, getAllHotNews } from '@/data/hotNews';
import { HOME_FAQS, toIsoDateWib, toJsonLd } from '@/lib/structured-data';
import {
  SITE_CONFIG,
  formatBillingCycle,
  formatIdr,
  toWebpSrc,
} from '@/lib/site-config';
import { HeroCarousel } from '@/components/HeroCarousel';
import { CoreProductShowcase } from '@/components/CoreProductShowcase';
import { ValuePropositions } from '@/components/ValuePropositions';
import { PromoHighlightSection } from '@/components/PromoHighlightSection';
import { MoraRepublicLogo } from '@/components/BrandLogos';
import { TawkChatButton } from '@/components/TawkChatButton';
import { CoverageAreaSection } from '@/components/CoverageAreaSection';
import { Promo1212Section } from '@/components/Promo1212Section';
import { PromoNataruSection } from '@/components/PromoNataruSection';
import { WhyOxygenSection } from '@/components/WhyOxygenSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { getPackageProductVisual } from '@/data/promo1212';

export const dynamic = 'force-dynamic';

const HOME_CANONICAL_URL = `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/`;

export const metadata: Metadata = {
  title: {
    absolute: SITE_CONFIG.seo.homeTitle,
  },
  description: SITE_CONFIG.seo.homeDescription,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_CONFIG.seo.homeTitle,
    description: SITE_CONFIG.seo.homeDescription,
    url: HOME_CANONICAL_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/images/banners/hero-main-bg.jpg`,
        width: 1280,
        height: 714,
        alt: 'Oxygen WiFi & Internet Rumah Unlimited Fiber Optik',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.seo.homeTitle,
    description: SITE_CONFIG.seo.homeDescription,
    images: [`${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/images/banners/hero-main-bg.jpg`],
  },
};

const REGISTRATION_FLOW = [
  { step: '1', title: 'Registrasi', desc: 'Pilih paket Stream & lengkapi alamat/identitas.' },
  { step: '2', title: 'ID Pelanggan Diterbitkan', desc: 'Verifikasi titik ODP & terbit ID resmi.' },
  { step: '3', title: 'Pembayaran Resmi', desc: 'Bayar lewat Virtual Account, QRIS, atau E-Wallet.' },
  { step: '4', title: 'Pemasangan & Aktivasi', desc: 'Teknisi datang pasang & WiFi langsung aktif.' },
];

export default async function HomePage() {
  const cms = await readCmsStore();
  const highlightPromo =
    cms.promos.find((p) => p.is_homepage_highlight) || cms.promos[0];
  const streamPackages = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'stream')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);
  const aptMonthlyPackages = cms.packages
    .filter(
      (p) =>
        p.status === 'active' &&
        p.category === 'apartment_mall' &&
        p.billing_cycle === 'monthly'
    )
    .sort((a, b) => a.speed_mbps - b.speed_mbps);
  const aptYearlyPackages = cms.packages
    .filter(
      (p) =>
        p.status === 'active' &&
        p.category === 'apartment_mall' &&
        p.billing_cycle === 'yearly'
    )
    .sort((a, b) => a.speed_mbps - b.speed_mbps);
  const latestNews = cms.news.slice(0, 3);
  const allHotNews = getAllHotNews();
  const hotNewsList = allHotNews.slice(0, 3);

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const activePackages = cms.packages.filter((p) => p.status === 'active');
  const homeSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${baseUrl}/#broadband-service`,
        name: 'OxygenWiFi.id 100% Fiber Optic Broadband Internet',
        serviceType: 'Fiber Optic Broadband Internet (FTTH)',
        description:
          'Layanan internet 100% Fiber Optic Unlimited Tanpa FUP untuk Perumahan (Stream 75–400 Mbps) serta Apartemen & Close Area Sistem Prabayar (Bulanan & Yearly).',
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        provider: {
          '@id': `${baseUrl}/#organization`,
        },
        url: `${baseUrl}/paket`,
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/#package-catalog`,
        name: 'Daftar Paket WiFi OxygenWiFi.id',
        numberOfItems: activePackages.length,
        itemListElement: activePackages.map((pkg, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@id': `${baseUrl}/#service-${pkg.id}`,
          },
        })),
      },
      ...activePackages.map((pkg) => ({
        '@type': 'Service',
        '@id': `${baseUrl}/#service-${pkg.id}`,
        name: pkg.name,
        description: pkg.tagline,
        serviceType: 'Internet Fiber Optic Unlimited Tanpa FUP',
        category:
          pkg.category === 'stream'
            ? 'WiFi Rumah (Perumahan)'
            : 'Internet Apartemen & Close Area Prabayar',
        image: `${baseUrl}/images/logo-oxygen.png`,
        brand: {
          '@type': 'Brand',
          name: SITE_CONFIG.brandName,
        },
        provider: {
          '@id': `${baseUrl}/#organization`,
        },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'IDR',
          price: pkg.price_idr,
          availability: 'https://schema.org/InStock',
          url:
            pkg.category === 'apartment_mall'
              ? `${baseUrl}/apartemen-prabayar`
              : `${baseUrl}/paket/stream`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: pkg.price_idr,
            priceCurrency: 'IDR',
            unitCode: pkg.billing_cycle === 'yearly' ? 'ANN' : 'MON',
            unitText: pkg.billing_cycle === 'yearly' ? 'tahun' : 'bulan',
          },
        },
      })),
      ...latestNews.map((article) => {
        const isoDate = toIsoDateWib(article.published_at);
        return {
          '@type': 'Article',
          '@id': `${baseUrl}/news/${article.slug}`,
          headline: article.title,
          description: article.excerpt,
          image: [`${baseUrl}${article.cover_image}`],
          datePublished: isoDate,
          dateModified: isoDate,
          author: {
            '@type': 'Organization',
            name: article.author,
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
          mainEntityOfPage: `${baseUrl}/news/${article.slug}`,
        };
      }),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homeSchemaGraph) }}
      />
      {/* 1. Hero Section, Carousel Kampanye & Quick Package Finder */}
      <HeroCarousel slides={cms.hero_slides} />

      {/* 2. Core Product Showcase — 3 Pilar Produk Utama (Resmi oxygen.id Visuals) */}
      <CoreProductShowcase />

      {/* 3. Key Value Propositions Grid — 6 Pilar Keunggulan */}
      <ValuePropositions />

      {/* 4. Promo Highlight Section — Promo Ajak Tetangga Oxygen Circle MGM */}
      {highlightPromo && <PromoHighlightSection promo={highlightPromo} />}

      {/* 4A. Promo Nataru 2026 Oxygen.id — Pricelist Oxylite 10–75 Mbps All-In PPN (Pulau Jawa) */}
      <PromoNataruSection variant="home" trackingPrefix="home" />

      {/* 4B. Promo 12.12 Oxygen.id — Redesigned Hero, 2 Kartu Paket & Strip Vidio Platinum */}
      <Promo1212Section variant="home" trackingPrefix="home" />

      {/* 4C. Keunggulan Jaringan Fiber Oxygen.id (WhyOxygenSection) */}
      <WhyOxygenSection />

      {/* 4D. Testimoni & Studi Kasus Pengguna (TestimonialsSection) */}
      <TestimonialsSection />

      {/* 5. Katalog Resmi Stream 75–400 Mbps + Alur Registrasi & Jaminan 100% */}
      <section className="py-16 bg-[#F5F7FA] border-t border-slate-200/70">
        <div className="oxy-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="inline-block rounded-full bg-orange-100/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                    Paket Internet Unlimited • Tanpa FUP, Tanpa Ribet
                  </span>
                  <MoraRepublicLogo surface="light" className="[&>img]:h-6" />
                </div>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                  WiFi Rumah Super Cepat (Stream 75 – 400 Mbps)
                </h2>
              </div>
              <Link
                href="/paket"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
              >
                Bandingkan Semua Paket
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {streamPackages.map((pkg) => {
              const visual = getPackageProductVisual(pkg);
              return (
                <div
                  key={pkg.id}
                  className={`group flex flex-col justify-between rounded-2xl bg-white overflow-hidden border shadow-xs hover:border-[#FF5500] hover:shadow-xl transition-all ${
                    pkg.badge === 'Terpopuler'
                      ? 'border-[#FF5500] ring-1 ring-[#FF5500]/25'
                      : 'border-slate-200/90'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                      <img
                        src={visual.src}
                        alt={visual.alt}
                        width={960}
                        height={540}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                        <span className="rounded-md bg-[#0F172A]/90 backdrop-blur-xs px-2 py-0.5 text-[11px] font-extrabold text-white">
                          {pkg.speed_mbps} Mbps
                        </span>
                        {pkg.badge && (
                          <span className="rounded-full bg-[#C23B00] px-2 py-0.5 text-[10px] font-extrabold text-white">
                            {pkg.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 pb-0">
                      <h3 className="text-lg font-extrabold text-[#1A1D20]">{pkg.name}</h3>

                      <div className="mt-2.5 pb-3 border-b border-slate-100">
                        {pkg.normal_price_idr && (
                          <p className="text-xs text-slate-400 line-through">
                            {formatIdr(pkg.normal_price_idr)}
                          </p>
                        )}
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-extrabold text-[#C23B00]">
                            {formatIdr(pkg.price_idr)}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500">
                            {formatBillingCycle(pkg.billing_cycle)}
                          </span>
                        </div>
                        {pkg.speed_mbps === 300 && (
                          <p className="mt-1 text-[10px] font-bold text-[#4C1D95]">
                            Promo 12.12 AP 12+12: setara Rp 137rb/bln*
                          </p>
                        )}
                        {pkg.speed_mbps === 400 && (
                          <p className="mt-1 text-[10px] font-bold text-[#4C1D95]">
                            Promo 12.12 AP 12+12: setara Rp 160rb/bln*
                          </p>
                        )}
                      </div>

                      <ul className="mt-3 space-y-1.5">
                        {pkg.features.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#C23B00] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 pt-4">
                    <TawkChatButton
                      trackingSource="home_stream_pasang"
                      trackingParams={{ package_id: pkg.id }}
                      packageName={pkg.name}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pilih Paket • Live Chat</span>
                    </TawkChatButton>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Alur Registrasi & Jaminan Pengembalian Dana 100% (Flyer Spec) */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-7 border border-slate-200 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00] mb-4">
                Alur Registrasi Resmi OxygenWiFi.id
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {REGISTRATION_FLOW.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-slate-50 p-3.5 border border-slate-200/80"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#C23B00] text-xs font-extrabold text-white">
                      {item.step}
                    </span>
                    <h3 className="mt-2.5 text-xs font-extrabold text-[#1A1D20]">{item.title}</h3>
                    <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] p-6 sm:p-7 text-white flex flex-col justify-between shadow-xl">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    Jaminan Pengembalian Dana
                  </span>
                  <h3 className="mt-0.5 text-2xl font-extrabold text-amber-300">100% Tanpa Potongan</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Jika pemasangan tidak dapat dilakukan, dana akan dikembalikan 100% tanpa
                    potongan, maksimal 14 hari kerja.
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-emerald-300">
                  Sales Resmi {SITE_CONFIG.contactPersonName} • Online
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <TawkChatButton
                    trackingSource="home_guarantee_chat"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-5 py-2 text-xs font-extrabold text-white shadow-md hover:bg-[#A63200] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tanya via Live Chat</span>
                  </TawkChatButton>
                </div>
              </div>
            </div>
          </div>

          {/* 5B. Katalog Resmi Apartemen & Close Area (Gambar 2 — Sistem Prabayar) */}
          <div className="mt-14 rounded-3xl bg-white p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    <Building2 className="h-3.5 w-3.5 text-sky-400" />
                    Sistem Prabayar • Bebas FUP
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-800">
                    Gratis Instalasi (Rp 400rb), Sewa ONT &amp; PPN 11%
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                  Paket Apartemen &amp; Close Area (Internet Only)
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Internet Si Paling Cepat &amp; Stabil Unlimited tanpa batasan kuota — Harga Tetap
                  Tidak Berubah!
                </p>
              </div>
              <Link
                href="/paket/apartment-mall"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
              >
                Detail Apartemen &amp; Daftar Gedung
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-orange-50 via-white to-emerald-50/70 p-4 border border-slate-200/80 flex flex-col items-center">
                <img
                  src="/images/promo-apartemen-prabayar.webp"
                  alt="Daftar Harga Paket Apartemen & Close Area Sistem Prabayar OxygenWiFi.id"
                  width={520}
                  height={794}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[320px] h-auto rounded-xl object-contain shadow-md ring-1 ring-slate-200"
                />
                <div className="mt-4 flex w-full flex-col gap-2">
                  <TawkChatButton
                    trackingSource="home_apt_flyer_daftar"
                    packageName="Paket Apartemen & Close Area (Prabayar)"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-[#A63200] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Daftar via Live Chat</span>
                  </TawkChatButton>
                  <Link
                    href="/apartemen-prabayar"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
                  >
                    <span>Info Apartemen Tanpa Kontrak</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {/* Bulanan */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-emerald-700 mb-3">
                    Paket Internet Only — Bulanan (/Bulan)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {aptMonthlyPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#FF5500] hover:bg-white transition-all flex flex-col justify-between"
                      >
                        <div>
                          <span className="inline-block rounded-md bg-emerald-700 px-2 py-0.5 text-[11px] font-extrabold text-white">
                            {pkg.speed_mbps} Mbps
                          </span>
                          <div className="mt-2.5 text-lg font-extrabold text-[#1A1D20]">
                            {formatIdr(pkg.price_idr)}
                          </div>
                          <div className="text-[11px] font-semibold text-slate-500">/bulan</div>
                        </div>
                        <div className="mt-3">
                          <TawkChatButton
                            trackingSource="home_apt_monthly_pasang"
                            trackingParams={{ package_id: pkg.id }}
                            packageName={pkg.name}
                            className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-[#C23B00] py-2 text-[11px] font-extrabold text-white hover:bg-[#A63200] transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Pilih • Live Chat</span>
                          </TawkChatButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Yearly */}
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-700 mb-3">
                    Paket Internet Only — Yearly (/Tahun • Hemat 2 Bulan)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {aptYearlyPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 hover:border-[#FF5500] hover:bg-white transition-all flex flex-col justify-between"
                      >
                        <div>
                          <span className="inline-block rounded-md bg-[#0F172A] px-2 py-0.5 text-[11px] font-extrabold text-white">
                            {pkg.speed_mbps} Mbps Yearly
                          </span>
                          <div className="mt-2.5 text-lg font-extrabold text-[#C23B00]">
                            {formatIdr(pkg.price_idr)}
                          </div>
                          <div className="text-[11px] font-semibold text-slate-500">/tahun</div>
                        </div>
                        <div className="mt-3">
                          <TawkChatButton
                            trackingSource="home_apt_yearly_pilih"
                            trackingParams={{ package_id: pkg.id }}
                            packageName={pkg.name}
                            className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-slate-900 py-2 text-[11px] font-extrabold text-white hover:bg-[#C23B00] transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Yearly • Live Chat</span>
                          </TawkChatButton>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-[#0F172A] to-emerald-900 p-4 text-xs text-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong className="text-amber-300">Sudah Termasuk:</strong> Gratis Biaya
                    Instalasi (normal Rp 400.000), Sewa ONT &amp; PPN 11%
                  </span>
                  <span className="font-extrabold text-white uppercase tracking-wider">
                    Harga Tetap Tidak Berubah • Bebas FUP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Official oxygen.id 3D Visual Action Cards (Tanpa Selfcare) */}
      <section className="py-14 bg-white">
        <div className="oxy-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <TawkChatButton
              trackingSource="home_3d_card_rumah_daftar"
              packageName="Internet Perumahan (Stream)"
              aria-label="Internet Rumah — Daftar Sekarang via Live Chat"
              className="group block w-full overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 text-left"
            >
              <img
                src="/images/oxygen/card-home.webp"
                alt="Internet Rumah — Daftar Sekarang"
                width={640}
                height={340}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </TawkChatButton>
            <TawkChatButton
              trackingSource="home_3d_card_apt_daftar"
              packageName="Internet Apartemen & Close Area (Prabayar)"
              aria-label="Internet Apartemen & Close Area — Daftar Sekarang via Live Chat"
              className="group block w-full overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 text-left"
            >
              <img
                src="/images/oxygen/card-apartment.webp"
                alt="Internet Apartemen & Close Area — Daftar Sekarang"
                width={640}
                height={340}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </TawkChatButton>
            <Link
              href="/paket"
              className="group overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              <img
                src="/images/oxygen/card-caripaket.webp"
                alt="Cek Paket Internet — Lihat Paket"
                width={640}
                height={340}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </Link>
            <TawkChatButton
              trackingSource="home_3d_card_live_chat"
              aria-label="Berlangganan Sekarang — Buka Live Chat Sales Yovi Oxygen"
              className="group block w-full overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 text-left"
            >
              <img
                src="/images/oxygen/card-whatsapp.webp"
                alt="Berlangganan Sekarang — Live Chat Sales OxygenWiFi.id"
                width={640}
                height={340}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </TawkChatButton>
          </div>

          {/* Utility Action Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <TawkChatButton
              trackingSource="home_utility_daftar"
              trackingEvent="click_cek_area"
              className="rounded-2xl border border-slate-200 p-4 hover:border-[#C23B00] flex items-center gap-3.5 text-left transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 text-[#C23B00]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Cek Area &amp; Daftar via Live Chat</h3>
                <p className="text-xs text-slate-500">
                  Web Chat langsung di website • Online &amp; respon cepat
                </p>
              </div>
            </TawkChatButton>
            <Link
              href="/bantuan/cara-bayar"
              className="rounded-2xl border border-slate-200 p-4 hover:border-[#FF5500] flex items-center gap-3.5 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Info Cara Bayar Resmi</h3>
                <p className="text-xs text-slate-500">Virtual Account, QRIS, E-Wallet &amp; Gerai Ritel</p>
              </div>
            </Link>
            <Link
              href="/promo/oxygen-circle-mgm"
              className="rounded-2xl border border-slate-200 p-4 hover:border-[#FF5500] flex items-center gap-3.5 transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#1A1D20]">Promo Oxygen Circle</h3>
                <p className="text-xs text-slate-500">Ajak tetangga &amp; dapat potongan Rp 100.000</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6B. Hot News & Panduan Terbaru (3 Artikel Terbaru + Direct Hub Links) */}
      <section className="py-16 bg-white border-t border-slate-200/70">
        <div className="oxy-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                Hot News &amp; Panduan
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                Hot News &amp; Panduan Terbaru
              </h2>
              <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                Ulasan praktis seputar promo Stream 75 Mbps, perhitungan kebutuhan bandwidth
                keluarga, checklist memilih provider fiber, hingga apartemen prabayar tanpa kontrak.
              </p>
            </div>
            <Link
              href="/hot-news"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
            >
              <span>Lihat Semua Hot News ({allHotNews.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotNewsList.map((hn) => (
              <article
                key={hn.id}
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200/90 overflow-hidden shadow-xs hover:border-[#FF5500] hover:bg-white hover:shadow-xl transition-all flex flex-col"
              >
                <Link
                  href={`/hot-news/${hn.slug}`}
                  className="relative aspect-[16/9] overflow-hidden bg-slate-900 block"
                >
                  <img
                    src={hn.coverImage}
                    alt={hn.coverAlt}
                    width={hn.coverWidth}
                    height={hn.coverHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {hn.isFeatured && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      Featured
                    </span>
                  )}
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                      <span className="font-extrabold text-[#C23B00]">{hn.category}</span>
                      <span className="inline-flex items-center gap-1 text-slate-500 font-semibold">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {hn.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-[#1A1D20] leading-snug group-hover:text-[#C23B00] transition-colors line-clamp-2">
                      <Link href={`/hot-news/${hn.slug}`}>{hn.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {hn.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-medium">
                      {formatHotNewsDate(hn.publishedDate)}
                    </span>
                    <Link
                      href={`/hot-news/${hn.slug}`}
                      className="inline-flex items-center gap-1 font-extrabold text-[#C23B00]"
                    >
                      <span>Baca Artikel</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F5F7FA] border border-slate-200 px-5 py-4">
            <p className="text-xs sm:text-sm font-semibold text-slate-700">
              Siap memilih kecepatan internet fiber yang pas untuk rumah atau apartemen Anda?
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/paket"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <span>Lihat Daftar Paket &amp; Harga</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/kalkulator-wifi"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
              >
                <span>Hitung di Kalkulator WiFi</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Latest News Section */}
      <section className="py-16 bg-[#F5F7FA] border-t border-slate-200/70">
        <div className="oxy-container">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                <Newspaper className="h-3.5 w-3.5 text-[#C23B00]" />
                News &amp; Pembaruan
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                Berita Terbaru OxygenWiFi.id
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline"
            >
              Semua Berita
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-slate-900">
                  <img
                    src={toWebpSrc(item.cover_image)}
                    alt={item.title}
                    width={720}
                    height={402}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-bold text-[#C23B00]">{item.category}</span>
                      <span>•</span>
                      <span>
                        {new Date(item.published_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-[#1A1D20] leading-snug group-hover:text-[#C23B00] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]">
                    Baca Selengkapnya
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7B. Ringkasan FAQ Utama (selaras dengan schema FAQPage di <head>) */}
      <section className="py-14 bg-white border-t border-slate-200/80">
        <div className="oxy-container max-w-4xl">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                <HelpCircle className="h-3.5 w-3.5" />
                Pertanyaan Umum
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                FAQ Seputar OxygenWiFi.id
              </h2>
            </div>
            <Link
              href="/faq-pemasangan"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
            >
              Semua FAQ
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
              >
                <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#C23B00]" />
                </summary>
                <p className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Company Identity, Contact & Legal Links */}
      <section className="py-10 bg-white border-t border-slate-200/80">
        <div className="oxy-container">
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                Profil Perusahaan &amp; Kepatuhan Resmi
              </p>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1A1D20]">
                {SITE_CONFIG.legalCorporateName} — {SITE_CONFIG.brandName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pelajari profil jaringan MoraRepublic, hubungi kontak person resmi{' '}
                {SITE_CONFIG.contactPersonName} via WhatsApp, atau baca ketentuan layanan &amp;
                kebijakan privasi UU PDP kami.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <Link
                href="/tentang-kami"
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-800 hover:border-[#FF5500] hover:text-[#C23B00] transition-colors"
              >
                Tentang Kami (About)
              </Link>
              <TawkChatButton
                trackingSource="home_company_hubungi_kami"
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-800 hover:border-[#FF5500] hover:text-[#C23B00] transition-colors"
              >
                Hubungi Kami (Live Chat)
              </TawkChatButton>
              <Link
                href="/syarat-ketentuan"
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-800 hover:border-[#FF5500] hover:text-[#C23B00] transition-colors"
              >
                Syarat &amp; Ketentuan (Terms &amp; Legal)
              </Link>
              <Link
                href="/privacy"
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-800 hover:border-[#FF5500] hover:text-[#C23B00] transition-colors"
              >
                Kebijakan Privasi (Privacy)
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* 8B. Ringkasan Cakupan Area Jaringan Oxygen WiFi */}
      <CoverageAreaSection variant="compact" trackingPrefix="home" />

      {/* 9. Panduan & Layanan Internet Oxygen (Crawl Hub Sebelum Footer) */}
      <section
        aria-labelledby="crawl-hub-heading"
        className="py-12 bg-[#F5F7FA] border-t border-slate-200/80"
      >
        <div className="oxy-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                Navigasi Cepat Layanan &amp; Edukasi
              </p>
              <h2
                id="crawl-hub-heading"
                className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1A1D20]"
              >
                Panduan &amp; Layanan Internet Oxygen
              </h2>
            </div>
            <Link
              href="/kalkulator-wifi"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
            >
              <span>Hitung Kebutuhan Mbps di Kalkulator WiFi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/paket"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#C23B00]">
                  <Wifi className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] leading-snug transition-colors">
                  Daftar Harga Paket WiFi Rumah Unlimited
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Katalog lengkap paket perumahan Stream 75–400 Mbps 100% fiber optik tanpa FUP.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]">
                <span>Lihat Semua Paket</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/apartemen-prabayar"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-sky-600 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1A1D20] group-hover:text-sky-700 leading-snug transition-colors">
                  Paket WiFi Apartemen Prabayar Tanpa Kontrak
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Internet apartemen fleksibel mulai Rp 297rb/bln, gratis instalasi, ONT &amp; PPN 11%.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-sky-700">
                <span>Cek Apartemen Prabayar</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/faq-pemasangan"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-600 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1A1D20] group-hover:text-emerald-700 leading-snug transition-colors">
                  Syarat, Biaya Pasang &amp; Ketentuan Perangkat ONT
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Informasi lengkap proses registrasi, instalasi kabel fiber, hingga garansi pengembalian dana.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                <span>Baca FAQ Pemasangan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/hot-news"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Flame className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] leading-snug transition-colors">
                  Artikel &amp; Tips Jaringan Fiber Optik 2026
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Panduan teknis Wi-Fi 7, efek FUP, hitung biaya setahun, dan tips sinyal rumah 2 lantai.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]">
                <span>Jelajahi Hot News</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
