'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { openTawkChat } from '@/lib/tawk';

export type CoverageStatus = 'covered' | 'partial' | 'expansion';
export type CoveragePropertyType = 'both' | 'rumah' | 'apartemen';

export interface CoverageEntry {
  id: string;
  name: string;
  cityGroup: 'Jakarta Selatan' | 'Jakarta Lainnya' | 'Bekasi' | 'Tangerang' | 'Bogor';
  cityLabel: string;
  district: string;
  subdistricts: string[];
  propertyType: CoveragePropertyType;
  status: CoverageStatus;
  maxSpeedMbps: number;
  startingPriceLabel: string;
  note: string;
  recommendedHref: string;
}

const CITY_FILTERS = [
  'Semua',
  'Jakarta Selatan',
  'Bekasi',
  'Tangerang',
  'Bogor',
  'Jakarta Lainnya',
] as const;

const QUICK_SEARCH_CHIPS = [
  'Tebet',
  'Pancoran',
  'Mampang',
  'Kalibata',
  'Kemang',
  'Cervino Village',
  'Kalibata City',
  'Galaxy Bekasi',
  'BSD City',
  'Bintaro',
  'Sentul City',
  'Cibinong',
];

interface CoverageCheckerClientProps {
  entries: CoverageEntry[];
}

