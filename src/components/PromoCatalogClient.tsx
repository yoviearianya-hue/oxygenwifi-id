'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import type { PromoCampaign } from '@/types/cms';
import { toWebpSrc } from '@/lib/site-config';

const CATEGORIES = [
  { key: 'all', label: 'Semua Promo' },
  { key: 'referral', label: 'Program MGM (Oxygen Circle)' },
  { key: 'internet', label: 'Paket Perumahan (Stream)' },
  { key: 'apartemen', label: 'Apartemen & Close Area' },
];

export function PromoCatalogClient({ promos }: { promos: PromoCampaign[] }) {
  const [cat, setCat] = useState('all');

  const filtered =
    cat === 'all' ? promos : promos.filter((p) => p.category === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => setCat(c.key)}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
              cat === c.key
                ? 'bg-[#C23B00] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-[#FF5500]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((promo) => {
          const isSquareFlyer =
            promo.banner_desktop_url.includes('promo-oxygen-circle-mgm') ||
            promo.banner_desktop_url.includes('promo-apartemen-prabayar') ||
            promo.banner_desktop_url.includes('promo-nataru-2026-oxylite');
          const targetHref =
            promo.slug === 'promo-12-12-oxygen'
              ? '/promo-1212'
              : promo.slug === 'promo-nataru-2026-oxylite'
                ? '/promo-nataru-2026'
                : `/promo/${promo.slug}`;
          return (
            <Link
              key={promo.id}
              href={targetHref}
              className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#FF5500] transition-all flex flex-col"
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden ${
                  isSquareFlyer
                    ? 'bg-gradient-to-br from-orange-50 via-white to-emerald-50'
                    : 'bg-slate-900'
                }`}
              >
                <img
                  src={toWebpSrc(promo.banner_desktop_url)}
                  alt={promo.title}
                  width={680}
                  height={425}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full ${
                    isSquareFlyer ? 'object-contain p-2' : 'object-cover'
                  } group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                  <Sparkles className="h-3 w-3" /> {promo.highlight_badge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5 text-[#C23B00]" />
                    <span>
                      s.d.{' '}
                      {new Date(promo.end_date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] transition-colors">
                    {promo.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {promo.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C23B00]">
                  Lihat Detail &amp; Cara Klaim
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
