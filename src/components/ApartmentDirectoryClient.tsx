'use client';

import React, { useMemo, useState } from 'react';
import { Building2, CheckCircle2, MapPin, MessageCircle, Search } from 'lucide-react';
import type { ApartmentPartner } from '@/types/cms';
import { buildWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { WhatsAppLogo } from './BrandLogos';
import { openTawkChat } from '@/lib/tawk';

export function ApartmentDirectoryClient({
  apartments,
}: {
  apartments: ApartmentPartner[];
}) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('Semua');

  const cities = useMemo(
    () => ['Semua', ...Array.from(new Set(apartments.map((a) => a.city)))],
    [apartments]
  );

  const filtered = useMemo(() => {
    return apartments.filter((a) => {
      const matchCity = city === 'Semua' || a.city === city;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.area.toLowerCase().includes(q) ||
        a.address.toLowerCase().includes(q);
      return matchCity && matchQuery;
    });
  }, [apartments, city, query]);

  return (
    <section className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700 uppercase">
            <Building2 className="h-3.5 w-3.5" /> Direktori Gedung Mitra
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1A1D20]">
            Daftar Apartemen &amp; Mall Tercover OxygenWiFi.id
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Cari nama apartemen atau gedung komersial Anda untuk langsung mengecek ketersediaan
            unit dan mendaftar.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama apartemen / area..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* City Filter Chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {cities.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCity(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              city === c
                ? 'bg-[#FF5500] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Building Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 p-8 text-center">
          <p className="text-sm font-bold text-slate-800">
            Gedung apartemen belum ditemukan di daftar ini?
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Hubungi langsung WhatsApp resmi Yovi Oxygen untuk konfirmasi cakupan gedung apartemen atau kawasan close area Anda.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => openTawkChat('apartment_directory_empty', 'click_cek_area')}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Cek Gedung via Live Chat</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                'Halo Yovi Oxygen, saya ingin menanyakan ketersediaan jaringan OxygenWiFi.id di gedung apartemen saya.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  source: 'apartment_directory_empty_ctwa',
                  channel: 'ctwa',
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
            >
              <WhatsAppLogo framed className="h-4 w-4" />
              <span>Chat WhatsApp Yovi</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((apt) => (
            <div
              key={apt.id}
              className="rounded-2xl border border-slate-200 p-5 hover:border-[#FF5500] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-sky-50 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-700">
                    {apt.type}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                      apt.odp_status === 'available'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {apt.odp_status === 'available' ? 'Port Tersedia' : 'Port Terbatas'}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-[#1A1D20]">{apt.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#FF5500]">
                  {apt.area}, {apt.city} • Up to {apt.max_speed_mbps} Mbps
                </p>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-slate-400" />
                  <span>{apt.address}</span>
                </p>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Cakupan Tower: <strong className="text-slate-700">{apt.towers}</strong>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openTawkChat(
                      'apartment_daftar_unit',
                      'open_chat_widget',
                      { apartment: apt.name },
                      `Apartemen ${apt.name} — Prabayar`
                    )
                  }
                  className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] py-2 px-3 text-center text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Chat Unit</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Halo Yovi Oxygen, saya ingin cek area & daftar paket Apartemen / Close Area untuk gedung ${apt.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      source: 'apartment_card_ctwa',
                      channel: 'ctwa',
                      apartment: apt.name,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-extrabold text-emerald-800 hover:bg-[#12783C] hover:text-white transition-colors"
                  title="Chat WhatsApp Langsung Yovi Oxygen"
                >
                  <WhatsAppLogo className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
