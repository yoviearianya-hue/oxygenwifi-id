import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Sparkles,
  Wifi,
} from 'lucide-react';
import {
  PROMO_1212_CLAIM_STEPS,
  PROMO_1212_DEDICATED_FAQS,
  PROMO_1212_GROUPS,
  PROMO_1212_META,
  PROMO_1212_SIMULATION_ROWS,
  PROMO_1212_VIDIO_ADDON,
} from '@/data/promo1212';
import { SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { Promo1212Section } from '@/components/Promo1212Section';
import { VidioPlatinumBanner } from '@/components/VidioPlatinumBanner';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppLogo } from '@/components/BrandLogos';

interface Promo1212FullPageContentProps {
  canonicalUrl: string;
}

export function Promo1212FullPageContent({ canonicalUrl }: Promo1212FullPageContentProps) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const offers = [
    ...PROMO_1212_GROUPS.flatMap((group) =>
      group.tiers.map((tier) => ({
        '@type': 'Offer',
        name: tier.planName,
        description: `${group.title}: setara Rp ${tier.equivalentMonthlyBeforePpn.toLocaleString('id-ID')}/bln sebelum PPN, total bayar di depan Rp ${tier.priceBeforePpn.toLocaleString('id-ID')} (After PPN 11%: Rp ${tier.priceAfterPpn.toLocaleString('id-ID')}) untuk ${group.totalActiveMonths} bulan aktif tanpa FUP.`,
        priceCurrency: 'IDR',
        price: tier.priceBeforePpn,
        validFrom: '2026-12-08',
        priceValidUntil: '2026-12-31',
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
        itemOffered: {
          '@type': 'Service',
          name: `Oxygen WiFi Stream ${tier.speedMbps} Mbps (${group.code})`,
          serviceType: 'Internet Fiber Optic Unlimited Tanpa FUP',
          provider: { '@id': `${baseUrl}/#organization` },
        },
      }))
    ),
    {
      '@type': 'Offer',
      name: PROMO_1212_VIDIO_ADDON.title,
      description:
        'Promo Add-On Vidio Platinum Rp 39.000 untuk 3 bulan aktif (After PPN Rp 43.290, setara Rp 13.000/bulan) berlaku untuk semua paket Oxygen.id.',
      priceCurrency: 'IDR',
      price: PROMO_1212_VIDIO_ADDON.promo3MonthsBeforePpn,
      validFrom: '2026-12-08',
      priceValidUntil: '2026-12-31',
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
      itemOffered: {
        '@type': 'Service',
        name: 'Add-On Vidio Platinum Oxygen.id (3 Bulan)',
        serviceType: 'OTT Video Streaming Add-On',
        provider: { '@id': `${baseUrl}/#organization` },
      },
    },
  ];

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Promo', item: `${baseUrl}/promo` },
          { '@type': 'ListItem', position: 3, name: 'Promo 12.12 Oxygen.id', item: canonicalUrl },
        ],
      },
      {
        '@type': 'OfferCatalog',
        '@id': `${canonicalUrl}#offer-catalog`,
        name: 'Katalog Flash Promo 12.12 Oxygen.id (8–31 Desember 2026)',
        description:
          'Daftar penawaran resmi Promo 12.12 Oxygen.id: Advance Payment 3 Get 1, Advance Payment 12 Get 12 untuk Stream 300 & 400 Mbps, serta Add-On Vidio Platinum 3 Bulan.',
        url: canonicalUrl,
        itemListElement: offers,
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: PROMO_1212_DEDICATED_FAQS.map((faq) => ({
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
    <div className="bg-[#F5F7FA] min-h-screen pb-24">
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
            <li aria-current="page" className="font-bold text-[#1A1D20]">
              Promo 12.12 Oxygen.id
            </li>
          </ol>
        </nav>

        {/* 1. Redesigned Hero Banner (H1) + 2 Advance Payment Package Cards */}
        <Promo1212Section
          variant="dedicated"
          trackingPrefix="promo1212_page"
          showVidioStrip={false}
          isPageHero
        />

        {/* 2. Tabel Simulasi Penghematan Transparan */}
        <section
          id="simulasi-hemat"
          aria-labelledby="simulasi-hemat-heading"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs space-y-5 scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Perbandingan Transparan Pre-PPN &amp; After PPN 11%
              </span>
              <h2
                id="simulasi-hemat-heading"
                className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
              >
                Tabel Simulasi Penghematan Promo 12.12
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Bandingkan biaya efektif bulanan dan total pembayaran di muka untuk seluruh opsi
                Advance Payment selama periode {PROMO_1212_META.periodLabel}.
              </p>
            </div>
            <TawkChatButton
              trackingSource="promo1212_table_cta"
              packageName="Konsultasi Simulasi Promo 12.12"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Tanya Simulasi via Live Chat</span>
            </TawkChatButton>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#0F172A] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Paket &amp; Skema
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Masa Aktif
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Setara / Bulan (Pre-PPN)
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    Total Bayar (Pre-PPN)
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold">
                    After PPN 11% (Total &amp; /Bln)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {PROMO_1212_SIMULATION_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className={
                      row.isHighlighted
                        ? 'bg-gradient-to-r from-orange-50/90 via-amber-50/50 to-indigo-50/50'
                        : 'bg-white hover:bg-slate-50/70'
                    }
                  >
                    <th scope="row" className="px-4 py-4 font-extrabold text-[#1A1D20]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span>
                          {row.packageName} ({row.schemeLabel})
                        </span>
                        {row.highlightBadge && (
                          <span className="inline-flex items-center rounded-full bg-[#C23B00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                            {row.highlightBadge}
                          </span>
                        )}
                      </div>
                    </th>
                    <td className="px-4 py-4 whitespace-nowrap font-bold text-slate-700">
                      {row.activeMonthsLabel}
                    </td>
                    <td
                      className={`px-4 py-4 whitespace-nowrap font-extrabold ${
                        row.isHighlighted ? 'text-[#C23B00] text-sm sm:text-base' : 'text-[#4C1D95]'
                      }`}
                    >
                      {row.monthlyPrePpn}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap font-bold text-slate-800">
                      {row.totalPrePpn}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="font-extrabold text-[#1A1D20]">{row.afterPpnTotal}</div>
                      <div className="text-[11px] font-semibold text-slate-600">
                        ({row.afterPpnMonthly})
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500">
            *Harga sebelum PPN 11%. Nominal After PPN ditampilkan sebagai estimasi transparan.
            Periode Promo 12.12 berlaku 8–31 Desember 2026 mengikuti ketersediaan jaringan
            Oxygen.id.
          </p>
        </section>

        {/* 3. Stepper 4 Langkah Klaim Promo */}
        <section
          aria-labelledby="stepper-klaim-heading"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]">
                Alur Cepat &amp; Terpandu
              </span>
              <h2
                id="stepper-klaim-heading"
                className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
              >
                4 Langkah Mudah Klaim Promo 12.12 Oxygen.id
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TawkChatButton
                trackingSource="promo1212_stepper_chat"
                trackingEvent="click_cek_area"
                packageName="Klaim Promo 12.12 — Cek Jaringan 5 Menit"
                className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Mulai Langkah 1 (Live Chat)</span>
              </TawkChatButton>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#12783C] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
              >
                <WhatsAppLogo framed className="h-3.5 w-3.5" />
                <span>WA {SITE_CONFIG.contactPhoneDisplay}</span>
              </a>
            </div>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROMO_1212_CLAIM_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5500] to-[#6D28D9] text-sm font-extrabold text-white shadow-sm">
                    {item.step}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Langkah {item.step}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#1A1D20] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. Banner Add-On Vidio Platinum */}
        <VidioPlatinumBanner trackingPrefix="promo1212_page" />

        {/* 5. Accordion 5 FAQ khusus Promo 12.12 (100% sinkron dengan FAQPage JSON-LD) */}
        <section
          id="faq-promo-1212"
          aria-labelledby="faq-promo-1212-heading"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs space-y-5 scroll-mt-24"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              FAQ Promo 12.12
            </span>
            <h2
              id="faq-promo-1212-heading"
              className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
            >
              Pertanyaan yang Sering Diajukan Seputar Promo 12.12
            </h2>
          </div>

          <div className="space-y-3">
            {PROMO_1212_DEDICATED_FAQS.map((faq, idx) => (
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

        {/* 6. Contextual Internal Links -> /paket, /kalkulator-wifi, /faq-pemasangan, /apartemen-prabayar */}
        <section aria-labelledby="promo1212-related-heading" className="space-y-4">
          <h2
            id="promo1212-related-heading"
            className="text-lg sm:text-xl font-extrabold text-[#1A1D20]"
          >
            Jelajahi Layanan &amp; Panduan Oxygen WiFi Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/paket"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-[#C23B00]">
                  <Wifi className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                  Daftar Harga Paket WiFi Rumah Unlimited
                </div>
                <p className="text-xs text-slate-600">
                  Bandingkan tarif reguler bulanan Stream 75–400 Mbps &amp; cakupan area layanan.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]">
                <span>Lihat /paket</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/kalkulator-wifi"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-indigo-600 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-[#4C1D95]">
                  <Calculator className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-[#4C1D95]">
                  Kalkulator Kebutuhan Kecepatan WiFi
                </div>
                <p className="text-xs text-slate-600">
                  Cek apakah rumah Anda lebih pas memilih Stream 300 Mbps atau 400 Mbps.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#4C1D95]">
                <span>Hitung Mbps</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/faq-pemasangan"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-600 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <HelpCircle className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-emerald-700">
                  Syarat, Biaya Pasang &amp; Ketentuan ONT
                </div>
                <p className="text-xs text-slate-600">
                  Pelajari alur registrasi resmi, pinjam modem ONT, dan garansi dana kembali 100%.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                <span>Baca FAQ Pemasangan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/apartemen-prabayar"
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-sky-600 hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="text-sm font-extrabold text-[#1A1D20] group-hover:text-sky-700">
                  WiFi Apartemen Prabayar Tanpa Kontrak
                </div>
                <p className="text-xs text-slate-600">
                  Tinggal di apartemen? Mulai Rp 297rb/bln all-in gratis instalasi, ONT &amp; PPN 11%.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-sky-700">
                <span>Lihat Apartemen Prabayar</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
