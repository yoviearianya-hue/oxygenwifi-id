import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Zap,
} from 'lucide-react';
import {
  PROMO_1212_GROUPS,
  PROMO_1212_META,
} from '@/data/promo1212';
import { buildWhatsAppUrl, formatIdr } from '@/lib/site-config';
import { TawkChatButton } from '@/components/TawkChatButton';
import { VidioPlatinumBanner } from '@/components/VidioPlatinumBanner';
import { WhatsAppLogo } from '@/components/BrandLogos';

interface Promo1212SectionProps {
  variant?: 'full' | 'home' | 'dedicated';
  trackingPrefix?: string;
  showVidioStrip?: boolean;
  isPageHero?: boolean;
}

const TRUST_BADGES = [
  '✓ 100% Fiber Unlimited Tanpa FUP',
  '✓ Stabil untuk WFH & Streaming 4K',
  '✓ Gratis Cek Jaringan Hari Ini',
];

export function Promo1212Section({
  variant = 'full',
  trackingPrefix = 'paket',
  showVidioStrip = true,
  isPageHero = false,
}: Promo1212SectionProps) {
  const isHome = variant === 'home';
  const isDedicated = variant === 'dedicated';
  const HeadingTag = isPageHero ? 'h1' : 'h2';

  return (
    <section
      id="promo-1212"
      aria-labelledby={`${trackingPrefix}-promo-1212-heading`}
      className={
        isHome
          ? 'py-14 lg:py-18 bg-gradient-to-b from-[#F5F7FA] via-white to-[#F5F7FA] border-t border-slate-200/80 scroll-mt-24'
          : 'space-y-8 scroll-mt-24'
      }
    >
      <div className={isHome ? 'oxy-container space-y-8' : 'space-y-8'}>
        {/* 1. HERO BANNER PROMO 12.12 — 60% Left Text + 40% Right Clear Router Visual */}
        <div className="relative overflow-hidden rounded-3xl bg-[#100934] text-white shadow-2xl border border-indigo-900/70">
          {/* Background router visual positioned right so right 40% stays unobstructed */}
          <img
            src={PROMO_1212_META.bannerImage}
            alt={PROMO_1212_META.bannerAlt}
            width={1280}
            height={720}
            loading="eager"
            decoding="sync"
            fetchPriority={isPageHero ? 'high' : 'auto'}
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          {/* Left-only dark gradient overlay for 100% text contrast while keeping router bright */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C0728]/96 via-[#120B3B]/86 via-58% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0728]/85 via-transparent to-transparent lg:hidden" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-6 sm:p-8 lg:p-11 min-h-[340px] lg:min-h-[400px]">
            {/* Left ~60% (7 of 12 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF5500] via-[#FF7A18] to-[#C8F526] px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-lg shadow-orange-600/30">
                  <span>🔥 FLASH PROMO 12.12 • KUOTA TERBATAS</span>
                </span>
                <span className="inline-flex items-center rounded-full bg-white/12 border border-white/20 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-slate-100">
                  Periode {PROMO_1212_META.periodLabel}
                </span>
              </div>

              <HeadingTag
                id={`${trackingPrefix}-promo-1212-heading`}
                className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold tracking-tight leading-[1.14] text-white"
              >
                WiFi 300 Mbps Cuma{' '}
                <span className="text-[#C8F526]">Rp 137 Ribuan/Bulan</span> — Bayar 1 Tahun,
                Gratis 1 Tahun Penuh!
              </HeadingTag>

              <p className="text-xs sm:text-sm lg:text-base text-slate-200 leading-relaxed max-w-2xl">
                Bebas lemot tanpa FUP untuk WFH, gaming, dan streaming 4K sekeluarga. Pilih
                fleksibel <strong>Bayar 3 Gratis 1 Bulan</strong> atau super hemat{' '}
                <strong>Bayar 12 Gratis 12 Bulan</strong>, plus Add-On{' '}
                <strong className="text-amber-300">Vidio Platinum cuma Rp 13.000/bulan</strong>.
              </p>

              {/* 3 Trust Badges */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-bold text-slate-100">
                {TRUST_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full bg-white/10 border border-white/15 backdrop-blur-xs px-3 py-1"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              {/* 2 Action CTAs */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <TawkChatButton
                  trackingSource={`${trackingPrefix}_promo1212_hero_cta`}
                  trackingEvent="click_cek_area"
                  packageName="Flash Promo 12.12 Oxygen.id (AP 3 Get 1 / AP 12 Get 12 / Vidio Platinum)"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-xl shadow-orange-700/40 hover:bg-[#E04800] hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Cek Area &amp; Klaim Promo 12.12</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TawkChatButton>

                {isDedicated ? (
                  <a
                    href="#simulasi-hemat"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 border border-white/30 backdrop-blur-xs px-5 py-3.5 text-xs sm:text-sm font-extrabold text-white hover:bg-white/20 transition-colors"
                  >
                    <span>Lihat Tabel Simulasi Hemat</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={PROMO_1212_META.routePath}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 border border-white/30 backdrop-blur-xs px-5 py-3.5 text-xs sm:text-sm font-extrabold text-white hover:bg-white/20 transition-colors"
                  >
                    <span>Lihat Halaman Promo 12.12</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            {/* Right ~40% (5 of 12 cols) left open for crisp glowing router visual */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end self-end">
              <div className="rounded-2xl bg-[#0C0728]/75 backdrop-blur-md border border-[#C8F526]/35 px-4 py-3 text-right shadow-2xl">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#C8F526]">
                  Best Seller • Bayar 12 Gratis 12
                </div>
                <div className="mt-0.5 flex items-baseline justify-end gap-1">
                  <span className="text-2xl font-extrabold text-white">Rp 137.838</span>
                  <span className="text-xs font-bold text-slate-300">/bln*</span>
                </div>
                <div className="text-[11px] text-slate-300">
                  Stream 300 Mbps • After PPN Rp 153.000/bln
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. DUA KARTU PAKET UTAMA (Grid 2 Kolom Desktop, 1 Kolom Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {PROMO_1212_GROUPS.map((group) => {
            const isBest = group.isBestValue;
            const cardBody = (
              <article
                className={`relative h-full rounded-[22px] bg-white overflow-hidden flex flex-col justify-between ${
                  isBest ? 'shadow-2xl shadow-orange-500/15' : 'border border-slate-200/90 shadow-md'
                }`}
              >
                <div>
                  {/* Highlighted Best Value Top Ribbon */}
                  {isBest && group.topRibbon && (
                    <div className="bg-gradient-to-r from-[#C23B00] via-[#FF5500] to-[#6D28D9] px-4 py-2 text-center text-xs font-extrabold uppercase tracking-wider text-white">
                      {group.topRibbon}
                    </div>
                  )}

                  {/* Lifestyle Photo Header — 16:9 / ~220px, thin bottom scrim only */}
                  <div className="relative h-[220px] sm:h-[240px] w-full overflow-hidden bg-slate-900">
                    <img
                      src={group.imageSrc}
                      alt={group.imageAlt}
                      width={960}
                      height={540}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

                    {/* Top badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-md ${
                          isBest
                            ? 'bg-[#C8F526] text-[#160D4A]'
                            : 'bg-[#0F172A]/90 text-[#C8F526] border border-white/15 backdrop-blur-xs'
                        }`}
                      >
                        {group.topLeftBadge}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-black/60 backdrop-blur-xs border border-white/20 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-white">
                        {group.topRightBadge}
                      </span>
                    </div>

                    {/* Bottom overlay title (below face line) */}
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <h3 className="text-lg sm:text-xl font-extrabold leading-snug drop-shadow-xs">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-200 leading-snug">{group.subtitle}</p>
                    </div>
                  </div>

                  {/* 2 Sub-kartu Harga dengan Hierarki Efektif Bulanan PALING BESAR */}
                  <div className="p-4 sm:p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {group.tiers.map((tier) => (
                        <div
                          key={tier.id}
                          className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                            isBest
                              ? 'border-orange-200 bg-gradient-to-b from-orange-50/70 via-white to-white hover:border-[#FF5500] shadow-xs'
                              : 'border-slate-200 bg-gradient-to-b from-slate-50/80 via-white to-white hover:border-[#6D28D9]'
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-extrabold text-white">
                                <Zap className="h-3.5 w-3.5 text-[#C8F526]" aria-hidden="true" />
                                Stream {tier.speedMbps} Mbps*
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                                  isBest
                                    ? 'bg-[#C8F526] text-[#160D4A]'
                                    : 'bg-indigo-100 text-[#4C1D95]'
                                }`}
                              >
                                {tier.badge}
                              </span>
                            </div>

                            {/* New Selling Price Hierarchy: Monthly Effective Price BIGGEST */}
                            <div className="mt-3.5">
                              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                                SETARA PER BULAN (SEBELUM PPN)
                              </div>
                              <div className="mt-1 flex items-baseline gap-1">
                                <span
                                  className={`text-[26px] sm:text-[28px] font-extrabold tracking-tight leading-none ${
                                    isBest ? 'text-[#C23B00]' : 'text-[#4C1D95]'
                                  }`}
                                >
                                  {formatIdr(tier.equivalentMonthlyBeforePpn)}
                                </span>
                                <span className="text-xs font-bold text-slate-500">/bln</span>
                              </div>
                            </div>

                            {/* Transparent Upfront & After PPN Breakdown Box */}
                            <div className="mt-3 rounded-xl bg-slate-100/90 border border-slate-200/80 p-2.5 text-[11px] leading-relaxed text-slate-700">
                              Bayar di depan:{' '}
                              <strong className="text-slate-900">
                                {formatIdr(tier.priceBeforePpn)}
                              </strong>{' '}
                              ({group.totalActiveMonths} bln) •{' '}
                              {isBest ? 'After PPN 11%: ' : 'After PPN: '}
                              <strong className="text-slate-900">
                                {formatIdr(tier.priceAfterPpn)}
                              </strong>{' '}
                              ({formatIdr(tier.equivalentMonthlyAfterPpn)}/bln)
                            </div>

                            {/* Short Feature Highlight */}
                            <p className="mt-2.5 flex items-start gap-1.5 text-xs font-semibold text-slate-700 leading-snug">
                              <CheckCircle2
                                className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                  isBest ? 'text-[#C23B00]' : 'text-[#4C1D95]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{tier.featureNote}</span>
                            </p>
                          </div>

                          {/* Compact CTA Button + Direct WA Pre-Filled Option */}
                          <div className="flex items-center gap-1.5">
                            <TawkChatButton
                              trackingSource={`${trackingPrefix}_promo1212_${tier.id}`}
                              trackingParams={{
                                promo_tier: tier.id,
                                speed_mbps: tier.speedMbps,
                                scheme: group.code,
                              }}
                              packageName={`${tier.planName} — Setara ${formatIdr(tier.equivalentMonthlyBeforePpn)}/bln (After PPN ${formatIdr(tier.priceAfterPpn)})`}
                              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold text-white transition-all shadow-xs ${
                                isBest
                                  ? 'bg-[#C23B00] hover:bg-[#A63200]'
                                  : 'bg-[#4C1D95] hover:bg-[#3B1578]'
                              }`}
                            >
                              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{tier.ctaLabel}</span>
                            </TawkChatButton>
                            <a
                              href={buildWhatsAppUrl(tier.whatsappText)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Tanya ${tier.planName} via WhatsApp`}
                              title={`WhatsApp: ${tier.planName}`}
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#12783C] text-white hover:bg-[#0E6030] transition-colors"
                            >
                              <WhatsAppLogo className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Compact Public Terms */}
                    <ul className="space-y-1 rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-[11px] text-slate-600">
                      {group.terms.map((term) => (
                        <li key={term} className="flex items-start gap-2 leading-relaxed">
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                              isBest ? 'text-[#C23B00]' : 'text-[#4C1D95]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );

            return isBest ? (
              <div
                key={group.id}
                className="rounded-3xl p-[2px] bg-gradient-to-br from-[#FF5500] via-[#7C3AED] to-[#FF5500] shadow-2xl shadow-orange-500/15"
              >
                {cardBody}
              </div>
            ) : (
              <div key={group.id}>{cardBody}</div>
            );
          })}
        </div>

        {/* 3. STRIP BANNER KHUSUS ADD-ON VIDIO PLATINUM */}
        {showVidioStrip && <VidioPlatinumBanner trackingPrefix={trackingPrefix} />}

        {/* 4. CATATAN KAKI TRANSPARAN */}
        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed text-center max-w-4xl mx-auto">
          *Harga sebelum PPN 11%. Nominal After PPN ditampilkan sebagai estimasi transparan. Syarat
          &amp; ketentuan serta ketersediaan jaringan Oxygen.id berlaku.
        </p>
      </div>
    </section>
  );
}
