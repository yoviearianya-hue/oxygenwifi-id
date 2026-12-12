'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  Flame,
  MessageCircle,
  Search,
  Tag,
  X,
} from 'lucide-react';
import {
  HOT_NEWS_CATEGORIES,
  formatHotNewsDate,
  type HotNewsArticle,
  type HotNewsCategory,
} from '@/data/hotNews';
import { openTawkChat } from '@/lib/tawk';
import { SITE_CONFIG } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { WhatsAppLogo } from './BrandLogos';

type FilterCategory = 'Semua' | HotNewsCategory;

function getCategoryBadgeClasses(category: HotNewsCategory): string {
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

interface HotNewsIndexClientProps {
  articles: HotNewsArticle[];
  featured: HotNewsArticle;
}

export function HotNewsIndexClient({ articles, featured }: HotNewsIndexClientProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Semua');
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      Semua: articles.length,
      'Panduan & Tips': 0,
      'Teknologi & Jaringan': 0,
      'Gaya Hidup Digital': 0,
      'Promo & Penawaran': 0,
      'Panduan WiFi': 0,
      'Info Layanan': 0,
      'Penggunaan Internet': 0,
      'Panduan Provider': 0,
      'Panduan Pemasangan': 0,
      'Edukasi Internet': 0,
    };
    for (const item of articles) {
      counts[item.category] += 1;
    }
    return counts;
  }, [articles]);

  const trimmedQuery = query.trim().toLowerCase();
  const showFeaturedHero = activeCategory === 'Semua' && trimmedQuery.length === 0;

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchCategory = activeCategory === 'Semua' || article.category === activeCategory;
      if (!matchCategory) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.targetKeyword,
        ...(article.secondaryKeywords ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [articles, activeCategory, trimmedQuery]);

  const gridArticles = useMemo(() => {
    if (!showFeaturedHero) return filteredArticles;
    const withoutFeatured = filteredArticles.filter((a) => a.slug !== featured.slug);
    return withoutFeatured.length > 0 ? withoutFeatured : filteredArticles;
  }, [filteredArticles, featured.slug, showFeaturedHero]);

  const filterTabs: FilterCategory[] = ['Semua', ...HOT_NEWS_CATEGORIES];

  return (
    <div className="space-y-10">
      {/* Featured News Headline */}
      {showFeaturedHero && (
        <section aria-labelledby="featured-hot-news-heading">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              Featured News
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Sorotan utama edisi terbaru
            </span>
          </div>

          <article className="group rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#172554] to-[#0F172A] text-white shadow-2xl border border-slate-800/80 grid grid-cols-1 lg:grid-cols-12">
            <Link
              href={`/hot-news/${featured.slug}`}
              className="relative lg:col-span-6 min-h-[240px] sm:min-h-[320px] overflow-hidden bg-slate-950 block"
            >
              <img
                src={featured.coverImage}
                alt={featured.coverAlt}
                width={featured.coverWidth}
                height={featured.coverHeight}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B1120]/50" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-3 py-1 text-[11px] font-extrabold text-white shadow-md">
                {featured.category}
              </span>
            </Link>

            <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
                    <time dateTime={featured.publishedDate}>
                      {formatHotNewsDate(featured.publishedDate)}
                    </time>
                  </span>
                  <span className="text-slate-500" aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
                    {featured.readTime}
                  </span>
                </div>

                <h2
                  id="featured-hot-news-heading"
                  className="mt-3.5 text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-white"
                >
                  <Link
                    href={`/hot-news/${featured.slug}`}
                    className="hover:text-orange-300 transition-colors"
                  >
                    {featured.title}
                  </Link>
                </h2>

                <p className="mt-3.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {featured.excerpt}
                </p>

                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-orange-200">
                  <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Topik: {featured.targetKeyword}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                <Link
                  href={`/hot-news/${featured.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
                >
                  <span>Baca Artikel Lengkap</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openTawkChat(
                      'hot_news_featured_cta',
                      'click_cek_area',
                      { slug: featured.slug },
                      featured.tawkContextLabel
                    )
                  }
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/25 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tanya Promo &amp; Cek Area</span>
                </button>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Filter Kategori & Search Bar */}
      <section aria-label="Filter kategori Hot News" className="space-y-6">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Kategori artikel Hot News"
            className="flex flex-wrap items-center gap-2"
          >
            {filterTabs.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold transition-all ${
                    isActive
                      ? 'bg-[#C23B00] text-white shadow-sm shadow-orange-700/25'
                      : 'bg-slate-100 text-slate-700 hover:bg-orange-50 hover:text-[#C23B00]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari artikel Hot News"
              placeholder="Cari promo, FUP, apartemen, 2 lantai..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#C23B00] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Hapus pencarian"
                className="cursor-pointer absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Section heading */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
            {showFeaturedHero
              ? 'Artikel Hot News Terbaru Lainnya'
              : activeCategory === 'Semua'
                ? `Hasil Pencarian (${filteredArticles.length})`
                : `${activeCategory} (${filteredArticles.length})`}
          </h2>
          {!showFeaturedHero && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Semua');
                setQuery('');
              }}
              className="cursor-pointer text-xs font-extrabold text-[#C23B00] hover:underline"
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* Article Grid */}
        {gridArticles.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center space-y-3">
            <p className="text-base font-extrabold text-[#1A1D20]">
              Belum ada artikel yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              Coba reset filter kategori, atau tanyakan langsung kebutuhan paket, promo, dan
              cek area alamat Anda ke tim Live Chat kami.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Semua');
                  setQuery('');
                }}
                className="cursor-pointer rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00]"
              >
                Tampilkan Semua Artikel
              </button>
              <button
                type="button"
                onClick={() => openTawkChat('hot_news_empty_search', 'click_cek_area')}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Tanya via Live Chat</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridArticles.map((article) => (
              <article
                key={article.id}
                className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:border-[#FF5500] hover:shadow-xl transition-all flex flex-col"
              >
                <Link
                  href={`/hot-news/${article.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900 block"
                >
                  <img
                    src={article.coverImage}
                    alt={article.coverAlt}
                    width={article.coverWidth}
                    height={article.coverHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {article.isFeatured && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#0F172A]/90 px-2.5 py-0.5 text-[10px] font-extrabold text-orange-300 border border-white/15">
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      Featured
                    </span>
                  )}
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${getCategoryBadgeClasses(article.category)}`}
                      >
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-semibold">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold text-[#1A1D20] leading-snug group-hover:text-[#C23B00] transition-colors">
                      <Link href={`/hot-news/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <time dateTime={article.publishedDate}>
                        {formatHotNewsDate(article.publishedDate)}
                      </time>
                    </span>
                    <Link
                      href={`/hot-news/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#C23B00] hover:underline"
                    >
                      <span>Baca Artikel</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Live Chat CTA Box */}
      <section
        aria-labelledby="hot-news-cta-heading"
        className="rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] p-7 sm:p-10 text-white shadow-xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="max-w-2xl space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 text-[11px] font-extrabold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Live Chat Sales • Online &amp; Real-Time
          </span>
          <h2 id="hot-news-cta-heading" className="text-xl sm:text-2xl font-extrabold text-white">
            Cek Ketersediaan Area &amp; Promo di Lokasi Anda
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Kirim nama jalan, kecamatan, atau nama gedung apartemen Anda langsung melalui Live
            Chat agar tim sales memverifikasi slot port ODP terbaru serta promo gratis instalasi
            yang berlaku di alamat Anda.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              openTawkChat(
                'hot_news_index_bottom_cta',
                'click_cek_area',
                {},
                'Cek Ketersediaan Area & Promo — Hot News'
              )
            }
            className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
          >
            <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            <span>Cek Area via Live Chat</span>
          </button>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('click_whatsapp', { source: 'hot_news_index_cta', channel: 'whatsapp' })
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12783C] px-6 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
          >
            <WhatsAppLogo framed className="h-4 w-4" />
            <span>WhatsApp: {SITE_CONFIG.contactPhoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
