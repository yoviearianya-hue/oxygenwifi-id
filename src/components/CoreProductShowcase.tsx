'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SubBrandBadge } from './BrandLogos';
import { VideoCoverMedia } from './VideoCoverMedia';
import { trackEvent } from '@/lib/analytics';
import { openTawkChat } from '@/lib/tawk';

interface ProductPillar {
  key: 'stream' | 'apartment' | 'circle';
  categoryLabel: string;
  headline: string;
  copy: string;
  href: string;
  posterSrc: string;
  accentBorder: string;
  accentText: string;
  startingPrice: string;
}

const PILLARS: ProductPillar[] = [
  {
    key: 'stream',
    categoryLabel: 'Paket Perumahan',
    headline: 'WiFi Rumah Super Cepat 75–400 Mbps',
    copy: 'Stream 75 (Rp 185rb), Stream 100 (Rp 199rb), Stream 200 (Rp 242rb), Stream 300 (Rp 306rb), hingga Stream 400 (Rp 356rb) — plus Promo Nataru 2026 Oxylite 10–75 Mbps mulai Rp 116.550/bln all-in PPN (Pulau Jawa)!',
    href: '/paket/stream',
    posterSrc: '/images/products/product-stream-home.webp',
    accentBorder: 'hover:border-[#C23B00]',
    accentText: 'text-[#C23B00]',
    startingPrice: 'Mulai Rp 185.000/bln',
  },
  {
    key: 'apartment',
    categoryLabel: 'Apartemen & Close Area',
    headline: 'Sistem Prabayar Bulanan & Yearly',
    copy: 'Paket Internet Only 75–200 Mbps: Bulanan Rp 297rb–540rb & Yearly Rp 2,97jt–5,4jt. Bebas FUP, Gratis Biaya Instalasi (Rp 400rb), Sewa ONT & PPN 11%. Harga Tetap Tidak Berubah!',
    href: '/paket/apartment-mall',
    posterSrc: '/images/products/product-apartemen-fiber.webp',
    accentBorder: 'hover:border-sky-600',
    accentText: 'text-sky-700',
    startingPrice: 'Mulai Rp 297.000/bln',
  },
  {
    key: 'circle',
    categoryLabel: 'Program MGM • 4 Langkah',
    headline: 'Promo Ajak Tetangga — Oxygen Circle!',
    copy: 'Tagihan jadi lebih ringan! Ajak tetangga berlangganan dalam 4 langkah mudah & dapatkan potongan tagihan Rp 100.000 langsung lewat WhatsApp Yovi Oxygen.',
    href: '/promo/oxygen-circle-mgm',
    posterSrc: '/images/banners/banner-oxygen-circle-sm.webp',
    accentBorder: 'hover:border-emerald-600',
    accentText: 'text-emerald-700',
    startingPrice: 'Potongan Rp 100.000',
  },
];

export function CoreProductShowcase() {
  return (
    <section className="py-16 lg:py-22 bg-white">
      <div className="oxy-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              Pilihan Layanan Utama OxygenWiFi.id
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1A1D20]">
              Paket Perumahan, Apartemen &amp; Promo Oxygen Circle
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Internet 100% Fiber Optic Unlimited Tanpa FUP untuk rumah tinggal, apartemen, maupun
              kawasan close area dengan dukungan kontak person langsung WhatsApp Yovi Oxygen.
            </p>
          </div>
          <Link
            href="/paket"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
          >
            Lihat Semua Paket &amp; Harga
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.key}
              className={`group flex flex-col rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${pillar.accentBorder}`}
            >
              <div className="relative h-56 overflow-hidden">
                <VideoCoverMedia
                  posterSrc={pillar.posterSrc}
                  width={640}
                  height={357}
                  alt={pillar.headline}
                  className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                <div className="absolute top-4 left-4">
                  <SubBrandBadge brand={pillar.key} />
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-bold text-white/95">
                  <span className="rounded-md bg-black/45 backdrop-blur-xs px-2.5 py-1">
                    {pillar.categoryLabel}
                  </span>
                  <span className="rounded-md bg-white/15 backdrop-blur-xs px-2.5 py-1">
                    {pillar.startingPrice}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[#1A1D20] leading-snug group-hover:text-[#C23B00] transition-colors">
                    {pillar.headline}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{pillar.copy}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={pillar.href}
                    onClick={() =>
                      trackEvent('view_package_detail', {
                        pillar: pillar.key,
                        category: pillar.categoryLabel,
                      })
                    }
                    className={`inline-flex items-center gap-2 text-sm font-extrabold lowercase tracking-wide ${pillar.accentText} group-hover:gap-3 transition-all`}
                  >
                    <span>lihat detail</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openTawkChat(
                        'core_product_daftar',
                        'open_chat_widget',
                        { pillar: pillar.key },
                        `${pillar.categoryLabel} — ${pillar.headline}`
                      )
                    }
                    className="cursor-pointer rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-[#C23B00] hover:text-white transition-colors"
                  >
                    Daftar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
