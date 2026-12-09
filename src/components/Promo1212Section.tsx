import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Flame,
  MessageCircle,
  Sparkles,
  Tv,
  Zap,
} from 'lucide-react';
import {
  PROMO_1212_GROUPS,
  PROMO_1212_META,
  PROMO_1212_PUBLIC_FAQS,
  PROMO_1212_VIDIO_ADDON,
} from '@/data/promo1212';
import { formatIdr } from '@/lib/site-config';
import { TawkChatButton } from '@/components/TawkChatButton';

interface Promo1212SectionProps {
  variant?: 'full' | 'home';
  trackingPrefix?: string;
}

export function Promo1212Section({
  variant = 'full',
  trackingPrefix = 'paket',
}: Promo1212SectionProps) {
  const isHome = variant === 'home';

  return (
    <section
      id="promo-1212"
      aria-labelledby={`${trackingPrefix}-promo-1212-heading`}
      className={
        isHome
          ? 'py-14 lg:py-16 bg-gradient-to-b from-[#F5F7FA] via-white to-[#F5F7FA] border-t border-slate-200/80 scroll-mt-24'
          : 'space-y-6 scroll-mt-24'
      }
    >
      <div className={isHome ? 'oxy-container space-y-6' : 'space-y-6'}>
        {/* Hero Banner Strip — Road to 12.12 */}
        <div className="relative overflow-hidden rounded-3xl bg-[#160D4A] text-white shadow-2xl border border-indigo-900/70">
          <img
            src={PROMO_1212_META.bannerImage}
            alt={PROMO_1212_META.bannerAlt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120A3D]/95 via-[#1C115A]/85 to-[#160D4A]/45" />

          <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8F526] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#160D4A] shadow-sm">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Promo 12.12 Oxygen.id
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-xs px-3 py-1 text-xs font-bold text-white">
                  <Calendar className="h-3.5 w-3.5 text-[#C8F526]" aria-hidden="true" />
                  Periode {PROMO_1212_META.periodLabel}
                </span>
              </div>

              <h2
                id={`${trackingPrefix}-promo-1212-heading`}
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white"
              >
                Promo Advance Payment 12.12:{' '}
                <span className="text-[#C8F526]">3 Get 1, 12 Get 12</span> &amp; Vidio Platinum
              </h2>

              <p className="text-xs sm:text-sm lg:text-base text-slate-200 leading-relaxed">
                Nikmati <strong>Stream 300 Mbps &amp; 400 Mbps</strong> unlimited tanpa FUP dengan
                hemat hingga <strong>50% (setara Rp 137.838/bulan sebelum PPN)</strong> lewat skema
                Advance Payment, plus Add-On <strong>Vidio Platinum cuma Rp 39.000 per 3 Bulan</strong>!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <TawkChatButton
                trackingSource={`${trackingPrefix}_promo1212_banner_chat`}
                trackingEvent="click_cek_area"
                packageName="Promo 12.12 Oxygen.id (AP 3 Get 1 / AP 12 Get 12 / Vidio Platinum)"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-orange-950/40 hover:bg-[#E04800] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Klaim Promo 12.12 via Live Chat</span>
              </TawkChatButton>
              {isHome ? (
                <Link
                  href="/paket#promo-1212"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-white/25 transition-colors"
                >
                  <span>Detail Harga &amp; S&amp;K Promo 12.12</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/promo/promo-12-12-oxygen"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-white/25 transition-colors"
                >
                  <span>Lihat Halaman Promo 12.12</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* 2 Advance Payment Groups: AP 3 Get 1 & AP 12 Get 12 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROMO_1212_GROUPS.map((group) => (
            <article
              key={group.id}
              className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Product Visual Header */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#160D4A]">
                  <img
                    src={group.imageSrc}
                    alt={group.imageAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${group.accentGradient} opacity-75 mix-blend-multiply`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/35 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8F526] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#160D4A] shadow-sm">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {group.highlightBadge}
                    </span>
                    <span className="rounded-full bg-black/50 backdrop-blur-xs border border-white/15 px-2.5 py-1 text-[11px] font-bold text-white">
                      Internet Only
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-200 leading-relaxed">{group.subtitle}</p>
                  </div>
                </div>

                {/* Official Stream 300 & Stream 400 Price Cards */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {group.tiers.map((tier) => (
                      <div
                        key={tier.id}
                        className="rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-[#F5F3FF] via-white to-white p-4 flex flex-col justify-between gap-4 shadow-2xs hover:border-[#6D28D9] transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#4C1D95] px-2.5 py-1 text-xs font-extrabold text-white">
                              <Zap className="h-3.5 w-3.5 text-[#C8F526]" aria-hidden="true" />
                              Stream {tier.speedMbps} Mbps*
                            </span>
                            {tier.badge && (
                              <span className="rounded-full bg-[#C8F526] px-2 py-0.5 text-[10px] font-extrabold text-[#160D4A]">
                                {tier.badge}
                              </span>
                            )}
                          </div>

                          <div className="mt-3.5">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Harga Promo ({group.paidMonths} Bln + Gratis {group.freeMonths} Bln)
                            </div>
                            <div className="mt-0.5 text-2xl font-extrabold text-[#160D4A] tracking-tight">
                              {formatIdr(tier.priceBeforePpn)}
                            </div>
                            <div className="mt-1 inline-flex items-center rounded-lg bg-indigo-50 border border-indigo-200/70 px-2.5 py-1 text-xs font-extrabold text-[#4C1D95]">
                              After PPN: {formatIdr(tier.priceAfterPpn)}
                            </div>
                            <p className="mt-2 text-xs font-semibold text-slate-700">
                              Setara{' '}
                              <strong className="text-[#C23B00]">
                                {formatIdr(tier.equivalentMonthlyBeforePpn)}/bulan
                              </strong>{' '}
                              <span className="text-[11px] text-slate-500">(sebelum PPN)</span>
                            </p>
                            <p className="text-[11px] text-slate-500">
                              ± {formatIdr(tier.equivalentMonthlyAfterPpn)}/bulan setelah PPN 11%
                            </p>
                          </div>
                        </div>

                        <TawkChatButton
                          trackingSource={`${trackingPrefix}_promo1212_${tier.id}`}
                          trackingParams={{ promo_tier: tier.id, speed_mbps: tier.speedMbps }}
                          packageName={`${tier.planName} — After PPN ${formatIdr(tier.priceAfterPpn)}`}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#4C1D95] py-2.5 text-xs font-extrabold text-white hover:bg-[#C23B00] transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pilih {group.code} • Live Chat</span>
                        </TawkChatButton>
                      </div>
                    ))}
                  </div>

                  {/* Public Terms List */}
                  <ul className="space-y-1.5 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-xs text-slate-600">
                    {group.terms.map((term) => (
                      <li key={term} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#4C1D95] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Promo 3: Add-On Vidio Platinum 3 Bulan */}
        <article className="rounded-3xl bg-white border border-rose-200/90 overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-5 min-h-[220px] lg:min-h-[280px] overflow-hidden bg-slate-950">
            <img
              src={PROMO_1212_VIDIO_ADDON.imageSrc}
              alt={PROMO_1212_VIDIO_ADDON.imageAlt}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/35" />
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                <Tv className="h-3.5 w-3.5" aria-hidden="true" />
                {PROMO_1212_VIDIO_ADDON.badge}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="inline-block rounded-lg bg-black/60 backdrop-blur-xs border border-white/15 px-3 py-1 text-xs font-extrabold text-amber-300">
                Vidio Platinum • Olahraga Live &amp; Film 4K
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-rose-700">
                  Promo 12.12 Hiburan • Berlaku untuk Semua Paket Oxygen.id
                </span>
                <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
                  {PROMO_1212_VIDIO_ADDON.title}
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                <div className="rounded-2xl bg-purple-50 border border-purple-200/80 px-4 py-3">
                  <div className="text-[11px] font-bold text-purple-800 uppercase">Harga Normal</div>
                  <div className="mt-0.5 text-lg font-extrabold text-slate-400 line-through">
                    {formatIdr(PROMO_1212_VIDIO_ADDON.normalMonthlyBeforePpn)}/bln
                  </div>
                  <div className="text-[11px] text-slate-500">
                    After PPN: {formatIdr(PROMO_1212_VIDIO_ADDON.normalMonthlyAfterPpn)}/bln
                  </div>
                </div>

                <ArrowRight
                  className="hidden sm:block h-5 w-5 text-[#C23B00] shrink-0"
                  aria-hidden="true"
                />

                <div className="flex-1 rounded-2xl bg-gradient-to-r from-amber-100 via-orange-50 to-rose-50 border border-orange-300 px-5 py-3.5 shadow-2xs">
                  <div className="text-[11px] font-extrabold text-[#C23B00] uppercase">
                    Harga Promo 12.12 (Bayar di Depan 3 Bulan)
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                      {formatIdr(PROMO_1212_VIDIO_ADDON.promo3MonthsBeforePpn)}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#C23B00]">
                      per 3 Bulan
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-700">
                    After PPN: {formatIdr(PROMO_1212_VIDIO_ADDON.promo3MonthsAfterPpn)} (total 3
                    bulan!)
                  </div>
                </div>
              </div>

              <ul className="space-y-1.5 text-xs text-slate-600">
                {PROMO_1212_VIDIO_ADDON.terms.map((term) => (
                  <li key={term} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-500">
                Periode promo: <strong className="text-slate-800">8–31 Desember 2026</strong>
              </span>
              <TawkChatButton
                trackingSource={`${trackingPrefix}_promo1212_vidio_addon`}
                packageName="Promo 12.12 Add-On Vidio Platinum 3 Bulan (Rp 39.000 / After PPN Rp 43.290)"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md hover:bg-rose-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Tambah Vidio Platinum via Live Chat</span>
              </TawkChatButton>
            </div>
          </div>
        </article>

        {/* Public Customer FAQ for Promo 12.12 (Full variant only) */}
        {!isHome && (
          <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#1A1D20]">
                FAQ Singkat Promo 12.12 Oxygen.id
              </h3>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-[#4C1D95]">
                {PROMO_1212_META.deadlineLabel}
              </span>
            </div>
            <div className="space-y-2.5">
              {PROMO_1212_PUBLIC_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
                >
                  <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#4C1D95]"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
