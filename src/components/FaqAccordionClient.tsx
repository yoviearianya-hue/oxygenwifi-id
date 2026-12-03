'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import type { FaqItem } from '@/types/cms';

const TOPICS = [
  'Semua',
  'Pendaftaran',
  'Pemasangan',
  'Pembayaran',
  'Teknis & Gangguan',
  'Apartemen & Close Area',
] as const;

export function FaqAccordionClient({ faqs }: { faqs: FaqItem[] }) {
  const [topic, setTopic] = useState<string>('Semua');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchTopic = topic === 'Semua' || item.topic === topic;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchTopic && matchQuery;
    });
  }, [faqs, topic, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                topic === t
                  ? 'bg-[#FF5500] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#FF5500]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pertanyaan..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-[#FF5500] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div>
                  <span className="inline-block rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-extrabold text-[#FF5500] uppercase">
                    {item.topic}
                  </span>
                  <h2 className="mt-1.5 text-sm sm:text-base font-extrabold text-[#1A1D20]">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#FF5500]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
