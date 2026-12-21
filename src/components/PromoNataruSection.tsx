import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Flame,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react';
import {
  PROMO_NATARU_BENEFITS,
  PROMO_NATARU_META,
  PROMO_NATARU_PACKAGES,
} from '@/data/promoNataru';
import { SITE_CONFIG, buildWhatsAppUrl, formatIdr } from '@/lib/site-config';
import { TawkChatButton } from './TawkChatButton';
import { WhatsAppLogo } from './BrandLogos';

interface PromoNataruSectionProps {
  variant?: 'home' | 'full' | 'detail';
  trackingPrefix?: string;
  isPageHero?: boolean;
}

export function PromoNataruSection({
  variant = 'home',
  trackingPrefix = 'nataru',
  isPageHero = false,
}: PromoNataruSectionProps) {
  const showDetailLink = variant !== 'detail';
  const isHome = variant === 'home';

  const content = (
    <div className="space-y-8">
      {/* HERO BANNER PROMO NATARU 2026 */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0A1329] via-[#132147] to-[#2B1218] text-white shadow-2xl border border-amber-400/25">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FF5500]/15 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-6 sm:p-9 lg:p-11">
          {/* Left Copy & CTA (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-md shadow-amber-500/20">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                PROMO NATARU 2026 • SPESIAL NATAL &amp; TAHUN BARU
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-rose-200">
                <MapPin className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                {PROMO_NATARU_META.regionNotice}
              </span>
            </div>

            {isPageHero ? (
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white">
                Promo Nataru 2026 Oxylite Mulai{' '}
                <span className="text-amber-300">{PROMO_NATARU_META.startingPriceLabel}/Bln</span>{' '}
                — Harga Flat All-In PPN!
              </h1>
            ) : (
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold leading-[1.14] tracking-tight text-white">
                Promo Nataru 2026 Oxylite Mulai{' '}
                <span className="text-amber-300">{PROMO_NATARU_META.startingPriceLabel}/Bln</span>{' '}
                — Harga Flat All-In PPN!
              </h2>
            )}

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Koneksi cepat, harga hemat untuk liburan akhir tahun sekeluarga! Pilih paket{' '}
              <strong className="text-white">Oxylite 10 hingga 75 Mbps</strong> (
              <strong className="text-amber-300">Oxylite 50 Mbps Paling Laris Rp 138.750/bln</strong>
              ) — sudah termasuk PPN/pajak, gratis biaya pemasangan, gratis sewa perangkat ONT, dan{' '}
              <strong className="text-white">Unlimited Tanpa FUP</strong>.
            </p>

            {/* 5 Official Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {PROMO_NATARU_BENEFITS.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-2 rounded-xl bg-white/8 border border-white/12 px-3.5 py-2 text-xs font-bold text-slate-100"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{b.title}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TawkChatButton
                trackingSource={`${trackingPrefix}_nataru_hero_chat`}
                trackingEvent="click_cek_area"
                packageName="Promo Nataru 2026 Oxylite (Mulai Rp 116.550/bln — Area Pulau Jawa)"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5500] to-[#C23B00] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-950/40 hover:-translate-y-0.5 hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cek Area Pulau Jawa &amp; Daftar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TawkChatButton>

              <a
                href={buildWhatsAppUrl(
                  'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite (mulai Rp 116.550/bln all-in PPN, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12783C] px-5 py-3.5 text-sm font-extrabold text-white hover:bg-[#0E6030] transition-colors shadow-md"
              >
                <WhatsAppLogo framed className="h-4 w-4" />
                <span>WA {SITE_CONFIG.contactPhoneDisplay}</span>
              </a>

              {showDetailLink && (
                <Link
                  href={PROMO_NATARU_META.routePath}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-xs sm:text-sm font-extrabold text-white hover:bg-white/20 transition-colors"
                >
                  <span>Detail Pricelist Nataru</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Official Flyer Showcase (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] rounded-2xl overflow-hidden border-2 border-amber-300/45 shadow-2xl shadow-black/50 bg-[#0B1530]">
              <img
                src={PROMO_NATARU_META.flyerWebp}
                alt={PROMO_NATARU_META.flyerAlt}
                width={PROMO_NATARU_META.flyerWidth}
                height={PROMO_NATARU_META.flyerHeight}
                loading={isPageHero ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 7-CARD OXYLITE PRICELIST GRID */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
              <Zap className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
              Pricelist Resmi Oxylite • All-In PPN &amp; Harga Flat
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              Pilih Kecepatan Oxylite 10 – 75 Mbps (Khusus Area Pulau Jawa)
            </h3>
          </div>
          <p className="text-xs font-semibold text-slate-600">
            Semua harga sudah termasuk PPN/pajak, gratis pemasangan &amp; sewa ONT.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROMO_NATARU_PACKAGES.map((pkg) => {
            const isHot = Boolean(pkg.isBestSeller);
            const isSuper = pkg.badge === 'Super Cepat';
            return (
              <article
                key={pkg.id}
                className={`relative rounded-2xl p-5 flex flex-col justify-between transition-all ${
                  isHot
                    ? 'bg-gradient-to-b from-[#FFF7ED] via-white to-white border-2 border-[#C23B00] shadow-xl shadow-orange-900/10 ring-1 ring-amber-300/60'
                    : 'bg-white border border-slate-200/90 shadow-xs hover:border-[#FF5500] hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-extrabold text-white">
                      <Wifi className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      {pkg.name}
                    </span>
                    {isHot && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white shadow-xs">
                        <Crown className="h-3 w-3 text-amber-300" aria-hidden="true" />
                        Paling Laris
                      </span>
                    )}
                    {isSuper && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-900">
                        <Flame className="h-3 w-3 text-[#C23B00]" aria-hidden="true" />
                        Super Cepat
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-black tracking-tight text-[#1A1D20]">
                      {pkg.speedMbps}
                    </span>
                    <span className="text-sm font-extrabold text-slate-600">Mbps*</span>
                  </div>

                  <div className="mt-2 pb-3.5 border-b border-slate-100">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                      HARGA FLAT ALL-IN PPN
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span
                        className={`text-2xl font-black tracking-tight ${
                          isHot ? 'text-[#C23B00]' : 'text-[#0F172A]'
                        }`}
                      >
                        {formatIdr(pkg.priceAllInIdr)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">/bln</span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Gratis Pemasangan &amp; Sewa ONT</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Unlimited Tanpa FUP • {pkg.recommendedDevices}</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-sky-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pkg.idealFor}</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex flex-col gap-2">
                  <TawkChatButton
                    trackingSource={`${trackingPrefix}_nataru_card_${pkg.id}`}
                    trackingParams={{ package_id: pkg.id, speed_mbps: pkg.speedMbps }}
                    packageName={`Promo Nataru 2026 ${pkg.name} (${pkg.speedMbps} Mbps — ${formatIdr(pkg.priceAllInIdr)}/bln All-In PPN)`}
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-extrabold transition-colors ${
                      isHot
                        ? 'bg-[#C23B00] text-white hover:bg-[#A63200] shadow-sm'
                        : 'bg-[#0F172A] text-white hover:bg-[#C23B00]'
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Daftar {pkg.name}</span>
                  </TawkChatButton>
                  <a
                    href={buildWhatsAppUrl(pkg.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 py-2 px-3 text-[11px] font-extrabold text-emerald-800 hover:bg-emerald-100 transition-colors"
                  >
                    <WhatsAppLogo className="h-3.5 w-3.5" />
                    <span>Tanya via WA</span>
                  </a>
                </div>
              </article>
            );
          })}

          {/* 8th Grid Tile: Java Coverage & Custom Higher Speed Bridge */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] p-5 text-white border border-slate-800 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/35 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Khusus Area Pulau Jawa
              </span>
              <h4 className="text-base font-extrabold leading-snug text-white">
                Cek Ketersediaan ODP Alamat Anda dalam 5 Menit
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Promo Nataru Oxylite berlaku khusus wilayah tercover Oxygen.id di Pulau Jawa
                (Jabodetabek, Bandung, Semarang, Yogyakarta, Surabaya, Malang &amp; sekitarnya).
                Butuh 100–400 Mbps? Cek juga{' '}
                <Link href="/paket/stream" className="font-bold text-amber-300 underline">
                  Paket Perumahan Stream 75–400 Mbps
                </Link>
                .
              </p>
            </div>
            <div className="mt-5 space-y-2">
              <TawkChatButton
                trackingSource={`${trackingPrefix}_nataru_cek_odp_tile`}
                trackingEvent="click_cek_area"
                packageName="Cek ODP Promo Nataru 2026 Oxylite (Pulau Jawa)"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] py-2.5 px-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cek ODP Real-Time</span>
              </TawkChatButton>
              <Link
                href="/kalkulator-wifi"
                className="inline-flex w-full items-center justify-center gap-1 rounded-xl border border-white/20 bg-white/10 py-2 px-3 text-[11px] font-bold text-white hover:bg-white/20 transition-colors"
              >
                <span>Hitung di Kalkulator WiFi</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Transparent Footnote */}
      <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed text-center sm:text-left">
        {PROMO_NATARU_META.footnote} Agen resmi MoraRepublic — {SITE_CONFIG.contactPersonName} (WA{' '}
        {SITE_CONFIG.contactPhoneDisplay}).
      </p>
    </div>
  );

  if (isHome) {
    return (
      <section
        id="promo-nataru-2026"
        aria-label="Promo Nataru 2026 Oxylite Oxygen.id"
        className="py-14 lg:py-16 bg-gradient-to-b from-white via-[#FFFBF7] to-[#F5F7FA] border-t border-slate-200/70"
      >
        <div className="oxy-container">{content}</div>
      </section>
    );
  }

  return (
    <section id="promo-nataru-2026" aria-label="Promo Nataru 2026 Oxylite Oxygen.id">
      {content}
    </section>
  );
}
