import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  OXYLITE_JAWA_PACKAGES,
  OXYLITE_NON_JAWA_PACKAGES,
  PROMO_NATARU_FAQS,
  PROMO_NATARU_META,
} from '@/data/promoNataru';
import { SITE_CONFIG, buildWhatsAppUrl, formatIdr } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { PromoNataruSection } from '@/components/PromoNataruSection';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppLogo } from '@/components/BrandLogos';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/promo-nataru-2026`;

export const metadata: Metadata = {
  title: {
    absolute: 'Promo Nataru & 12:12 Oxygen WiFi: Oxylite Mulai Rp 116rb',
  },
  description:
    'Pricelist Desember 2026: Oxylite Jawa Rp 116.550 & Non-Jawa Rp 127.650 all-in pajak, Stream Bulan Ke-2 Rp 134.561, & Spesial 12:12 Bayar 12 Gratis 12.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Promo Nataru & 12:12 Oxygen WiFi: Oxylite Mulai Rp 116rb',
    description:
      'Promo Internet Rumah s.d. 31 Des 2026: Oxylite Jawa & Non-Jawa sudah termasuk pajak & gratis pasang, Stream 200/300/400 Bulan Kedua Rp 134.561, serta Spesial 12:12.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/dashboard/hero-festive-nataru.webp`,
        width: 1600,
        height: 720,
        alt: PROMO_NATARU_META.flyerAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Promo Nataru & 12:12 Oxygen WiFi: Oxylite Mulai Rp 116rb',
    description:
      'Oxylite Jawa/Non-Jawa mulai Rp 116.550 all-in pajak, Stream Bulan Ke-2 Rp 134.561 & 12:12 Bayar 12 Gratis 12 s.d. 31 Des 2026.',
    images: [`${BASE_URL}/images/dashboard/hero-festive-nataru.webp`],
  },
};

const CLAIM_STEPS = [
  {
    step: '01',
    title: 'Kirim Alamat / Sharelock',
    desc: 'Kirim nama jalan, RT/RW, atau pin Google Maps alamat rumah Anda (Area Jawa atau Non-Jawa) via Live Chat atau WA 0817 9088 885.',
  },
  {
    step: '02',
    title: 'Cek Jalur ODP 5 Menit',
    desc: 'Agen resmi MoraRepublic memverifikasi slot port ODP fiber optik Oxygen.id terdekat dari lokasi Anda secara real-time.',
  },
  {
    step: '03',
    title: 'Pilih Paket Sesuai Kebutuhan',
    desc: 'Pilih Oxylite (10–75 Mbps), Stream (75–400 Mbps + Bulan Ke-2 Rp 134.561), atau Spesial 12:12 Bayar 12 Gratis 12.',
  },
  {
    step: '04',
    title: 'Gratis Pasang & Garansi 100%',
    desc: 'Teknisi memasang modem ONT gratis tanpa FUP; dilindungi Jaminan Pengembalian Dana 100% tanpa potongan.',
  },
];