export function CoverageCheckerClient({ entries }: CoverageCheckerClientProps) {
  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState<(typeof CITY_FILTERS)[number]>('Semua');
  const [typeFilter, setTypeFilter] = useState<'all' | 'rumah' | 'apartemen'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (cityFilter !== 'Semua' && item.cityGroup !== cityFilter) return false;
      if (typeFilter === 'rumah' && item.propertyType === 'apartemen') return false;
      if (typeFilter === 'apartemen' && item.propertyType === 'rumah') return false;
      if (!q) return true;

      const haystack = [
        item.name,
        item.cityGroup,
        item.cityLabel,
        item.district,
        item.note,
        ...item.subdistricts,
      ]
        .join(' ')
        .toLowerCase();

      return q
        .split(/\s+/)
        .filter(Boolean)
        .every((token) => haystack.includes(token));
    });
  }, [entries, query, cityFilter, typeFilter]);

  const countsByStatus = useMemo(() => {
    let covered = 0;
    let partial = 0;
    for (const item of filtered) {
      if (item.status === 'covered') covered += 1;
      else if (item.status === 'partial') partial += 1;
    }
    return { covered, partial };
  }, [filtered]);

  const handleCheckViaChat = (label: string, source: string, city?: string) => {
    openTawkChat(
      source,
      'click_cek_area',
      { area_query: label, ...(city ? { city } : {}) },
      `Cek Area ODP: ${label}`
    );
  };

  return (
    <section
      aria-labelledby="pencarian-area-heading"
      className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden"
    >
      {/* Header Search Box */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] p-6 sm:p-8 text-white space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-300">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Direktori Cakupan Jabodetabek
            </span>
            <h2
              id="pencarian-area-heading"
              className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight"
            >
              Cari Kecamatan, Kelurahan, atau Nama Apartemen
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-300">
            Menampilkan <strong className="text-white">{filtered.length}</strong> area (
            <span className="text-emerald-300">{countsByStatus.covered} ter-cover</span>
            {countsByStatus.partial > 0 ? `, ${countsByStatus.partial} parsial` : ''})
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari kecamatan, kelurahan, atau nama apartemen"
              placeholder="Contoh: Tebet, Pancoran, Mampang, Kalibata, Galaxy Bekasi, BSD, Sentul..."
              className="w-full rounded-2xl bg-white pl-11 pr-10 py-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B24]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Hapus kata kunci pencarian"
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              handleCheckViaChat(
                query.trim() || `${cityFilter} (belum mengetik alamat spesifik)`,
                'cek_area_search_button',
                cityFilter
              )
            }
            className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl bg-[#C23B00] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Verifikasi ODP via Live Chat</span>
          </button>
        </div>

        {/* Popular Search Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="font-bold text-slate-300 mr-1">Pencarian cepat:</span>
          {QUICK_SEARCH_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => {
                setCityFilter('Semua');
                setQuery(chip);
              }}
              className={`cursor-pointer rounded-full px-2.5 py-1 font-semibold border transition-colors ${
                query.toLowerCase() === chip.toLowerCase()
                  ? 'bg-[#C23B00] border-[#C23B00] text-white'
                  : 'bg-white/10 border-white/15 text-slate-200 hover:bg-white/20'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="px-6 py-4 sm:px-8 bg-[#F5F7FA] border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter kota">
          {CITY_FILTERS.map((city) => (
            <button
              key={city}
              type="button"
              role="tab"
              aria-selected={cityFilter === city}
              onClick={() => setCityFilter(city)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                cityFilter === city
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#C23B00] hover:text-[#C23B00]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div
          className="inline-flex rounded-xl bg-white p-1 border border-slate-200 self-start lg:self-auto"
          role="tablist"
          aria-label="Filter jenis hunian"
        >
          {(
            [
              { id: 'all', label: 'Semua Hunian' },
              { id: 'rumah', label: 'Perumahan' },
              { id: 'apartemen', label: 'Apartemen' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={typeFilter === t.id}
              onClick={() => setTypeFilter(t.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                typeFilter === t.id
                  ? 'bg-[#C23B00] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="p-6 sm:p-8" aria-live="polite">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-3">
            <AlertCircle className="h-10 w-10 text-[#C23B00] mx-auto" aria-hidden="true" />
            <h3 className="text-lg font-extrabold text-[#1A1D20]">
              &ldquo;{query.trim()}&rdquo; belum muncul di daftar ringkas ini
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Belum tentu alamat Anda belum ter-cover—ekspansi titik ODP fiber optik Oxygen.id
              terus bertambah setiap bulan. Kirim alamat lengkap (jalan, RT/RW, atau nama
              apartemen) ke Live Chat agar admin mengecek peta ODP aktual secara langsung.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  handleCheckViaChat(query.trim() || 'Area manual', 'cek_area_not_found')
                }
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cek &ldquo;{query.trim() || 'Alamat Saya'}&rdquo; via Live Chat</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCityFilter('Semua');
                  setTypeFilter('all');
                }}
                className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Tampilkan Semua Area
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => {
              const badge =
                item.status === 'covered'
                  ? {
                      text: 'Ter-cover • Siap Cek ODP',
                      cls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                      Icon: CheckCircle2,
                    }
                  : item.status === 'partial'
                  ? {
                      text: 'Parsial • Cek Titik ODP',
                      cls: 'bg-amber-50 text-amber-900 border-amber-200',
                      Icon: Clock,
                    }
                  : {
                      text: 'Tahap Ekspansi',
                      cls: 'bg-slate-100 text-slate-700 border-slate-200',
                      Icon: AlertCircle,
                    };
              const BadgeIcon = badge.Icon;

              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#C23B00] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${badge.cls}`}
                      >
                        <BadgeIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {badge.text}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {item.propertyType === 'apartemen' ? (
                          <>
                            <Building2 className="h-3 w-3 text-sky-700" aria-hidden="true" />
                            Apartemen
                          </>
                        ) : item.propertyType === 'rumah' ? (
                          <>
                            <Home className="h-3 w-3 text-[#C23B00]" aria-hidden="true" />
                            Perumahan
                          </>
                        ) : (
                          <>
                            <Home className="h-3 w-3 text-[#C23B00]" aria-hidden="true" />
                            Rumah &amp; Apt
                          </>
                        )}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold text-[#1A1D20] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#C23B00]">
                      {item.cityLabel} • Up to {item.maxSpeedMbps} Mbps
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {item.subdistricts.map((sub) => (
                        <span
                          key={sub}
                          className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-xs text-slate-600 leading-relaxed">{item.note}</p>
                    <p className="mt-2 text-[11px] font-bold text-slate-800">
                      Paket: {item.startingPriceLabel}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCheckViaChat(
                          `${item.name} (${item.cityLabel})`,
                          'cek_area_result_card',
                          item.cityGroup
                        )
                      }
                      className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] px-3 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {item.status === 'expansion' ? 'Titip Cek Live Chat' : 'Pasang / Live Chat'}
                      </span>
                    </button>
                    <Link
                      href={item.recommendedHref}
                      aria-label={`Lihat detail paket untuk ${item.name}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors shrink-0"
                    >
                      <span>Paket</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-[11px] text-slate-500 leading-relaxed border-t border-slate-100 pt-4">
          <strong>Catatan transparansi:</strong> Status &ldquo;Ter-cover&rdquo; menandakan wilayah
          kecamatan/gedung berada dalam jangkauan layanan utama Oxygen.id. Ketersediaan port ODP
          (Optical Distribution Point) kosong dan jarak tarikan kabel ke nomor rumah/unit tetap
          diverifikasi ulang secara real-time oleh admin melalui Live Chat sebelum pembayaran.
        </p>
      </div>
    </section>
  );
}
