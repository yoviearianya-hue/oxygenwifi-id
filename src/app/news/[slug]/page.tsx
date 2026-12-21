import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, MessageCircle, User } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG, toWebpSrc } from '@/lib/site-config';
import { toIsoDateWib, toJsonLd } from '@/lib/structured-data';
import { ShareButtonClient } from '@/components/ShareButtonClient';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readCmsStore();
  const article = cms.news.find((n) => n.slug === slug);
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  if (!article) {
    return {
      title: 'Berita Tidak Ditemukan',
      alternates: { canonical: `${baseUrl}/news/${slug}` },
      robots: { index: false, follow: true },
    };
  }
  const canonicalUrl = `${baseUrl}/news/${article.slug}`;
  const coverUrl = `${baseUrl}${toWebpSrc(article.cover_image || '/images/banners/hero-main-bg.webp')}`;
  const isoDate = toIsoDateWib(article.published_at);
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: 'id_ID',
      type: 'article',
      publishedTime: isoDate,
      modifiedTime: isoDate,
      authors: [article.author],
      images: [{ url: coverUrl, width: 720, height: 402, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [coverUrl],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readCmsStore();
  const article = cms.news.find((n) => n.slug === slug);

  if (!article) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const isoDate = toIsoDateWib(article.published_at);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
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

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(articleJsonLd) }}
      />
      <div className="relative bg-[#0B1120] text-white py-11 overflow-hidden border-b border-white/10">
        <img
          src={toWebpSrc(article.cover_image || '/images/banners/hero-main-bg.webp')}
          alt=""
          width={720}
          height={402}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#0F172A]/88 to-[#0F172A]/60" />
        <div className="relative z-10 oxy-container max-w-4xl">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-[#FF6B24]"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke Berita
          </Link>
          <span className="mt-4 inline-block rounded-full bg-[#FF5500] px-3 py-1 text-xs font-extrabold text-white">
            {article.category}
          </span>
          <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold leading-tight">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-orange-300" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-orange-300" />
              {new Date(article.published_at).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-orange-300" /> {article.read_time_minutes} menit
              baca
            </span>
          </div>
        </div>
      </div>

      <div className="oxy-container mt-8 max-w-4xl">
        <article className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
          <div className="h-64 sm:h-96 overflow-hidden bg-slate-900">
            <img
              src={toWebpSrc(article.cover_image)}
              alt={article.title}
              width={720}
              height={402}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-5">
            {article.content_paragraphs.map((para) => (
              <p key={para.slice(0, 24)} className="text-base text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <ShareButtonClient title={article.title} />
              <div className="flex flex-wrap items-center gap-2.5">
                <TawkChatButton
                  trackingSource="news_detail_daftar"
                  trackingParams={{ article_slug: article.slug }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat / Daftar Sekarang</span>
                </TawkChatButton>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