export default function PromoNataru2026Page() {
  const allOxyliteOffers = [...OXYLITE_JAWA_PACKAGES, ...OXYLITE_NON_JAWA_PACKAGES];
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Promo', item: `${BASE_URL}/promo` },
          { '@type': 'ListItem', position: 3, name: 'Promo Nataru & Desember 2026', item: PAGE_URL },
        ],
      },
      {
        '@type': 'OfferCatalog',
        '@id': `${PAGE_URL}#offer-catalog`,
        name: 'Pricelist Promo Internet Rumah Desember & Nataru 2026 — Oxylite Jawa & Non-Jawa',
        url: PAGE_URL,
        numberOfItems: allOxyliteOffers.length,
        itemListElement: allOxyliteOffers.map((pkg) => ({
          '@type': 'Offer',
          name: `${pkg.name} (${pkg.region === 'jawa' ? 'Area Jawa' : 'Area Non-Jawa'})`,
          description: `WiFi Fiber ${pkg.name} ${pkg.speedMbps} Mbps Unlimited Tanpa FUP, gratis pemasangan & sudah termasuk pajak.`,
          url: PAGE_URL,
          price: pkg.priceAllInIdr,
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: pkg.priceAllInIdr,
            priceCurrency: 'IDR',
            unitCode: 'MON',
            unitText: 'bulan',
            valueAddedTaxIncluded: true,
          },
          itemOffered: {
            '@type': 'Service',
            name: `${pkg.name} — ${pkg.speedMbps} Mbps`,
            serviceType: 'Internet Fiber Optic Unlimited Tanpa FUP',
            provider: { '@id': `${BASE_URL}/#organization` },
          },
          seller: { '@id': `${BASE_URL}/#organization` },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: PROMO_NATARU_FAQS.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: toJsonLd(schemaGraph) }}
      />

      <div className="oxy-container pt-6 sm:pt-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-[#C23B00] transition-colors">
                Beranda
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/promo" className="hover:text-[#C23B00] transition-colors">
                Promo
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-extrabold text-[#C23B00]">
              Promo Nataru 2026 Oxylite
            </li>
          </ol>
        </nav>

        {/* Main Hero + 7 Oxylite Cards */}
        <PromoNataruSection variant="detail" trackingPrefix="nataru_page" isPageHero />

        {/* Complete Comparison Table */}
        <section
          aria-labelledby="tabel-pricelist-nataru"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Tabel Pricelist Lengkap Area Jawa vs Area Non-Jawa
              </span>
              <h2
                id="tabel-pricelist-nataru"
                className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20]"
              >
                Perbandingan Tarif Oxylite (Sudah Termasuk Pajak &amp; Gratis Pemasangan)
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Seluruh nominal di bawah adalah harga bersih per bulan, unlimited, tanpa FUP, dan
                sudah termasuk pajak. Berlaku hingga 31 Desember 2026.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800 shrink-0">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Area Jawa &amp; Non-Jawa
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#0F172A] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-extrabold uppercase text-xs">
                    Kecepatan / Paket
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold uppercase text-xs">
                    Harga Area Jawa / Bln
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold uppercase text-xs">
                    Harga Area Non-Jawa / Bln
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold uppercase text-xs">
                    Kapasitas Ideal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {OXYLITE_JAWA_PACKAGES.map((pkgJawa, idx) => {
                  const pkgNonJawa = OXYLITE_NON_JAWA_PACKAGES[idx];
                  return (
                    <tr
                      key={pkgJawa.id}
                      className={
                        pkgJawa.isBestSeller
                          ? 'bg-orange-50/85 font-semibold'
                          : 'hover:bg-slate-50/70 transition-colors'
                      }
                    >
                      <td className="px-4 py-3.5 font-extrabold text-[#1A1D20]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span>{pkgJawa.name}</span>
                          {pkgJawa.badge && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                                pkgJawa.isBestSeller
                                  ? 'bg-[#C23B00] text-white'
                                  : 'bg-emerald-700 text-white'
                              }`}
                            >
                              {pkgJawa.badge}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-black text-[#C23B00]">
                        {formatIdr(pkgJawa.priceAllInIdr)}
                      </td>
                      <td className="px-4 py-3.5 font-black text-slate-900">
                        {pkgNonJawa ? formatIdr(pkgNonJawa.priceAllInIdr) : '-'}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {pkgJawa.recommendedDevices} — {pkgJawa.idealFor}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4-Step Registration Stepper */}
        <section
          aria-labelledby="cara-daftar-nataru"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-6"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Alur Pemasangan Cepat
            </span>
            <h2
              id="cara-daftar-nataru"
              className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20]"
            >
              4 Langkah Daftar Promo Nataru 2026 Melalui Agen Resmi
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLAIM_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-2.5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#C23B00] text-xs font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="text-sm font-extrabold text-[#1A1D20]">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#0F172A] p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Hubungi Agen Resmi MoraRepublic (PT Ekamas Mora Republik Tbk)
              </div>
              <p className="text-sm sm:text-base font-extrabold">
                Siap pasang Oxylite Nataru di rumah Anda? Cek jalur ODP Pulau Jawa sekarang!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <TawkChatButton
                trackingSource="nataru_stepper_live_chat"
                trackingEvent="click_cek_area"
                packageName="Promo Nataru 2026 Oxylite (Khusus Pulau Jawa)"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cek Area via Live Chat</span>
              </TawkChatButton>
              <a
                href={buildWhatsAppUrl(
                  'Halo Yovi Oxygen, saya ingin cek ketersediaan ODP dan daftar Promo Nataru 2026 Oxylite di Pulau Jawa.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12783C] px-5 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#0E6030] transition-colors"
              >
                <WhatsAppLogo framed className="h-4 w-4" />
                <span>Yovi — {SITE_CONFIG.contactPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 5 FAQ Accordion matching FAQPage JSON-LD */}
        <section
          aria-labelledby="faq-promo-nataru"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-5"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-800">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              FAQ Promo Nataru 2026
            </span>
            <h2
              id="faq-promo-nataru"
              className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20]"
            >
              Pertanyaan yang Sering Diajukan Seputar Paket Oxylite Nataru
            </h2>
          </div>

          <div className="space-y-3">
            {PROMO_NATARU_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
              >
                <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#C23B00]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Contextual Internal Links */}
        <section aria-label="Tautan layanan terkait" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/paket/stream"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] transition-colors flex flex-col justify-between gap-2"
          >
            <div>
              <div className="text-xs font-extrabold text-[#C23B00] uppercase">Kecepatan Ultra</div>
              <div className="mt-1 text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                Paket Stream (75–400 Mbps)
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Pilihan rumah tapak mulai Rp 185.000/bln Unlimited Tanpa FUP.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]">
              <span>Lihat Paket Stream</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/kalkulator-wifi"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-600 transition-colors flex flex-col justify-between gap-2"
          >
            <div>
              <div className="text-xs font-extrabold text-emerald-700 uppercase flex items-center gap-1">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Simulasi Mbps
              </div>
              <div className="mt-1 text-sm font-extrabold text-[#1A1D20] group-hover:text-emerald-700">
                Kalkulator Kecepatan WiFi
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Tentukan apakah rumah cocok Oxylite 25, 50, atau 75 Mbps.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
              <span>Hitung Sekarang</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/apartemen-prabayar"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-sky-600 transition-colors flex flex-col justify-between gap-2"
          >
            <div>
              <div className="text-xs font-extrabold text-sky-700 uppercase flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Hunian Vertikal
              </div>
              <div className="mt-1 text-sm font-extrabold text-[#1A1D20] group-hover:text-sky-700">
                WiFi Apartemen Prabayar
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Mulai Rp 297rb/bln all-in tanpa ikatan kontrak 1 tahun.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-sky-700">
              <span>Lihat Paket Apartemen</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="/faq-pemasangan"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-slate-700 transition-colors flex flex-col justify-between gap-2"
          >
            <div>
              <div className="text-xs font-extrabold text-slate-700 uppercase flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Panduan Pasang
              </div>
              <div className="mt-1 text-sm font-extrabold text-[#1A1D20]">
                FAQ Pemasangan &amp; ONT
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Syarat pasang baru, ketentuan ONT &amp; garansi refund 100%.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-800">
              <span>Baca FAQ Lengkap</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </div>
    </div>
  );
}
