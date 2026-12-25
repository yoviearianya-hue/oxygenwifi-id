'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  Calculator,
  Gift,
  Home,
  MessageCircle,
  Search,
  Wifi,
} from 'lucide-react';
import { openTawkChat } from '@/lib/tawk';
import { trackEvent } from '@/lib/analytics';

export function QuickActionStrip() {
  const router = useRouter();
  const [segment, setSegment] = useState<'rumah' | 'apartemen'>('rumah');
  const [quickQuery, setQuickQuery] = useState('');

  const handleFindPackage = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('select_segment_hero', {
      segment,
      has_address_query: Boolean(quickQuery.trim()),
    });

    if (quickQuery.trim()) {
      openTawkChat('quick_strip_cek_area', 'click_cek_area', {
        segment,
        query: quickQuery.trim(),
      });
      return;
    }

    router.push(segment === 'apartemen' ? '/paket/apartment-mall' : '/paket/stream');
  };

  return (
    <section
      aria-label="Aksi Cepat Layanan OxygenWiFi.id"
      className="relative z-20 -mt-6 pb-8 bg-gradient-to-b from-transparent via-[#F8FAFC] to-[#F8FAFC]"
    >
      <div className="oxy-container space-y-5">
        {/* 5-Card Vibrant Gradient CTA Strip (Inspired by home.oxygen.id, original design) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {/* Card 1: Live Chat */}
          <button
            type="button"
            onClick={() => openTawkChat('quick_card_live_chat')}
            className="group cursor-pointer relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F766E] via-[#059669] to-[#10B981] p-4 sm:p-5 text-left text-white shadow-lg shadow-emerald-950/15 hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between min-h-[124px]"
          >
            <div className="relative z-10 max-w-[78%]">
              <span className="text-sm sm:text-base font-extrabold leading-tight block">
                Daftar Live Chat
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-900">
                <span>Chat Sales</span>
                <ArrowRight className="h-3 w-3 text-[#C23B00]" aria-hidden="true" />
              </span>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-transform"
            >
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
          </button>

          {/* Card 2: Internet Rumah */}
          <Link
            href="/paket/stream"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C23B00] via-[#EA580C] to-[#F97316] p-4 sm:p-5 text-left text-white shadow-lg shadow-orange-950/15 hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between min-h-[124px]"
          >
            <div className="relative z-10 max-w-[78%]">
              <span className="text-sm sm:text-base font-extrabold leading-tight block">
                Internet Rumah
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-900">
                <span>Mulai Rp 116rb</span>
                <ArrowRight className="h-3 w-3 text-[#C23B00]" aria-hidden="true" />
              </span>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center -rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-transform"
            >
              <Home className="h-8 w-8 text-white" />
            </div>
          </Link>

          {/* Card 3: Internet Apartemen */}
          <Link
            href="/apartemen-prabayar"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#2563EB] p-4 sm:p-5 text-left text-white shadow-lg shadow-sky-950/15 hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between min-h-[124px]"
          >
            <div className="relative z-10 max-w-[78%]">
              <span className="text-sm sm:text-base font-extrabold leading-tight block">
                WiFi Apartemen
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-900">
                <span>Rp 297rb All-In</span>
                <ArrowRight className="h-3 w-3 text-sky-700" aria-hidden="true" />
              </span>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-transform"
            >
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </Link>

          {/* Card 4: Promo Desember & 12:12 */}
          <Link
            href="/promo-nataru-2026"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#991B1B] via-[#DC2626] to-[#D97706] p-4 sm:p-5 text-left text-white shadow-lg shadow-rose-950/15 hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between min-h-[124px]"
          >
            <div className="relative z-10 max-w-[82%]">
              <span className="text-sm sm:text-base font-extrabold leading-tight block">
                Promo Des &amp; 12:12
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                <span>12+12 &amp; Rp 134rb</span>
                <ArrowRight className="h-3 w-3 text-slate-950" aria-hidden="true" />
              </span>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-16 w-16 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center -rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-transform"
            >
              <Gift className="h-8 w-8 text-amber-200" />
            </div>
          </Link>

          {/* Card 5: Kalkulator WiFi & Cek Paket */}
          <Link
            href="/kalkulator-wifi"
            className="col-span-2 sm:col-span-1 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1E293B] via-[#312E81] to-[#4338CA] p-4 sm:p-5 text-left text-white shadow-lg shadow-indigo-950/15 hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between min-h-[124px]"
          >
            <div className="relative z-10 max-w-[80%]">
              <span className="text-sm sm:text-base font-extrabold leading-tight block">
                Kalkulator WiFi
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-900">
                <span>Hitung Mbps</span>
                <ArrowRight className="h-3 w-3 text-indigo-700" aria-hidden="true" />
              </span>
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-16 w-16 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-transform"
            >
              <Calculator className="h-8 w-8 text-amber-300" />
            </div>
          </Link>
        </div>

        {/* Compact Sleek Inline Area Finder Bar (Non-intrusive + WebMCP annotated) */}
        <form
          id="cek-area"
          onSubmit={handleFindPackage}
          {...({
            toolname: 'find_oxygen_wifi_package',
            tooldescription:
              'Choose Perumahan (Stream) or Apartemen / Close Area and consult Yovi Oxygen via Live Chat or browse matching OxygenWiFi.id plans.',
          } as Record<string, string>)}
          className="scroll-mt-28 rounded-2xl bg-white border border-slate-200/90 shadow-sm p-3 sm:p-3.5 flex flex-col lg:flex-row lg:items-center gap-3"
        >
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 pl-2">
              <Wifi className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
              <span>Cek Lokasi:</span>
            </span>
            <div
              className="grid grid-cols-2 gap-1.5 w-full sm:w-auto"
              role="radiogroup"
              aria-label="Pilih segmen hunian"
            >
              <button
                type="button"
                role="radio"
                aria-checked={segment === 'rumah'}
                onClick={() => setSegment('rumah')}
                className={`cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors ${
                  segment === 'rumah'
                    ? 'bg-[#C23B00] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Perumahan</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={segment === 'apartemen'}
                onClick={() => setSegment('apartemen')}
                className={`cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors ${
                  segment === 'apartemen'
                    ? 'bg-[#C23B00] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Apartemen</span>
              </button>
            </div>
          </div>

          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="cek-lokasi-input"
              name="lokasi"
              type="text"
              aria-label="Ketik alamat atau nama gedung apartemen untuk cek area"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder={
                segment === 'rumah'
                  ? 'Ketik kecamatan/kelurahan Anda (Jawa & Non-Jawa) untuk cek ODP real-time...'
                  : 'Ketik nama apartemen atau area kost Anda untuk cek ketersediaan...'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#C23B00] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="submit"
              className="cursor-pointer inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#C23B00] transition-colors"
            >
              <span>{quickQuery.trim() ? 'Cek via Live Chat' : 'Lihat Paket'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <Link
              href="/paket"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
            >
              Semua Tarif
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
