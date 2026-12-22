import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flame,
  HelpCircle,
  List,
  MessageCircle,
  Tag,
  User,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { toIsoDateWib, toJsonLd } from '@/lib/structured-data';
import {
  formatHotNewsDate,
  getHotNewsBySlug,
  getRelatedHotNews,
  type HotNewsCategory,
} from '@/data/hotNews';
import { TawkChatButton } from '@/components/TawkChatButton';
import { ShareButtonClient } from '@/components/ShareButtonClient';
import { WhatsAppLogo } from '@/components/BrandLogos';
import { HotNewsDiagram } from '@/components/HotNewsDiagram';
import { HotNewsInteractiveWidget } from '@/components/HotNewsInteractiveWidget';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

function renderInlineLinks(text: string): React.ReactNode {
  const tokenRe = /\[\[([^[\]|]+)\|(\/[^[\]|]*)\]\]/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = tokenRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    parts.push(
      <Link
        key={`il-${idx++}-${href}`}
        href={href}
        className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200] hover:decoration-[#A63200] transition-colors"
      >
        {label}
      </Link>
    );
    lastIndex = tokenRe.lastIndex;
  }
  if (lastIndex === 0) return text;
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function getCategoryPillTone(category: HotNewsCategory): string {
  switch (category) {
    case 'Panduan & Tips':
      return 'bg-teal-100 text-teal-800 border border-teal-200';
    case 'Teknologi & Jaringan':
      return 'bg-indigo-100 text-indigo-800 border border-indigo-200';
    case 'Gaya Hidup Digital':
      return 'bg-rose-100 text-rose-800 border border-rose-200';
    case 'Promo & Penawaran':
      return 'bg-orange-100 text-[#C23B00] border border-orange-200';
    case 'Info Layanan':
      return 'bg-sky-100 text-sky-800 border border-sky-200';
    case 'Panduan WiFi':
      return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
    case 'Penggunaan Internet':
      return 'bg-violet-100 text-violet-800 border border-violet-200';
    case 'Panduan Provider':
      return 'bg-amber-100 text-amber-800 border border-amber-200';
    case 'Panduan Pemasangan':
      return 'bg-cyan-100 text-cyan-800 border border-cyan-200';
    case 'Edukasi Internet':
      return 'bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200';
  }
}

