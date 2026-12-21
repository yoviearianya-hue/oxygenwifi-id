import React from 'react';
import type { Metadata } from 'next';
import { BookOpen, Clock, MessageCircle } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Tips & Tutorial — Panduan Teknis Mandiri OxygenWiFi.id',
  description:
    'Panduan pengaturan password WiFi ONT, optimasi sinyal Dual Band, promo MGM Oxygen Circle, dan penggunaan Modem ONT OxygenWiFi.id.',
  alternates: {
    canonical: '/bantuan/tips-tutorial',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Tips & Tutorial — Panduan Teknis Mandiri OxygenWiFi.id',
    description:
      'Panduan pengaturan password WiFi ONT, optimasi sinyal Dual Band, promo MGM Oxygen Circle, dan penggunaan Modem ONT OxygenWiFi.id.',
    url: '/bantuan/tips-tutorial',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/banners/banner-stream-400.webp', width: 1280, height: 714, alt: 'Tips & Tutorial OxygenWiFi.id' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tips & Tutorial — Panduan Teknis Mandiri OxygenWiFi.id',
    description:
      'Panduan pengaturan WiFi ONT, optimasi sinyal Dual Band, dan tips teknis OxygenWiFi.id.',
    images: ['/images/banners/banner-stream-400.webp'],
  },
};

export default async function TipsTutorialPage() {
  const cms = await readCmsStore();

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Panduan Mandiri"
        badgeIcon={<BookOpen className="h-3.5 w-3.5" />}
        title="Tips & Tutorial"
        subtitle="Maksimalkan performa jaringan WiFi rumah Anda hingga 400 Mbps dengan panduan langkah demi langkah berikut."
        bgImage="/images/banners/banner-stream-400.jpg"
      />

      <div className="oxy-container mt-10 space-y-6">
        {cms.tutorials.map((tut) => (
          <article
            key={tut.id}
            className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-xs"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-orange-50 px-3 py-1 font-extrabold text-[#FF5500]">
                {tut.category}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-600">
                Level: {tut.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="h-3.5 w-3.5" /> {tut.read_time_minutes} mnt
              </span>
            </div>

            <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              {tut.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">{tut.summary}</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {tut.steps.map((st, idx) => (
                <div
                  key={st.title}
                  className="rounded-2xl bg-slate-50 p-5 border border-slate-200/80"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5500] text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <h3 className="mt-3 text-sm font-extrabold text-slate-900">{st.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>
          </article>
        ))}

        <div className="rounded-3xl bg-slate-900 p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold">Masih Mengalami Kendala Teknis?</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Hubungi langsung tim {SITE_CONFIG.contactPersonName} melalui Live Chat untuk bantuan
              teknis cepat.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <TawkChatButton
              trackingSource="tips_tutorial_chat"
              className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Buka Live Chat</span>
            </TawkChatButton>
          </div>
        </div>
      </div>
    </div>
  );
}
