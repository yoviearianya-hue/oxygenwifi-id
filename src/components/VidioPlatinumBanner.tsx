import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { TawkChatButton } from '@/components/TawkChatButton';

interface VidioPlatinumBannerProps {
  trackingPrefix?: string;
}

export function VidioPlatinumBanner({ trackingPrefix = 'promo1212' }: VidioPlatinumBannerProps) {
  return (
    <article
      aria-labelledby={`${trackingPrefix}-vidio-heading`}
      className="relative overflow-hidden rounded-3xl bg-[#0B1120] text-white shadow-xl border border-rose-500/30"
    >
      {/* Background image: dark matte wall on left, bright 4K stadium TV on right */}
      <img
        src="/images/promo-1212/addon-vidio-banner.webp"
        alt="Ruang keluarga modern menonton pertandingan bola 4K di Smart TV dengan Add-On Vidio Platinum Oxygen.id"
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      {/* Left-only smooth dark gradient so right stadium TV stays bright and clear */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090D18]/96 via-[#0D1322]/85 via-55% to-[#090D18]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090D18]/80 via-transparent to-transparent sm:hidden" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-6 sm:p-8 lg:p-10 min-h-[260px] lg:min-h-[300px]">
        <div className="lg:col-span-7 space-y-4 max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 to-[#FF5500] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
              <span aria-hidden="true">🎬</span>
              <span>ADD-ON SPESIAL 12.12</span>
            </span>
            <span className="inline-flex items-center rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-[11px] font-extrabold text-amber-200">
              Hemat 71% • Semua Paket Oxygen.id
            </span>
          </div>

          <h3
            id={`${trackingPrefix}-vidio-heading`}
            className="text-xl sm:text-2xl lg:text-[28px] font-extrabold leading-tight tracking-tight text-white"
          >
            Nonton Bola, Film, &amp; Series Sepuasnya — Cuma{' '}
            <span className="text-amber-300">Rp 13.000/Bulan!</span>
          </h3>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Tambahkan <strong>Vidio Platinum Rp 39.000 untuk 3 bulan aktif</strong>{' '}
            <span className="text-slate-300">(After PPN Rp 43.290)</span> saat daftar paket Promo
            12.12. Streaming pertandingan olahraga live, Vidio Original Series, &amp; film HD/4K
            mulus tanpa buffering di jaringan fiber Oxygen.id.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-slate-200">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              Normal Rp 45.000/bln (After PPN Rp 49.950)
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              Periode 8–31 Des 2026 • Bulan ke-4 kembali normal
            </span>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <TawkChatButton
              trackingSource={`${trackingPrefix}_vidio_platinum_strip_cta`}
              packageName="Promo 12.12 Add-On Vidio Platinum — Rp 39.000 / 3 Bulan (After PPN Rp 43.290)"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5500] px-6 py-3 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-orange-950/45 hover:bg-[#E04800] hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Sertakan Vidio Platinum via Live Chat</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TawkChatButton>
          </div>
        </div>

        {/* Right spacer preserving clear visibility of the 4K stadium TV visual */}
        <div className="hidden lg:flex lg:col-span-5 justify-end items-end self-end">
          <div className="rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 px-4 py-3 text-right shadow-xl">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-rose-300">
              Add-On Vidio Platinum 3 Bulan
            </div>
            <div className="mt-0.5 flex items-baseline justify-end gap-1.5">
              <span className="text-xl font-extrabold text-white">Rp 39.000</span>
              <span className="text-[11px] font-semibold text-amber-300">/ 3 bln</span>
            </div>
            <div className="text-[10px] text-slate-300">After PPN: Rp 43.290</div>
          </div>
        </div>
      </div>
    </article>
  );
}
