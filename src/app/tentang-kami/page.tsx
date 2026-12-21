import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, CheckCircle2, MapPin, MessageCircle, ShieldCheck, Sparkles, Wifi } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { MoraRepublicLogo, OxygenPoweredLogo } from '@/components/BrandLogos';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';

export const metadata: Metadata = {
  title: 'Tentang Kami — Profil OxygenWiFi.id & MoraRepublic',
  description: `Profil resmi OxygenWiFi.id di bawah naungan ${SITE_CONFIG.legalCorporateName} (MoraRepublic) — penyedia layanan internet 100% Fiber Optic Unlimited Tanpa FUP di Indonesia.`,
  alternates: {
    canonical: '/tentang-kami',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Tentang Kami — Profil OxygenWiFi.id & MoraRepublic',
    description: `Profil resmi OxygenWiFi.id di bawah naungan ${SITE_CONFIG.legalCorporateName} (MoraRepublic) — penyedia layanan internet 100% Fiber Optic Unlimited Tanpa FUP di Indonesia.`,
    url: '/tentang-kami',
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/banners/hero-main-bg.webp', width: 1280, height: 714, alt: 'Tentang OxygenWiFi.id MoraRepublic' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tentang Kami — OxygenWiFi.id & MoraRepublic',
    description: `Profil resmi OxygenWiFi.id (${SITE_CONFIG.legalCorporateName}) penyedia internet 100% Fiber Optic Unlimited Tanpa FUP.`,
    images: ['/images/banners/hero-main-bg.webp'],
  },
};

export default function TentangKamiPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Tentang Perusahaan"
        badgeIcon={<Building2 className="h-3.5 w-3.5" />}
        title="Tentang OxygenWiFi.id — Powered by MoraRepublic"
        subtitle={`Layanan internet pita lebar 100% Fiber Optic (FTTH) Unlimited Tanpa FUP dari ${SITE_CONFIG.legalCorporateName} untuk keluarga Indonesia dan penghuni apartemen/close area.`}
        bgImage="/images/banners/hero-main-bg.jpg"
      />

      <div className="oxy-container mt-10 space-y-8">
        <section className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <OxygenPoweredLogo />
              <MoraRepublicLogo />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
              Internet untuk Kehidupan yang Lebih Baik
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              <strong>OxygenWiFi.id</strong> adalah portal layanan internet residensial dan kawasan
              terpadu di bawah naungan <strong>{SITE_CONFIG.legalCorporateName}</strong> (
              <strong>MoraRepublic</strong>). Dengan jaringan tulang punggung fiber optik nasional,
              kami menghadirkan koneksi super cepat dan stabil mulai 75 Mbps hingga 400 Mbps{' '}
              <em>Unlimited Tanpa FUP</em>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl bg-orange-50/80 border border-orange-200/70 p-4">
                <Wifi className="h-5 w-5 text-[#FF5500]" />
                <h3 className="mt-2 text-sm font-extrabold text-[#1A1D20]">100% Fiber Optic FTTH</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Jaringan serat optik penuh langsung ke rumah &amp; unit apartemen, bebas FUP.
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200/70 p-4">
                <ShieldCheck className="h-5 w-5 text-emerald-700" />
                <h3 className="mt-2 text-sm font-extrabold text-[#1A1D20]">Jaminan Dana 100%</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Jika pemasangan tidak dapat dilakukan, dana dikembalikan penuh maks. 14 hari kerja.
                </p>
              </div>
              <div className="rounded-2xl bg-sky-50/80 border border-sky-200/70 p-4">
                <Sparkles className="h-5 w-5 text-sky-700" />
                <h3 className="mt-2 text-sm font-extrabold text-[#1A1D20]">Oxygen Circle MGM</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Program ajak tetangga berhadiah potongan tagihan Rp 100.000 per referral.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-[#0F172A] text-white p-6 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-orange-300">
              Identitas Resmi &amp; Kantor Pusat
            </h3>
            <p className="text-sm font-bold">{SITE_CONFIG.legalCorporateName}</p>
            <p className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
              <MapPin className="h-4 w-4 text-[#FF6B24] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address}</span>
            </p>
            <ul className="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/10">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Paket Perumahan Stream 75–400 Mbps
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Prabayar Apartemen &amp; Close Area (Bulanan/Yearly)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Kepatuhan Privasi Data UU PDP RI
              </li>
            </ul>
            <div className="mt-2">
              <TawkChatButton
                trackingSource="tentang_kami_chat"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C23B00] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Live Chat Sales ({SITE_CONFIG.contactPersonName})</span>
              </TawkChatButton>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-[#1A1D20]">Informasi &amp; Dokumen Resmi</h2>
            <p className="text-xs text-slate-500">
              Pelajari katalog paket, hubungi kontak person WhatsApp resmi, atau tinjau ketentuan layanan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/paket"
              className="rounded-full bg-[#FF5500] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#E04800]"
            >
              Lihat Paket &amp; Harga
            </Link>
            <TawkChatButton
              trackingSource="tentang_kami_hubungi_kami"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-[#FF5500] hover:text-[#C23B00] transition-colors"
            >
              Hubungi Kami
            </TawkChatButton>
            <Link
              href="/syarat-ketentuan"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-[#FF5500]"
            >
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
