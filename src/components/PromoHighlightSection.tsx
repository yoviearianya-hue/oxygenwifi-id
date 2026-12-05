import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, MessageCircle, Sparkles } from 'lucide-react';
import type { PromoCampaign } from '@/types/cms';
import { toWebpSrc } from '@/lib/site-config';
import { OxygenPoweredLogo, WhatsAppLogo } from './BrandLogos';
import { TawkChatButton } from './TawkChatButton';
import { WhatsAppCtaLink } from './WhatsAppCtaLink';

export function PromoHighlightSection({ promo }: { promo: PromoCampaign }) {
  const isMgmFlyer = promo.banner_desktop_url.includes('promo-oxygen-circle-mgm');

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="oxy-container">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              Promo Spesial &amp; Program MGM
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A1D20]">
              Penawaran Terbaik Bulan Ini
            </h2>
          </div>
          <Link
            href="/promo"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C23B00] hover:underline"
          >
            Semua Promo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B1120] via-[#172554] to-[#0F172A] shadow-2xl border border-slate-200/80">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#FF5500] via-amber-400 to-[#25D366]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div
              className={`relative overflow-hidden ${
                isMgmFlyer
                  ? 'lg:col-span-5 bg-gradient-to-br from-orange-50 via-white to-emerald-50/70 p-4 sm:p-6 flex flex-col items-center justify-center gap-3'
                  : 'lg:col-span-5 min-h-[280px] h-full'
              }`}
            >
              {isMgmFlyer && (
                <div className="w-full max-w-[440px] flex items-center justify-between gap-2 px-1">
                  <OxygenPoweredLogo surface="light" className="[&>img]:h-8" />
                  <span className="rounded-full bg-[#C23B00]/10 border border-[#C23B00]/25 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#C23B00]">
                    Resmi • Bebas FUP
                  </span>
                </div>
              )}
              <img
                src={toWebpSrc(promo.banner_desktop_url)}
                alt={`Promo Image — ${promo.title}`}
                width={680}
                height={680}
                loading="lazy"
                decoding="async"
                className={
                  isMgmFlyer
                    ? 'w-full max-w-[440px] h-auto rounded-2xl object-contain shadow-xl ring-1 ring-slate-200/80'
                    : 'h-full w-full object-cover'
                }
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 text-white flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  {promo.highlight_badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs px-3 py-1 text-xs font-semibold text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-orange-300" />
                  Berlaku s.d.{' '}
                  {new Date(promo.end_date).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                {promo.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {promo.excerpt}
              </p>

              {promo.claim_steps.length > 0 && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {promo.claim_steps.slice(0, 4).map((stepText, idx) => (
                    <div
                      key={stepText}
                      className="rounded-xl bg-white/10 border border-white/10 p-3 text-xs text-slate-100 leading-relaxed"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C23B00] text-[10px] font-extrabold text-white mr-2">
                        {idx + 1}
                      </span>
                      {stepText}
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={`/promo/${promo.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-700/30 hover:bg-[#A63200] transition-all"
                >
                  <span>Lihat Detail &amp; Cara Klaim</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <TawkChatButton
                  trackingSource="promo_highlight_live_chat"
                  trackingParams={{ promo_slug: promo.slug }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-5 py-3 text-sm font-extrabold text-white hover:bg-white/25 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat</span>
                </TawkChatButton>
                <WhatsAppCtaLink
                  message={`Halo Yovi Oxygen, saya ingin info & klaim promo ${promo.title}.`}
                  trackingSource="promo_highlight_ctwa"
                  trackingParams={{ promo_slug: promo.slug }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-700/25 hover:bg-[#0E6030] transition-colors"
                >
                  <WhatsAppLogo framed className="h-4 w-4" />
                  <span>WhatsApp Yovi</span>
                </WhatsAppCtaLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
