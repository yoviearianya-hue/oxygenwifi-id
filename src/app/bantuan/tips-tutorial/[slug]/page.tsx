import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  MessageCircle,
  Router,
  ShieldAlert,
  Wifi,
} from 'lucide-react';
import {
  ONT_TUTORIAL_GUIDES,
  getOntTutorialBySlug,
} from '@/data/tipsTutorial';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { toIsoDateWib, toJsonLd } from '@/lib/structured-data';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppLogo } from '@/components/BrandLogos';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getOntTutorialBySlug(slug);

  if (!guide) {
    return {
      title: 'Panduan Tutorial Tidak Ditemukan | OxygenWiFi.id',
      alternates: { canonical: `${BASE_URL}/bantuan/tips-tutorial/${slug}` },
      robots: { index: false, follow: true },
    };
  }

  const canonicalUrl = `${BASE_URL}/bantuan/tips-tutorial/${guide.slug}`;
  const publishedIso = toIsoDateWib(guide.publishedDate);
  const modifiedIso = toIsoDateWib(guide.updatedDate);

  return {
    title: {
      absolute: guide.metaTitle,
    },
    description: guide.metaDescription,
    keywords: [guide.targetKeyword, ...guide.secondaryKeywords],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: 'id_ID',
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: modifiedIso,
      section: `Setting ONT ${guide.brand}`,
      images: [
        {
          url: `${BASE_URL}/images/banners/banner-stream-400.webp`,
          width: 1280,
          height: 714,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [`${BASE_URL}/images/banners/banner-stream-400.webp`],
    },
  };
}

