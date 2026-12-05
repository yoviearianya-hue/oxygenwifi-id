'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import type { NewsArticle } from '@/types/cms';
import { toWebpSrc } from '@/lib/site-config';

export function NewsCatalogClient({ news }: { news: NewsArticle[] }) {
  const [selectedCat, setSelectedCat] = useState('Semua');
  const categories = useMemo(
    () => ['Semua', ...Array.from(new Set(news.map((n) => n.category)))],
    [news]
  );

  const filtered =
    selectedCat === 'Semua'
      ? news
      : news.filter((n) => n.category === selectedCat);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setSelectedCat(c)}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
              selectedCat === c
                ? 'bg-[#C23B00] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-[#FF5500]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/news/${item.slug}`}
            className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#FF5500] transition-all flex flex-col"
          >
            <div className="h-48 overflow-hidden bg-slate-900">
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
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-extrabold text-[#C23B00]">{item.category}</span>
                  <span>•</span>
                  <span>
                    {new Date(item.published_at).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <h2 className="mt-2.5 text-lg font-extrabold text-[#1A1D20] leading-snug group-hover:text-[#C23B00] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {item.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {item.read_time_minutes} mnt baca
                </span>
                <span className="inline-flex items-center gap-1 font-extrabold text-[#C23B00]">
                  Baca <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
