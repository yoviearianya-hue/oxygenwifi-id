'use client';

import React, { useMemo, useState } from 'react';
import { Building2, ChevronDown, MapPin, MessageCircle, Search, X } from 'lucide-react';
import {
  APARTMENT_AREA_CLUSTERS,
  APARTMENT_AREA_GROUPS,
  type ApartmentAreaCluster,
} from '@/data/apartmentAreas';
import { openTawkChat } from '@/lib/tawk';

const INITIAL_VISIBLE = 24;

interface ApartmentDirectoryClientProps {
  areaClusters?: ApartmentAreaCluster[];
}

export function ApartmentDirectoryClient({
  areaClusters = APARTMENT_AREA_CLUSTERS,
}: ApartmentDirectoryClientProps) {
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState('Semua');
  const [showAllAreas, setShowAllAreas] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const areaCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of areaClusters) {
      map.set(item.area, (map.get(item.area) ?? 0) + 1);
    }
    return map;
  }, [areaClusters]);

  const areasList = useMemo(
    () => APARTMENT_AREA_GROUPS.map((g) => g.area).filter((a) => areaCounts.has(a)),
    [areaCounts]
  );

  const displayedAreas = showAllAreas ? areasList : areasList.slice(0, 12);

  const trimmedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return areaClusters.filter((item) => {
      const matchArea = selectedArea === 'Semua' || item.area === selectedArea;
      if (!matchArea) return false;
      if (!trimmedQuery) return true;
      return (
        item.area.toLowerCase().includes(trimmedQuery) ||
        item.cluster.toLowerCase().includes(trimmedQuery)
      );
    });
  }, [areaClusters, selectedArea, trimmedQuery]);

  const effectiveVisible =
    selectedArea !== 'Semua' || trimmedQuery.length > 0 ? filtered.length : visibleCount;
  const visibleItems = filtered.slice(0, effectiveVisible);
  const remainingCount = Math.max(0, filtered.length - visibleItems.length);

  return (
    <section className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200/80 px-3 py-1 text-xs font-extrabold text-sky-700 uppercase">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" /> Direktori Area &amp; Cluster
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1A1D20]">
            Daftar Area &amp; Cluster Apartemen / Close Area ({areaClusters.length} Cluster)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Cari nama area, gedung apartemen, tower, atau cluster Anda ({areasList.length} kawasan
            aktif), lalu konfirmasi ketersediaan unit langsung via Live Chat.
          </p>
        </div>

        <div className="relative w-full lg:w-96 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari area atau cluster apartemen"
            placeholder="Cari area atau cluster (misal: Sinar Mas Land, Kensington, Cervino)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#C23B00] focus:bg-white focus:outline-none"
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

      {/* Area Filter Chips */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedArea('Semua');
              setVisibleCount(INITIAL_VISIBLE);
            }}
            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              selectedArea === 'Semua'
                ? 'bg-[#C23B00] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-orange-50 hover:text-[#C23B00]'
            }`}
          >
            <span>Semua Area</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                selectedArea === 'Semua' ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
              }`}
            >
              {areaClusters.length}
            </span>
          </button>

          {displayedAreas.map((areaName) => {
            const isActive = selectedArea === areaName;
            return (
              <button
                key={areaName}
                type="button"
                onClick={() => setSelectedArea(areaName)}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-[#C23B00] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-orange-50 hover:text-[#C23B00]'
                }`}
              >
                <span>{areaName}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                  }`}
                >
                  {areaCounts.get(areaName) ?? 0}
                </span>
              </button>
            );
          })}

          {areasList.length > 12 && (
            <button
              type="button"
              onClick={() => setShowAllAreas((prev) => !prev)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
            >
              <span>{showAllAreas ? 'Ringkas Area' : `+${areasList.length - 12} Area Lainnya`}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showAllAreas ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Menampilkan <strong className="text-slate-800">{visibleItems.length}</strong> dari{' '}
            <strong className="text-slate-800">{filtered.length}</strong> cluster
            {selectedArea !== 'Semua' ? ` di area ${selectedArea}` : ''}.
          </span>
          {(selectedArea !== 'Semua' || trimmedQuery.length > 0) && (
            <button
              type="button"
              onClick={() => {
                setSelectedArea('Semua');
                setQuery('');
                setVisibleCount(INITIAL_VISIBLE);
              }}
              className="cursor-pointer font-bold text-[#C23B00] hover:underline"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Area + Cluster Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8 text-center">
          <p className="text-sm font-bold text-slate-800">
            Area atau cluster &ldquo;{query}&rdquo; belum tampil di daftar ini?
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
            Hubungi tim sales lewat Live Chat dengan menyebutkan nama gedung, tower, atau cluster
            Anda untuk pengecekan jaringan terbaru secara langsung.
          </p>
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() =>
                openTawkChat(
                  'apartment_directory_empty',
                  'click_cek_area',
                  { query: query.trim() || undefined },
                  query.trim()
                    ? `Cek Area/Cluster: ${query.trim()}`
                    : 'Cek Area/Cluster Apartemen Prabayar'
                )
              }
              className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Cek Gedung / Cluster via Live Chat</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 hover:border-[#FF5500] hover:bg-white hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 border border-sky-200/70 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-800">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item.area}</span>
                  </span>
                  <h3 className="mt-2.5 text-sm sm:text-base font-extrabold text-[#1A1D20] leading-snug">
                    {item.cluster}
                  </h3>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70">
                  <button
                    type="button"
                    onClick={() =>
                      openTawkChat(
                        'apartment_daftar_unit',
                        'click_cek_area',
                        { area: item.area, cluster: item.cluster },
                        `${item.area} — ${item.cluster}`
                      )
                    }
                    className="cursor-pointer w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] py-2 px-3 text-center text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cek Unit &amp; Daftar (Live Chat)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 36)}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-xs font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
              >
                <span>Tampilkan Lebih Banyak (+{Math.min(36, remainingCount)} Cluster)</span>
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-[#C23B00] transition-colors"
              >
                <span>Lihat Semua ({filtered.length})</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
