'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Flame, MessageCircle, Sparkles, Wifi } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { openTawkChat } from '@/lib/tawk';

interface ShowcaseBanner {
  id: 'stream' | 'oxylite' | 'apartemen';
  panelSide: 'left' | 'right';
  badge: string;
  headline: string;
  description: string;
  subBrandWord: string;
  subBrandAccent: string;
  subBrandTagline: string;
  href: string;
  detailLabel: string;
  imageSrc: string;
  imageAlt: string;
  ctaPackageName: string;
  buttonGradient: string;
}

const SHOWCASES: ShowcaseBanner[] = [
  {
    id: 'stream',
    panelSide: 'left',
    badge: 'Paket Perumahan Stream • Up to 400 Mbps',
    headline: 'Stream On Up to 400 Mbps!',
    description:
      'Nikmati koneksi rumah cepat mulai Rp 185.000/bln (75 Mbps) & Stream 100 Promo Rp 199.000/bln tanpa batas kuota FUP. Khusus Stream 200, 300, & 400 Mbps, dapatkan Promo Bulan Kedua cuma Rp 134.561 s.d. 31 Desember 2026!',
    subBrandWord: 'Stream',
    subBrandAccent: 'text-emerald-700',
    subBrandTagline: 'Internet Unlimited Tanpa FUP',
    href: '/paket/stream',
    detailLabel: 'lihat detail stream',
    imageSrc: '/images/dashboard/showcase-stream-home.webp',
    imageAlt:
      'Keluarga modern menikmati streaming tablet dengan lancar memakai layanan WiFi Stream OxygenWiFi.id',
    ctaPackageName: 'Paket Perumahan Stream (75–400 Mbps)',
    buttonGradient: 'from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700',
  },
  {
    id: 'oxylite',
    panelSide: 'right',
    badge: 'Hemat Natal & Tahun Baru • All-In Pajak',
    headline: 'Total Hiburan Keluarga & Harga Bersahabat',
    description:
      'Seri Oxylite kini hadir di Area Jawa (mulai Rp 116.550/bln) dan Area Non-Jawa (mulai Rp 127.650/bln) sudah termasuk pajak, gratis pasang, & tanpa FUP — atau kunci hemat 2 tahun lewat Promo 12:12 Bayar 12 Gratis 12!',
    subBrandWord: 'Oxylite+',
    subBrandAccent: 'text-[#C23B00]',
    subBrandTagline: 'Sudah Termasuk Pajak • Jawa & Non-Jawa',
    href: '/promo-nataru-2026',
    detailLabel: 'lihat promo akhir tahun',
    imageSrc: '/images/dashboard/showcase-entertainment-family.webp',
    imageAlt:
      'Keluarga bahagia menikmati hiburan streaming cepat dengan serat optik OxygenWiFi.id',
    ctaPackageName: 'Promo Akhir Tahun Oxylite & 12:12',
    buttonGradient: 'from-[#C23B00] to-[#EA580C] hover:from-[#A63200] hover:to-[#C23B00]',
  },
  {
    id: 'apartemen',
    panelSide: 'left',
    badge: 'Apartemen & Close Area • Sistem Prabayar',
    headline: 'Paket Apartemen Fleksibel Tanpa Kontrak',
    description:
      'Solusi internet cepat khusus penghuni gedung apartemen & close area mulai Rp 297.000/bln (75–200 Mbps). Bebas penalti putus kontrak 1 tahun, sudah termasuk gratis instalasi Rp 400rb, sewa modem ONT, & PPN 11%.',
    subBrandWord: 'Prabayar',
    subBrandAccent: 'text-sky-700',
    subBrandTagline: 'Bulanan & Yearly • Harga Tetap',
    href: '/apartemen-prabayar',
    detailLabel: 'lihat paket apartemen',
    imageSrc: '/images/dashboard/showcase-apartment-flex.webp',
    imageAlt:
      'Ruang kerja dan santai di apartemen modern bertingkat menggunakan router fiber OxygenWiFi.id',
    ctaPackageName: 'Apartemen Prabayar Tanpa Kontrak',
    buttonGradient: 'from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700',
  },
];

export function CoreProductShowcase() {
  return (
    <section aria-label="Pilihan Layanan Unggulan OxygenWiFi.id" className="py-12 lg:py-16 bg-white">
      <div className="oxy-container space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ekosistem Layanan Utama</span>
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#1E293B]">
              Pilih Koneksi Sesuai Gaya Hunian Anda
            </h2>
          </div>
          <Link
            href="/paket"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
          >
            <span>Lihat Perbandingan Semua Paket</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 3 Alternating Z-Pattern Frosted-Glass Showcases */}
        <div className="space-y-7">
          {SHOWCASES.map((item) => {
            const isRight = item.panelSide === 'right';
            return (
              <article
                key={item.id}
                className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-md hover:shadow-xl transition-shadow min-h-[340px] lg:min-h-[380px] flex items-center"
              >
                {/* Wide Seamless Background Visual */}
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={1360}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Mobile Top Photo Fallback */}
                <div className="w-full flex flex-col md:block">
                  <div className="relative h-52 w-full overflow-hidden md:hidden">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      width={1360}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Frosted Glass Content Card */}
                  <div className="relative z-10 w-full p-5 sm:p-8 lg:p-10 flex">
                    <div
                      className={`w-full md:w-[54%] lg:w-[50%] rounded-2xl bg-white/92 backdrop-blur-md p-6 sm:p-7 shadow-lg border border-white/80 ${
                        isRight ? 'md:ml-auto md:text-right' : 'md:mr-auto text-left'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold text-slate-700">
                        {item.id === 'apartemen' ? (
                          <Building2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                        ) : item.id === 'oxylite' ? (
                          <Flame className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
                        ) : (
                          <Wifi className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        )}
                        <span>{item.badge}</span>
                      </span>

                      <h3 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                        {item.headline}
                      </h3>

                      <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Sub-Brand Typographic Lockup */}
                      <div
                        className={`mt-5 flex flex-wrap items-baseline gap-2.5 ${
                          isRight ? 'md:justify-end' : 'justify-start'
                        }`}
                      >
                        <span
                          className={`text-2xl sm:text-3xl font-black tracking-tight ${item.subBrandAccent}`}
                        >
                          {item.subBrandWord}
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-slate-800">
                          {item.subBrandTagline}
                        </span>
                      </div>

                      <div
                        className={`mt-5 pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-2.5 ${
                          isRight ? 'md:justify-end' : 'justify-start'
                        }`}
                      >
                        <Link
                          href={item.href}
                          onClick={() =>
                            trackEvent('view_package_detail', {
                              pillar: item.id,
                              category: item.subBrandWord,
                            })
                          }
                          className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${item.buttonGradient} px-5 py-2.5 text-xs font-extrabold lowercase tracking-wide text-white shadow-md transition-all`}
                        >
                          <span>{item.detailLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openTawkChat(
                              'zpattern_showcase_daftar',
                              'open_chat_widget',
                              { pillar: item.id },
                              item.ctaPackageName
                            )
                          }
                          className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Daftar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
