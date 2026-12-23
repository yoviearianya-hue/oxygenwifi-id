'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Play, Sparkles } from 'lucide-react';

export function HomeIntroShowcase() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <section
      aria-labelledby="home-intro-heading"
      className="py-12 lg:py-16 bg-gradient-to-b from-[#F8FAFC] to-white"
    >
      <div className="oxy-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Kiri: Visual TVC / Video Showcase Interaktif (16:9 Rounded-3xl) */}
          <div className="lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-slate-950 shadow-xl border border-slate-200/80 ring-1 ring-slate-900/5">
              {playVideo ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/v_GKX_AJlJ4?autoplay=1&rel=0"
                  title="TVC & Edukasi Konektivitas Fiber Optic Oxygen.id"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayVideo(true)}
                  aria-label="Putar video pengenalan layanan OxygenWiFi.id"
                  className="group relative h-full w-full cursor-pointer text-left"
                >
                  <img
                    src="/images/dashboard/tvc-holiday-studio.webp"
                    alt="Kenyamanan internet fiber cepat untuk kerja dan hiburan rumah bersama OxygenWiFi.id"
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-950/75 backdrop-blur-md border border-white/30 text-white shadow-2xl group-hover:bg-[#C23B00] group-hover:scale-110 transition-all">
                      <Play className="h-7 w-7 fill-white ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-extrabold text-white border border-white/15">
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      <span>Tonton Sekilas Konektivitas Fiber Oxygen.id</span>
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Kanan: Tipografi Editorial Tegas & Ringkas */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              Internet Cepat, Keluarga Makin Dekat
            </span>

            <h2
              id="home-intro-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#1E293B] leading-[1.15]"
            >
              Terkoneksi Lebih Stabil dengan Internet Unlimited &amp; Transparan
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
              Nikmati koneksi 100% Fiber Optic bebas FUP untuk kerja remote, sekolah daring, hingga
              hiburan keluarga akhir tahun. Harga jelas sudah termasuk pajak pada paket Oxylite
              (Jawa &amp; Non-Jawa) maupun promo spesial Stream hingga 400 Mbps.
            </p>

            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Paket Oxylite mulai Rp 116.550/bln (Jawa) &amp; Rp 127.650/bln (Non-Jawa)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Stream 200, 300 &amp; 400 Mbps: Promo Bulan Kedua cuma Rp 134.561!</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Jaminan Pengembalian Dana 100% Tanpa Potongan (maks. 14 hari kerja)</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/paket"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#059669] to-[#10B981] px-6 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md hover:brightness-105 transition-all"
              >
                <span>Bandingkan Semua Paket</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/bantuan/tips-tutorial#video-tutorial"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
              >
                <span>14 Video Panduan &amp; Tutorial</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
