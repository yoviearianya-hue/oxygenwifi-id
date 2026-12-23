'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Flame,
  Gift,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wifi,
  Zap,
} from 'lucide-react';
import {
  OXYLITE_JAWA_PACKAGES,
  OXYLITE_NON_JAWA_PACKAGES,
  PROMO_1212_DESEMBER_HIGHLIGHT,
  PROMO_NATARU_BENEFITS,
  PROMO_NATARU_META,
  STREAM_PROMO_DESEMBER,
  type OxyliteRegion,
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
  const [region, setRegion] = useState<OxyliteRegion>('jawa');
  const showDetailLink = variant !== 'detail';
  const isHome = variant === 'home';

  const activeOxylitePackages =
    region === 'jawa' ? OXYLITE_JAWA_PACKAGES : OXYLITE_NON_JAWA_PACKAGES;

  const content = (
    <div className="space-y-9">
      {/* LUXURY FESTIVE BANNER HEADER */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#071917] via-[#0F242D] to-[#2B1018] text-white shadow-2xl border border-amber-400/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-400/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-6 sm:p-9 lg:p-11">
          {/* Left Copy & 4 Core Promises */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 px-3.5 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-md">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PROMO INTERNET RUMAH • S.D. 31 DESEMBER 2026</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-emerald-200">
                <MapPin className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>{PROMO_NATARU_META.regionNotice}</span>
              </span>
            </div>

            {isPageHero ? (
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black leading-[1.12] tracking-tight text-white">
                Promo Internet Rumah Natal &amp; Tahun Baru — Oxylite Mulai{' '}
                <span className="text-amber-300">{PROMO_NATARU_META.startingPriceLabel}/Bln</span>!
              </h1>
            ) : (
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black leading-[1.14] tracking-tight text-white">
                Promo Internet Rumah Natal &amp; Tahun Baru — Oxylite Mulai{' '}
                <span className="text-amber-300">{PROMO_NATARU_META.startingPriceLabel}/Bln</span>!
              </h2>
            )}

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Internet cepat, keluarga makin dekat! Pilih <strong className="text-white">Oxylite Jawa &amp; Non-Jawa</strong> all-in pajak, nikmati <strong className="text-amber-300">Stream 200/300/400 Bulan Kedua hanya Rp 134.561</strong>, atau kunci hemat <strong className="text-white">Promo Spesial 12:12 Bayar 12 Gratis 12</strong> hingga 31 Desember 2026.
            </p>

            {/* 4 Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {PROMO_NATARU_BENEFITS.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-xs font-bold text-slate-100"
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
                packageName="Promo Internet Rumah Desember 2026 (Oxylite / Stream Rp 134.561 / 12:12)"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5500] to-[#C23B00] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-950/40 hover:-translate-y-0.5 hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cek Coverage &amp; Daftar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TawkChatButton>

              <a
                href={buildWhatsAppUrl(
                  'Halo Yovi Oxygen, saya ingin daftar Promo Internet Rumah Desember 2026 (Oxylite / Stream / 12:12). Mohon bantu cek coverage alamat saya.'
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
                  <span>Buka Halaman Pricelist</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Festive Artwork Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] rounded-3xl overflow-hidden border-2 border-amber-300/45 shadow-2xl shadow-black/50 bg-[#0B1530]">
              <img
                src={PROMO_NATARU_META.flyerWebp}
                alt={PROMO_NATARU_META.flyerAlt}
                width={PROMO_NATARU_META.flyerWidth}
                height={PROMO_NATARU_META.flyerHeight}
                loading={isPageHero ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-auto object-cover block"
              />
              <div className="bg-gradient-to-r from-[#064E3B] via-[#0F172A] to-[#7F1D1D] px-4 py-3 text-center border-t border-amber-300/30">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  Promo Berlaku s.d. 31 Desember 2026
                </p>
                <p className="text-xs font-bold text-white mt-0.5">
                  Hubungi Yovi Oxygen • {SITE_CONFIG.contactPhoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BLOK 1: PAKET OXYLITE (BULANAN) — TAB INTERAKTIF AREA JAWA vs NON-JAWA */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
              <Zap className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
              1. Paket Oxylite (Bulanan) • All-In Pajak
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-black text-[#1A1D20]">
              Pilih Wilayah Anda: Area Jawa atau Area Non-Jawa
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Semua harga di bawah sudah termasuk pajak, gratis pemasangan, unlimited &amp; tanpa FUP.
            </p>
          </div>

          {/* Interactive Jawa vs Non-Jawa Switcher */}
          <div
            role="tablist"
            aria-label="Pilih wilayah tarif Paket Oxylite"
            className="inline-flex rounded-2xl bg-slate-100 p-1.5 border border-slate-200 shrink-0 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={region === 'jawa'}
              onClick={() => setRegion('jawa')}
              className={`cursor-pointer rounded-xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-all ${
                region === 'jawa'
                  ? 'bg-[#C23B00] text-white shadow-sm'
                  : 'text-slate-700 hover:text-[#C23B00]'
              }`}
            >
              Area Jawa (Mulai Rp 116.550)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={region === 'non_jawa'}
              onClick={() => setRegion('non_jawa')}
              className={`cursor-pointer rounded-xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-all ${
                region === 'non_jawa'
                  ? 'bg-[#0F172A] text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              Area Non-Jawa (Mulai Rp 127.650)
            </button>
          </div>
        </div>

        {/* 7-Tier Cards Grid + 8th Quick Coverage Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeOxylitePackages.map((pkg) => {
            const isHot = Boolean(pkg.isBestSeller);
            const isSpecialBadge = pkg.badge === 'Hemat Upgrade' || pkg.badge === 'Super Cepat';
            return (
              <article
                key={pkg.id}
                className={`relative rounded-2xl p-5 flex flex-col justify-between transition-all ${
                  isHot
                    ? 'bg-gradient-to-b from-[#FFF7ED] via-white to-white border-2 border-[#C23B00] shadow-lg shadow-orange-900/10 ring-1 ring-amber-300/60'
                    : pkg.isUpgrade && pkg.speedMbps === 75 && region === 'jawa'
                    ? 'bg-gradient-to-b from-emerald-50/80 via-white to-white border-2 border-emerald-500 shadow-md'
                    : 'bg-slate-50/60 border border-slate-200/90 hover:bg-white hover:border-[#FF5500] hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-extrabold text-white">
                      <Wifi className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                      <span>{pkg.speedMbps} Mbps</span>
                    </span>
                    {pkg.badge && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                          isHot
                            ? 'bg-[#C23B00] text-white'
                            : isSpecialBadge
                            ? 'bg-emerald-700 text-white'
                            : 'bg-amber-200 text-amber-950'
                        }`}
                      >
                        {isHot ? (
                          <Crown className="h-3 w-3 text-amber-300" aria-hidden="true" />
                        ) : (
                          <Flame className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{pkg.badge}</span>
                      </span>
                    )}
                  </div>

                  <h4 className="mt-3 text-sm font-extrabold text-[#1A1D20]">{pkg.name}</h4>

                  <div className="mt-2 pb-3 border-b border-slate-200/80">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                      {region === 'jawa' ? 'Area Jawa' : 'Area Non-Jawa'} • All-In Pajak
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

                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    {pkg.idealFor} ({pkg.recommendedDevices}). Gratis pemasangan &amp; tanpa FUP.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <TawkChatButton
                    trackingSource={`${trackingPrefix}_oxylite_${pkg.id}`}
                    trackingParams={{ package_id: pkg.id, region }}
                    packageName={`${pkg.name} (${region === 'jawa' ? 'Area Jawa' : 'Area Non-Jawa'} — ${formatIdr(pkg.priceAllInIdr)}/bln)`}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-extrabold transition-colors ${
                      isHot
                        ? 'bg-[#C23B00] text-white hover:bg-[#A63200]'
                        : 'bg-[#0F172A] text-white hover:bg-[#C23B00]'
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Daftar</span>
                  </TawkChatButton>
                  <a
                    href={buildWhatsAppUrl(pkg.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Tanya ${pkg.name} via WhatsApp`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100 transition-colors"
                  >
                    <WhatsAppLogo className="h-3.5 w-3.5" />
                    <span>WA</span>
                  </a>
                </div>
              </article>
            );
          })}

          {/* 8th Info Tile */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#064E3B] p-5 text-white border border-slate-800 flex flex-col justify-between">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/35 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>Cek Coverage Area</span>
              </span>
              <h4 className="text-base font-extrabold leading-snug text-white">
                Verifikasi Jalur ODP Jawa &amp; Non-Jawa dalam 5 Menit
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Kirim alamat lengkap atau sharelock Anda lewat Live Chat untuk memastikan slot
                port jaringan tersedia sebelum instalasi.
              </p>
            </div>
            <div className="mt-4 space-y-2">
              <TawkChatButton
                trackingSource={`${trackingPrefix}_oxylite_cek_odp`}
                trackingEvent="click_cek_area"
                packageName="Cek ODP Paket Oxylite Jawa / Non-Jawa"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] py-2.5 px-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cek Area via Live Chat</span>
              </TawkChatButton>
              <Link
                href="/kalkulator-wifi"
                className="inline-flex w-full items-center justify-center gap-1 rounded-xl border border-white/20 bg-white/10 py-2 px-3 text-[11px] font-bold text-white hover:bg-white/20 transition-colors"
              >
                <span>Simulasi Kalkulator WiFi</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* BLOK 2 & 3: PAKET STREAM (BULAN KE-2 RP 134.561) + PROMO SPESIAL 12:12 (7–31 DES 2026) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* BLOK 2: STREAM BULANAN + PROMO DESEMBER RP 134.561 */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-sm flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-rose-800">
                <Flame className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
                2. Paket Stream (Bulanan)
              </span>
              <span className="rounded-full bg-amber-300 px-3 py-1 text-[11px] font-black text-slate-950">
                Khusus 200, 300, 400: Bln Ke-2 Rp 134.561!
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-black text-[#1A1D20]">
              {STREAM_PROMO_DESEMBER.headline}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {STREAM_PROMO_DESEMBER.subheadline}
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="py-3 px-4 font-extrabold">Paket</th>
                    <th className="py-3 px-4 font-extrabold">Speed</th>
                    <th className="py-3 px-4 font-extrabold">Bulanan Normal</th>
                    <th className="py-3 px-4 font-extrabold">Promo Desember</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {STREAM_PROMO_DESEMBER.tiers.map((tier) => (
                    <tr
                      key={tier.id}
                      className={
                        tier.secondMonthPromoIdr
                          ? 'bg-amber-50/55 font-semibold'
                          : 'hover:bg-slate-50/70'
                      }
                    >
                      <td className="py-3 px-4 font-extrabold text-slate-900">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span>{tier.name}</span>
                          {tier.speedMbps === 100 && (
                            <span className="rounded-full bg-[#C23B00] px-2 py-0.5 text-[10px] font-extrabold text-white">
                              Promo
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-700">{tier.speedMbps} Mbps</td>
                      <td className="py-3 px-4 font-black text-[#C23B00]">
                        {formatIdr(tier.monthlyPriceIdr)}
                      </td>
                      <td className="py-3 px-4">
                        {tier.secondMonthPromoIdr ? (
                          <span className="inline-flex rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                            Bln Ke-2 {formatIdr(tier.secondMonthPromoIdr)}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">Tanpa FUP • Fiber</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-600 font-semibold">
              *Bulan ke-3 kembali harga normal. Bebas kuota &amp; FUP.
            </span>
            <Link
              href="/paket/stream"
              className="inline-flex items-center gap-1 font-extrabold text-[#C23B00] hover:underline"
            >
              <span>Detail Paket Stream</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* BLOK 3: PROMO SPESIAL 12:12 (7–31 DESEMBER 2026) */}
        <div
          id="promo-1212-desember"
          className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#0F172A] text-white p-5 sm:p-7 shadow-xl border border-amber-300/35 flex flex-col justify-between space-y-5 scroll-mt-24"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-slate-950">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                3. {PROMO_1212_DESEMBER_HIGHLIGHT.title}
              </span>
            </div>

            <div className="space-y-3">
              {PROMO_1212_DESEMBER_HIGHLIGHT.schemes.map((scheme) => (
                <div
                  key={scheme.id}
                  className="rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-black text-amber-300">
                      {scheme.heading}
                    </h4>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      {scheme.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {scheme.plans.map((p) => (
                      <div
                        key={`${scheme.id}-${p.name}`}
                        className="rounded-xl bg-slate-950/45 border border-white/10 p-3 flex flex-col justify-between gap-1.5"
                      >
                        <div className="text-xs font-extrabold text-slate-200">{p.name}</div>
                        <div className="text-lg font-black text-amber-300">
                          {formatIdr(p.totalIdr)}
                        </div>
                        <div className="text-[11px] text-slate-300">
                          Setara {formatIdr(p.effectiveMonthlyIdr)}/bln
                        </div>
                        <TawkChatButton
                          trackingSource={`${trackingPrefix}_1212_${scheme.id}_${p.name}`}
                          packageName={`Promo 12:12 ${scheme.heading} — ${p.name} (${formatIdr(p.totalIdr)})`}
                          className="mt-1 inline-flex items-center justify-center gap-1 rounded-lg bg-[#C23B00] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#A63200] transition-colors"
                        >
                          <span>Klaim via Chat</span>
                        </TawkChatButton>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-amber-200 font-bold">
              Berlaku 7–31 Desember 2026
            </span>
            <a
              href={buildWhatsAppUrl(
                'Halo Yovi Oxygen, saya ingin daftar Promo Spesial 12:12 (Bayar 12 Gratis 12 / Bayar 3 Gratis 1) s.d. 31 Desember 2026.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-extrabold text-emerald-300 hover:underline"
            >
              <WhatsAppLogo className="h-3.5 w-3.5" />
              <span>Tanya WA {SITE_CONFIG.contactPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* BAR JAMINAN PENGEMBALIAN DANA 100% & FOOTNOTE */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#13293D] to-[#064E3B] p-5 sm:p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs sm:text-sm font-black uppercase tracking-wider text-amber-300">
              Jaminan Pengembalian Dana 100% Tanpa Potongan
            </p>
            <p className="text-xs text-slate-200 mt-0.5 leading-relaxed">
              Apabila pemasangan tidak dapat dilakukan, pengembalian maks. 14 hari kerja sesuai
              ketentuan. Konsultasi resmi hanya melalui Live Chat &amp; WhatsApp{' '}
              <strong className="text-white">{SITE_CONFIG.contactPhoneDisplay}</strong> (
              {SITE_CONFIG.contactPersonName}).
            </p>
          </div>
        </div>
        <p className="text-[11px] text-slate-300 md:text-right shrink-0">
          Promo berlaku s.d. 31 Des 2026
        </p>
      </div>
    </div>
  );

  if (isHome) {
    return (
      <section
        id="promo-nataru-2026"
        aria-label="Promo Internet Rumah Natal & Tahun Baru 2026 OxygenWiFi.id"
        className="py-12 lg:py-16 bg-gradient-to-b from-white via-[#FFFDF9] to-[#F8FAFC] border-t border-slate-200/70 scroll-mt-24"
      >
        <div className="oxy-container">{content}</div>
      </section>
    );
  }

  return (
    <section
      id="promo-nataru-2026"
      aria-label="Promo Internet Rumah Natal & Tahun Baru 2026 OxygenWiFi.id"
      className="scroll-mt-24"
    >
      {content}
    </section>
  );
}
