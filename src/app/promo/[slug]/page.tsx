import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { sanitizeBasicHtml, toSafeUrl } from '@/lib/security';
import { toWebpSrc } from '@/lib/site-config';
import { ShareButtonClient } from '@/components/ShareButtonClient';
import { OxygenPoweredLogo, WhatsAppLogo } from '@/components/BrandLogos';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = slug === 'mgm-july-2026' ? 'oxygen-circle-mgm' : slug;
  const cms = await readCmsStore();
  const promo = cms.promos.find((p) => p.slug === normalizedSlug || p.slug === slug);
  if (!promo) {
    return { title: 'Promo Tidak Ditemukan', alternates: { canonical: `/promo/${slug}` } };
  }
  return {
    title: promo.title,
    description: promo.excerpt,
    alternates: {
      canonical: `/promo/${promo.slug}`,
    },
  };
}

export default async function PromoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug === 'mgm-july-2026' ? 'oxygen-circle-mgm' : slug;
  const cms = await readCmsStore();
  const promo = cms.promos.find((p) => p.slug === normalizedSlug || p.slug === slug);

  if (!promo) {
    notFound();
  }

  const safeCtaUrl = toSafeUrl(promo.cta_target_url, '/berlangganan');
  const safeTermsHtml = sanitizeBasicHtml(promo.terms_and_conditions_html);
  const isWhatsAppCta = /(?:^|\/\/)(?:www\.|api\.)?(?:wa\.me|whatsapp\.com)(?:\/|\?|$)/i.test(
    safeCtaUrl
  );
  const isExternalCta =
    !isWhatsAppCta &&
    (safeCtaUrl.startsWith('http://') || safeCtaUrl.startsWith('https://'));
  const isSquareFlyer =
    promo.banner_desktop_url.includes('promo-oxygen-circle-mgm') ||
    promo.banner_desktop_url.includes('promo-apartemen-prabayar');

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <div className="relative bg-[#0B1120] text-white py-11 overflow-hidden border-b border-white/10">
        <img
          src="/images/banners/banner-oxygen-circle.webp"
          alt=""
          width={1280}
          height={714}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#0F172A]/88 to-[#0F172A]/60" />
        <div className="relative z-10 oxy-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <Link
              href="/promo"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-[#FF6B24]"
            >
              <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Promo
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-3 py-1 text-xs font-extrabold text-white">
                <Sparkles className="h-3.5 w-3.5" /> {promo.highlight_badge}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-orange-300" />
                Periode:{' '}
                {new Date(promo.start_date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                –{' '}
                {new Date(promo.end_date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold max-w-3xl">{promo.title}</h1>
          </div>
          <div className="hidden lg:block shrink-0">
            <OxygenPoweredLogo surface="dark" />
          </div>
        </div>
      </div>

      <div className="oxy-container mt-8 max-w-4xl">
        <article className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
          <div
            className={`overflow-hidden ${
              isSquareFlyer
                ? 'bg-gradient-to-br from-orange-50 via-white to-emerald-50 p-4 sm:p-6 flex justify-center'
                : 'h-64 sm:h-80 bg-slate-900'
            }`}
          >
            <img
              src={toWebpSrc(promo.banner_desktop_url)}
              alt={promo.title}
              width={680}
              height={680}
              loading="lazy"
              decoding="async"
              className={
                isSquareFlyer
                  ? 'w-full max-w-[540px] rounded-2xl object-contain shadow-lg ring-1 ring-slate-200'
                  : 'h-full w-full object-cover'
              }
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <p className="text-base text-slate-700 leading-relaxed">{promo.excerpt}</p>

            <div>
              <h2 className="text-lg font-extrabold text-[#1A1D20] mb-4">
                Mekanisme Klaim Promo
              </h2>
              <ol className="space-y-3">
                {promo.claim_steps.map((stepText, idx) => (
                  <li key={stepText} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C23B00] text-xs font-extrabold text-white mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200">
              <h2 className="text-base font-extrabold text-[#1A1D20] mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-[#FF5500]" />
                Syarat &amp; Ketentuan Promo
              </h2>
              <div
                className="prose-oxy text-sm"
                dangerouslySetInnerHTML={{ __html: safeTermsHtml }}
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <ShareButtonClient title={promo.title} />
              <div className="flex flex-wrap gap-3">
                <TawkChatButton
                  trackingSource="promo_detail_cek_area"
                  trackingEvent="click_cek_area"
                  trackingParams={{ promo_slug: promo.slug }}
                  className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-[#FF5500] hover:text-[#FF5500] transition-colors"
                >
                  Cek Area Dulu
                </TawkChatButton>
                {isWhatsAppCta ? (
                  <TawkChatButton
                    trackingSource="promo_detail_klaim"
                    trackingParams={{ promo_slug: promo.slug }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-7 py-2.5 text-sm font-extrabold text-white hover:bg-[#0E6030] transition-colors"
                  >
                    <WhatsAppLogo framed className="h-4.5 w-4.5" />
                    <span>Klaim via Live Chat Yovi Oxygen</span>
                  </TawkChatButton>
                ) : isExternalCta ? (
                  <a
                    href={safeCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-7 py-2.5 text-sm font-extrabold text-white hover:bg-[#0E6030] transition-colors"
                  >
                    <span>Klaim Promo Sekarang</span>
                  </a>
                ) : (
                  <TawkChatButton
                    trackingSource="promo_detail_klaim_daftar"
                    trackingParams={{ promo_slug: promo.slug }}
                    className="rounded-full bg-[#C23B00] px-7 py-2.5 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
                  >
                    Klaim &amp; Berlangganan Sekarang
                  </TawkChatButton>
                )}
                <TawkChatButton
                  trackingSource="promo_detail_chat"
                  trackingParams={{ promo_slug: promo.slug }}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-sm font-extrabold text-emerald-800 hover:bg-[#12783C] hover:text-white transition-colors"
                >
                  <WhatsAppLogo className="h-4.5 w-4.5" />
                  <span>Live Chat</span>
                </TawkChatButton>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