function getCalloutClasses(tone: 'orange' | 'sky' | 'emerald' = 'orange'): {
  wrap: string;
  label: string;
} {
  switch (tone) {
    case 'sky':
      return {
        wrap: 'bg-sky-50/80 border-sky-200 text-slate-800',
        label: 'text-sky-800',
      };
    case 'emerald':
      return {
        wrap: 'bg-emerald-50/80 border-emerald-200 text-slate-800',
        label: 'text-emerald-800',
      };
    default:
      return {
        wrap: 'bg-orange-50/80 border-orange-200 text-slate-800',
        label: 'text-[#C23B00]',
      };
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getHotNewsBySlug(slug);

  if (!article) {
    return {
      title: 'Artikel Hot News Tidak Ditemukan | OxygenWiFi.id',
      alternates: { canonical: `${BASE_URL}/hot-news/${slug}` },
      robots: { index: false, follow: true },
    };
  }

  const canonicalUrl = `${BASE_URL}/hot-news/${article.slug}`;
  const publishedIso = toIsoDateWib(article.publishedDate);
  const modifiedIso = toIsoDateWib(article.updatedDate ?? article.publishedDate);
  const imageUrl = `${BASE_URL}${article.coverImage}`;

  const hasBrandInTitle =
    article.metaTitle.includes('OxygenWiFi') || article.metaTitle.includes('Oxygen WiFi');

  return {
    title:
      hasBrandInTitle || article.metaTitle.length <= 60
        ? { absolute: article.metaTitle }
        : article.metaTitle,
    description: article.metaDescription,
    keywords: [article.targetKeyword, ...(article.secondaryKeywords ?? [])],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: article.metaTitle.length <= 65 ? article.metaTitle : article.title,
      description: article.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: 'id_ID',
      type: 'article',
      publishedTime: publishedIso,
      modifiedTime: modifiedIso,
      section: article.category,
      authors: [article.author],
      images: [
        {
          url: imageUrl,
          width: article.coverWidth,
          height: article.coverHeight,
          alt: article.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle.length <= 65 ? article.metaTitle : article.title,
      description: article.metaDescription,
      images: [imageUrl],
    },
  };
}

export default async function HotNewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getHotNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedHotNews(article.slug, 3);
  const canonicalUrl = `${BASE_URL}/hot-news/${article.slug}`;
  const articleWhatsAppUrl = buildWhatsAppUrl(
    `Halo Yovi Oxygen, saya baru membaca artikel "${article.title}" di oxygenwifi.id dan ingin konsultasi paket atau cek ketersediaan jaringan di alamat saya.`
  );
  const datePublishedValue = toIsoDateWib(article.publishedDate);
  const dateModifiedValue = toIsoDateWib(article.updatedDate ?? article.publishedDate);
  const publisherDisplayName = article.publisherName ?? SITE_CONFIG.legalCorporateName;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Hot News', item: `${BASE_URL}/hot-news` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: article.title,
        description: article.metaDescription,
        articleSection: article.category,
        keywords: [article.targetKeyword, ...(article.secondaryKeywords ?? [])].join(', '),
        inLanguage: 'id-ID',
        image: [
          {
            '@type': 'ImageObject',
            url: `${BASE_URL}${article.coverImage}`,
            width: article.coverWidth,
            height: article.coverHeight,
          },
        ],
        datePublished: datePublishedValue,
        dateModified: dateModifiedValue,
        author: {
          '@type': 'Organization',
          name: article.author,
          url: `${BASE_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: publisherDisplayName,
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
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: article.faqItems.map((faq) => ({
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

      {/* Editorial Hero Header */}
      <header className="relative bg-[#0B1120] text-white py-11 sm:py-14 overflow-hidden border-b border-white/10">
        <img
          src={article.coverImage}
          alt=""
          width={article.coverWidth}
          height={article.coverHeight}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A]/95 via-[#0F172A]/90 to-[#0F172A]/75" />

        <div className="relative z-10 oxy-container space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-300">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-orange-300 transition-colors">
                  Beranda
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-500">/</li>
              <li>
                <Link href="/hot-news" className="hover:text-orange-300 transition-colors">
                  Hot News
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-500">/</li>
              <li className="text-slate-400">{article.category}</li>
              <li aria-hidden="true" className="text-slate-500 hidden sm:inline">/</li>
              <li
                aria-current="page"
                className="text-orange-300 font-bold hidden sm:inline line-clamp-1 max-w-md"
              >
                {article.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-3 py-1 text-xs font-extrabold text-white">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-slate-200">
              <Tag className="h-3 w-3 text-orange-300" aria-hidden="true" />
              {article.targetKeyword}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight max-w-4xl text-white">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
              <time dateTime={article.publishedDate}>
                {formatHotNewsDate(article.publishedDate)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="oxy-container mt-8 lg:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Column */}
          <article className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs">
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <img
                  src={article.coverImage}
                  alt={article.coverAlt}
                  width={article.coverWidth}
                  height={article.coverHeight}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                {/* Back link + Excerpt summary */}
                <div className="space-y-4">
                  <Link
                    href="/hot-news"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C23B00] hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kembali ke Daftar Hot News</span>
                  </Link>
                  <p className="rounded-2xl bg-slate-50 border-l-4 border-[#C23B00] px-5 py-4 text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                {/* Mobile Table of Contents */}
                <nav
                  aria-label="Daftar isi artikel (mobile)"
                  className="lg:hidden rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4 space-y-2.5"
                >
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    <List className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
                    <span>Daftar Isi</span>
                  </div>
                  <ol className="space-y-1.5 text-xs font-semibold text-slate-700 list-decimal list-inside">
                    {article.contentSections.map((sec) => (
                      <li key={sec.id}>
                        <a href={`#${sec.id}`} className="hover:text-[#C23B00] hover:underline">
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href="#faq" className="hover:text-[#C23B00] hover:underline">
                        Pertanyaan Umum (FAQ)
                      </a>
                    </li>
                  </ol>
                </nav>

                {/* Modular Article Content Sections + Mid-Article Conversion CTA */}
                {(() => {
                  const midCtaIndex = Math.max(
                    0,
                    Math.floor(article.contentSections.length / 2) - 1
                  );
                  return article.contentSections.map((sec, secIdx) => {
                    const calloutStyle = sec.callout ? getCalloutClasses(sec.callout.tone) : null;
                    return (
                      <React.Fragment key={sec.id}>
                        <section id={sec.id} className="scroll-mt-28 space-y-4">
                          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20] leading-snug tracking-tight">
                            {sec.heading}
                          </h2>

                          {sec.paragraphs.map((para) => (
                            <p
                              key={para.slice(0, 32)}
                              className="text-sm sm:text-[15.5px] text-slate-700 leading-relaxed"
                            >
                              {renderInlineLinks(para)}
                            </p>
                          ))}

                          {sec.diagramId && <HotNewsDiagram diagramId={sec.diagramId} />}

                          {sec.widgetId && <HotNewsInteractiveWidget widgetId={sec.widgetId} />}

                          {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                            <ul className="space-y-2.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-5">
                              {sec.bulletPoints.map((point) => (
                                <li
                                  key={point.slice(0, 32)}
                                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                                >
                                  <CheckCircle2
                                    className="h-4.5 w-4.5 text-[#C23B00] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{renderInlineLinks(point)}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {sec.table && (
                            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
                              <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                                {sec.table.caption && (
                                  <caption className="bg-slate-50 px-4 py-2.5 text-left text-xs font-bold text-slate-600 border-b border-slate-200">
                                    {sec.table.caption}
                                  </caption>
                                )}
                                <thead className="bg-[#0F172A] text-white">
                                  <tr>
                                    {sec.table.headers.map((header) => (
                                      <th
                                        key={header}
                                        scope="col"
                                        className="px-4 py-3 font-extrabold text-xs uppercase tracking-wider"
                                      >
                                        {header}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                  {sec.table.rows.map((row, rowIdx) => (
                                    <tr
                                      key={`${sec.id}-row-${rowIdx}`}
                                      className={rowIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}
                                    >
                                      {row.map((cell, cellIdx) => (
                                        <td
                                          key={`${sec.id}-cell-${rowIdx}-${cellIdx}`}
                                          className={`px-4 py-3 leading-snug ${
                                            cellIdx === 0
                                              ? 'font-extrabold text-[#1A1D20]'
                                              : 'text-slate-700'
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {sec.callout && calloutStyle && (
                            <div className={`rounded-2xl border p-4 sm:p-5 ${calloutStyle.wrap}`}>
                              <div
                                className={`text-xs font-extrabold uppercase tracking-wider mb-1 ${calloutStyle.label}`}
                              >
                                {sec.callout.label}
                              </div>
                              <p className="text-xs sm:text-sm leading-relaxed">
                                {renderInlineLinks(sec.callout.text)}
                              </p>
                            </div>
                          )}

                          {sec.subsections && sec.subsections.length > 0 && (
                            <div className="space-y-4 pt-1">
                              {sec.subsections.map((sub) => (
                                <div
                                  key={sub.heading}
                                  className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-2.5"
                                >
                                  <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20]">
                                    {sub.heading}
                                  </h3>
                                  {sub.paragraphs.map((sp) => (
                                    <p
                                      key={sp.slice(0, 28)}
                                      className="text-sm text-slate-700 leading-relaxed"
                                    >
                                      {renderInlineLinks(sp)}
                                    </p>
                                  ))}
                                  {sub.bulletPoints && sub.bulletPoints.length > 0 && (
                                    <ul className="space-y-1.5 pt-1">
                                      {sub.bulletPoints.map((bp) => (
                                        <li
                                          key={bp.slice(0, 28)}
                                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                                        >
                                          <CheckCircle2
                                            className="h-4 w-4 text-[#C23B00] shrink-0 mt-0.5"
                                            aria-hidden="true"
                                          />
                                          <span>{renderInlineLinks(bp)}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </section>

                        {secIdx === midCtaIndex && (
                          <aside
                            aria-label="Hitung kecepatan WiFi atau cek ketersediaan area"
                            className="rounded-2xl bg-gradient-to-br from-orange-50 via-white to-sky-50/75 border border-orange-200/90 p-5 sm:p-6 shadow-xs space-y-4"
                          >
                            <div className="space-y-1.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#C23B00]">
                                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                                Simulasi Kecepatan &amp; Cek Area
                              </span>
                              <h3 className="text-base sm:text-lg font-extrabold text-[#1A1D20] leading-snug">
                                {article.midCtaHeading ??
                                  'Butuh Hitungan Mbps Akurat atau Mau Cek Jalur Fiber di Alamat Anda?'}
                              </h3>
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                {article.midCtaDescription ??
                                  'Simulasikan dulu total perangkat aktif di rumah lewat Kalkulator WiFi gratis, atau kirim nama jalan/apartemen Anda ke Live Chat untuk cek ketersediaan ODP real-time.'}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <Link
                                href="/kalkulator-wifi"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-slate-800 transition-colors"
                              >
                                <Calculator className="h-4 w-4 text-orange-300" aria-hidden="true" />
                                <span>Hitung di Kalkulator WiFi</span>
                              </Link>
                              <TawkChatButton
                                trackingSource="hot_news_article_mid_cta"
                                trackingEvent="click_cek_area"
                                trackingParams={{ article_slug: article.slug }}
                                packageName={article.tawkContextLabel}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm shadow-orange-950/20 hover:bg-[#A63200] transition-colors"
                              >
                                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                                <span>Cek Ketersediaan Area via Live Chat</span>
                              </TawkChatButton>
                            </div>
                          </aside>
                        )}
                      </React.Fragment>
                    );
                  });
                })()}

                {/* Contextual Internal Links */}
                {article.relatedLinks.length > 0 && (
                  <section
                    aria-label="Halaman terkait"
                    className="rounded-2xl bg-orange-50/60 border border-orange-200/80 p-5 space-y-3"
                  >
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00] flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Tautan Rekomendasi</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {article.relatedLinks.map((rl) => (
                        <Link
                          key={rl.href}
                          href={rl.href}
                          className="group rounded-xl bg-white border border-orange-200/70 p-3.5 hover:border-[#C23B00] transition-colors flex items-start justify-between gap-2.5"
                        >
                          <div>
                            <div className="text-xs sm:text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                              {rl.label}
                            </div>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                              {rl.description}
                            </p>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#C23B00] mt-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* FAQ Section matching FAQPage JSON-LD */}
                <section id="faq" className="scroll-mt-28 pt-2 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                      <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      FAQ Artikel
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
                    Pertanyaan yang Sering Diajukan
                  </h2>
                  <div className="space-y-3">
                    {article.faqItems.map((faq, idx) => (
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
                        <p className="px-5 pb-4 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>

                {/* Share bar */}
                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <ShareButtonClient title={article.title} />
                  <Link
                    href="/hot-news"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 hover:text-[#C23B00]"
                  >
                    <span>Lihat Semua Hot News</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Required End-of-Article Conversion & Live Chat CTA Box */}
            <section
              aria-labelledby="end-article-cta-heading"
              className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#0F172A] p-6 sm:p-9 text-white shadow-xl border border-slate-800"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 text-[11px] font-extrabold text-emerald-300">
                    <span
                      className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                      aria-hidden="true"
                    />
                    Online • Respon Cepat Tim Sales
                  </span>
                  <h2
                    id="end-article-cta-heading"
                    className="text-xl sm:text-2xl font-extrabold leading-snug text-white"
                  >
                    {article.ctaHeading ?? 'Cek Ketersediaan Area & Promo di Lokasi Anda'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {article.ctaDescription ??
                      'Sebutkan alamat lengkap, RT/RW, atau nama gedung apartemen Anda lewat Live Chat untuk verifikasi slot port ODP terbaru dan info promo aktif bulan ini.'}
                  </p>
                </div>
                <div className="flex flex-col items-stretch sm:items-end gap-2.5 shrink-0">
                  <TawkChatButton
                    trackingSource="hot_news_article_end_cta"
                    trackingEvent="click_cek_area"
                    trackingParams={{ article_slug: article.slug }}
                    packageName={article.tawkContextLabel}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    <span>
                      {article.ctaPrimaryLabel ??
                        'Tanya Ketersediaan Jaringan & Promo via Live Chat'}
                    </span>
                  </TawkChatButton>
                  <div className="flex flex-wrap items-center justify-stretch sm:justify-end gap-2">
                    <Link
                      href={article.ctaSecondaryHref ?? '/paket'}
                      className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-full bg-white text-[#0F172A] px-5 py-2.5 text-xs font-extrabold hover:bg-orange-50 transition-colors"
                    >
                      <span>{article.ctaSecondaryLabel ?? 'Lihat Daftar Paket Oxygen'}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
                    </Link>
                    {article.ctaSecondaryHref && article.ctaSecondaryHref !== '/paket' && (
                      <Link
                        href="/paket"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 text-white px-4 py-2.5 text-xs font-extrabold hover:bg-white/20 transition-colors"
                      >
                        <span>Lihat /paket</span>
                        <ArrowRight className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
                      </Link>
                    )}
                    <a
                      href={articleWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#12783C] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
                    >
                      <WhatsAppLogo framed className="h-3.5 w-3.5" />
                      <span>WA {SITE_CONFIG.contactPhoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </article>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            {/* Required Sidebar Live Chat CTA Box */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] p-6 text-white shadow-xl border border-slate-800 space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 text-[11px] font-extrabold text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Live Chat Sales • Online</span>
              </div>
              <h2 className="text-lg font-extrabold leading-snug text-white">
                Cek Ketersediaan Area &amp; Promo di Lokasi Anda
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Pastikan jaringan fiber optik dan slot ODP tersedia di rumah atau apartemen Anda
                sebelum mendaftar. Admin kami cek langsung secara real-time.
              </p>
              <TawkChatButton
                trackingSource="hot_news_sidebar_cta"
                trackingEvent="click_cek_area"
                trackingParams={{ article_slug: article.slug }}
                packageName={article.tawkContextLabel}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Mulai Live Chat Sekarang</span>
              </TawkChatButton>
              <a
                href={articleWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#12783C] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
              >
                <WhatsAppLogo framed className="h-3.5 w-3.5" />
                <span>WhatsApp • {SITE_CONFIG.contactPhoneDisplay}</span>
              </a>
              <p className="text-[11px] text-slate-400 text-center">
                Jaminan dana kembali 100% jika instalasi tidak dapat dilakukan*.
              </p>
            </div>

            {/* Desktop Table of Contents */}
            <nav
              aria-label="Daftar isi artikel"
              className="hidden lg:block rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1A1D20]">
                <List className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
                <span>Daftar Isi Artikel</span>
              </div>
              <ol className="space-y-2 text-xs font-semibold text-slate-600 border-l-2 border-slate-200 pl-3.5">
                {article.contentSections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block leading-snug hover:text-[#C23B00] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="block leading-snug hover:text-[#C23B00] transition-colors"
                  >
                    Pertanyaan Umum (FAQ)
                  </a>
                </li>
              </ol>
            </nav>

            {/* Quick Links */}
            <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Pintasan Layanan Populer
              </h3>
              <ul className="space-y-2 text-xs font-bold">
                <li>
                  <Link
                    href="/promo-nataru-2026"
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
                  >
                    <span>Promo Nataru 2026 Oxylite (Rp 116rb)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apartemen-prabayar"
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-slate-800 hover:border-sky-600 hover:text-sky-700 transition-colors"
                  >
                    <span>Apartemen Prabayar (297rb)</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/kalkulator-wifi"
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-slate-800 hover:border-emerald-600 hover:text-emerald-700 transition-colors"
                  >
                    <span>Kalkulator Kecepatan WiFi</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/paket"
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
                  >
                    <span>Semua Paket &amp; Harga</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq-pemasangan"
                    className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-slate-800 hover:border-slate-700 hover:text-slate-900 transition-colors"
                  >
                    <span>Syarat &amp; FAQ Pemasangan</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-hot-news-heading" className="mt-14 pt-10 border-t border-slate-200">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Baca Juga
                </span>
                <h2
                  id="related-hot-news-heading"
                  className="mt-2 text-2xl font-extrabold text-[#1A1D20]"
                >
                  Baca Juga / Artikel Terkait
                </h2>
              </div>
              <Link
                href="/hot-news"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline"
              >
                <span>Semua Hot News</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-[#FF5500] hover:shadow-lg transition-all flex flex-col"
                >
                  <Link
                    href={`/hot-news/${rel.slug}`}
                    className="aspect-[16/9] w-full overflow-hidden bg-slate-900 block"
                  >
                    <img
                      src={rel.coverImage}
                      alt={rel.coverAlt}
                      width={rel.coverWidth}
                      height={rel.coverHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-extrabold ${getCategoryPillTone(rel.category)}`}
                        >
                          {rel.category}
                        </span>
                        <span className="text-slate-500 font-semibold">{rel.readTime}</span>
                      </div>
                      <h3 className="mt-2.5 text-base font-extrabold text-[#1A1D20] leading-snug group-hover:text-[#C23B00] transition-colors">
                        <Link href={`/hot-news/${rel.slug}`}>{rel.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>
                    <Link
                      href={`/hot-news/${rel.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00]"
                    >
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
