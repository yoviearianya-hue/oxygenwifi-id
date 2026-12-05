import React from 'react';
import type { Metadata } from 'next';
import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { ContactFormClient } from '@/components/ContactFormClient';
import { WhatsAppLogo } from '@/components/BrandLogos';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppCtaLink } from '@/components/WhatsAppCtaLink';

export const metadata: Metadata = {
  title: 'Hubungi Kami — WhatsApp Resmi Yovi Oxygen (OxygenWiFi.id)',
  description: `Terhubung langsung via WhatsApp dengan ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}) untuk pendaftaran WiFi OxygenWiFi.id, Promo Oxygen Circle, dan layanan pelanggan.`,
  alternates: {
    canonical: '/bantuan/hubungi-kami',
  },
};

export default function HubungiKamiPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Kontak Person Langsung via WhatsApp"
        badgeIcon={<WhatsAppLogo className="h-4 w-4" />}
        badgeTone="emerald"
        title="Hubungi Kami"
        subtitle={
          <>
            Seluruh pertanyaan pendaftaran baru, program MGM Oxygen Circle, jangkauan lokasi, dan
            layanan pelanggan terhubung langsung ke WhatsApp resmi{' '}
            <strong className="text-white">{SITE_CONFIG.contactPersonName}</strong>.
          </>
        }
        bgImage="/images/banners/banner-oxygen-circle.jpg"
      />

      <div className="oxy-container mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct WhatsApp Contact Person */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-xs space-y-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                WhatsApp Langsung • {SITE_CONFIG.contactPersonName}
              </p>
              <WhatsAppCtaLink
                trackingSource="hubungi_kami_phone_ctwa"
                className="mt-2 inline-flex items-center gap-3 text-2xl font-extrabold text-[#1A1D20] hover:text-[#12783C] transition-colors"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 p-1.5 border border-emerald-200 shadow-xs">
                  <WhatsAppLogo className="h-8 w-8" />
                </span>
                <span>{SITE_CONFIG.contactPhoneDisplay}</span>
              </WhatsAppCtaLink>
              <p className="mt-2 text-xs text-slate-600">
                Respon cepat untuk pasang WiFi baru (Stream 75–400 Mbps), pengajuan referral Oxygen
                Circle (Rp 100.000), maupun bantuan teknis — pilih Web Live Chat atau WhatsApp
                langsung.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <TawkChatButton
                  trackingSource="hubungi_kami_live_chat"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Live Chat di Website (Online)</span>
                </TawkChatButton>
                <WhatsAppCtaLink
                  trackingSource="hubungi_kami_ctwa"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#12783C] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors shadow-sm"
                >
                  <WhatsAppLogo framed className="h-4 w-4" />
                  <span>Chat WhatsApp {SITE_CONFIG.contactPersonName} Sekarang</span>
                </WhatsAppCtaLink>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF5500]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  Kantor Pusat ({SITE_CONFIG.parentGroup})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  <strong>{SITE_CONFIG.legalCorporateName}</strong> — {SITE_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">Jam Operasional</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Layanan WhatsApp &amp; NOC 24 Jam / 7 Hari • Kantor Pusat: Senin – Jumat (08:30 –
                  17:30 WIB)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Ticket Form */}
        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}