export default async function OntTutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getOntTutorialBySlug(slug);

  if (!guide) {
    notFound();
  }

  const canonicalUrl = `${BASE_URL}/bantuan/tips-tutorial/${guide.slug}`;
  const publishedIso = toIsoDateWib(guide.publishedDate);
  const modifiedIso = toIsoDateWib(guide.updatedDate);
  const howToSteps = guide.sections.flatMap((section) =>
    section.steps.map((step) => ({
      '@type': 'HowToStep',
      name: `${section.heading} — ${step.title}`,
      text: `${step.description} (Menu: ${step.menuPath} | Nilai: ${step.recommendedValue})`,
      url: `${canonicalUrl}#${section.id}`,
    }))
  );

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tips & Tutorial',
            item: `${BASE_URL}/bantuan/tips-tutorial`,
          },
          { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: canonicalUrl },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        articleSection: `Panduan Setting ONT ${guide.brand}`,
        keywords: [guide.targetKeyword, ...guide.secondaryKeywords].join(', '),
        inLanguage: 'id-ID',
        datePublished: publishedIso,
        dateModified: modifiedIso,
        image: `${BASE_URL}/images/banners/banner-stream-400.webp`,
        author: {
          '@type': 'Organization',
          name: 'Tim Teknis OxygenWiFi.id',
          url: `${BASE_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.legalCorporateName,
          url: `${BASE_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/images/logo-oxygen.png`,
            width: 900,
            height: 223,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      },
      {
        '@type': 'HowTo',
        name: guide.title,
        description: guide.metaDescription,
        totalTime: `PT${guide.readTimeMinutes}M`,
        step: howToSteps,
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: guide.faqItems.map((faq) => ({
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

      <PageHeroBanner
        badgeText={guide.heroBadge}
        badgeIcon={<Router className="h-3.5 w-3.5" aria-hidden="true" />}
        title={guide.title}
        subtitle={guide.heroSubtitle}
        bgImage="/images/banners/banner-stream-400.jpg"
        compact
      />

      <div className="oxy-container pt-6 space-y-8">
        {/* Breadcrumb + Switcher Antar Merek ONT */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
            <Link href="/" className="inline-flex items-center gap-1 font-semibold hover:text-[#C23B00]">
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Beranda</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <Link href="/bantuan/tips-tutorial" className="font-semibold hover:text-[#C23B00]">
              Tips &amp; Tutorial
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-extrabold text-slate-900">{guide.shortTitle}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            {ONT_TUTORIAL_GUIDES.map((item) => {
              const isCurrent = item.slug === guide.slug;
              return (
                <Link
                  key={item.id}
                  href={`/bantuan/tips-tutorial/${item.slug}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                    isCurrent
                      ? 'bg-[#C23B00] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00]'
                  }`}
                >
                  {item.brand} ({item.gatewayIp})
                </Link>
              );
            })}
          </div>
        </div>

        {/* Kartu Ringkasan Kredensial Akses ONT */}
        <section
          aria-label={`Informasi login modem ONT ${guide.brand}`}
          className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Clock className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
              <span>Estimasi baca {guide.readTimeMinutes} menit • Diperbarui 22 Des 2026</span>
            </div>
            <Link
              href="/bantuan/tips-tutorial"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C23B00] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kembali ke Semua Tips &amp; Video</span>
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Alamat IP Gateway
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-[#C23B00]">
                {guide.gatewayIp}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Username &amp; Sandi Default
              </p>
              <p className="mt-1 font-mono text-sm sm:text-base font-extrabold text-slate-900">
                {guide.defaultUsername} / {guide.defaultPassword}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Pita Frekuensi
              </p>
              <p className="mt-1 text-sm font-extrabold text-slate-900">{guide.supportedBands}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Rentang Batas Klien
              </p>
              <p className="mt-1 text-sm font-extrabold text-slate-900">{guide.maxClientRange}</p>
            </div>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {guide.credentialNote}
          </p>
        </section>

        {/* Langkah Konfigurasi Detail + Simulasi UI Antarmuka Router */}
        <div className="space-y-8">
          {guide.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
                {section.heading}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{section.summary}</p>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Daftar Langkah Bernomor */}
                <div className="lg:col-span-7 space-y-4">
                  {section.steps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C23B00] text-xs font-extrabold text-white mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="space-y-2 flex-1 min-w-0">
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                            {step.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {step.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                            <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
                              <span className="block text-[10px] font-bold uppercase text-slate-500">
                                Jalur Menu
                              </span>
                              <span className="font-bold text-slate-900">{step.menuPath}</span>
                            </div>
                            <div className="rounded-xl bg-white border border-slate-200 px-3 py-2">
                              <span className="block text-[10px] font-bold uppercase text-slate-500">
                                {step.fieldToEdit}
                              </span>
                              <span className="font-bold text-[#C23B00]">
                                {step.recommendedValue}
                              </span>
                            </div>
                          </div>
                          {step.cautionNote && (
                            <p className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs font-semibold text-amber-900">
                              Catatan: {step.cautionNote}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Diagram UI Mockup Antarmuka Router Orisinal */}
                <aside
                  aria-label={`Simulasi tampilan menu ${section.heading}`}
                  className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 overflow-hidden shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 bg-slate-950 px-4 py-2.5 border-b border-slate-800">
                    <span className="font-mono text-[11px] text-slate-300 truncate">
                      {section.uiMock.browserTitle}
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 shrink-0">
                      Local LAN/WiFi
                    </span>
                  </div>

                  <div className="p-4 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {section.uiMock.sidebarItems.map((navItem) => (
                        <span
                          key={navItem}
                          className="rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-300"
                        >
                          {navItem}
                        </span>
                      ))}
                    </div>

                    <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4 space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                        {section.uiMock.activeSidebarItem}
                      </p>
                      <p className="text-sm font-extrabold text-white">
                        {section.uiMock.panelTitle}
                      </p>

                      <div className="space-y-2.5 pt-1">
                        {section.uiMock.fields.map((f) => (
                          <div key={f.label} className="space-y-1">
                            <span className="block text-[11px] text-slate-400 font-semibold">
                              {f.label}
                            </span>
                            <div
                              className={`rounded-lg px-3 py-2 font-mono text-xs border ${
                                f.highlight
                                  ? 'bg-orange-950/60 border-[#FF5500] text-orange-200 font-bold'
                                  : 'bg-slate-900 border-slate-700 text-slate-200'
                              }`}
                            >
                              {f.exampleValue}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        {section.uiMock.actionButtons.map((btnText) => (
                          <span
                            key={btnText}
                            className="rounded-lg bg-[#C23B00] px-3 py-1.5 text-[11px] font-extrabold text-white"
                          >
                            {btnText}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </section>
          ))}
        </div>

        {/* Catatan Praktisi & Tautan Internal Terkait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-700">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Checklist Keamanan &amp; Stabilitas</span>
            </div>
            <h2 className="mt-1.5 text-xl font-extrabold text-[#1A1D20]">
              Tips Tambahan untuk ONT {guide.brand}
            </h2>
            <ul className="mt-4 space-y-3">
              {guide.fieldTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <Wifi className="h-4 w-4" aria-hidden="true" />
              <span>Langkah Optimasi Berikutnya</span>
            </div>
            <h2 className="mt-1.5 text-xl font-extrabold text-[#1A1D20]">
              Panduan &amp; Layanan Terkait
            </h2>
            <div className="mt-4 space-y-3">
              {guide.relatedLinks.map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#C23B00] hover:bg-orange-50/40 transition-colors"
                >
                  <div>
                    <p className="text-sm font-extrabold text-slate-900 group-hover:text-[#C23B00]">
                      {lnk.label}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">{lnk.description}</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#C23B00]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* FAQ Spesifik ONT */}
        <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
            Pertanyaan yang Sering Diajukan — ONT {guide.brand}
          </h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            {guide.faqItems.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5"
              >
                <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Bantuan Teknis */}
        <section className="rounded-3xl bg-slate-900 p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">
              Lupa Sandi Modem ONT {guide.brand} atau Lampu Indikator Merah?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Konsultasikan langsung dengan {SITE_CONFIG.contactPersonName} lewat Live Chat atau
              WhatsApp resmi, atau tonton 14 video troubleshoot kami di halaman utama Tips &amp;
              Tutorial.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <TawkChatButton
              trackingSource={`ont_${guide.brand.toLowerCase()}_chat`}
              className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Buka Live Chat</span>
            </TawkChatButton>
            <a
              href={buildWhatsAppUrl(
                `Halo Yovi Oxygen, saya butuh bantuan setting modem ONT ${guide.brand} (${guide.gatewayIp}) atau cek layanan WiFi.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-xs font-extrabold text-white hover:bg-emerald-800 transition-colors"
            >
              <WhatsAppLogo className="h-4 w-4" />
              <span>WA {SITE_CONFIG.contactPhoneDisplay}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
