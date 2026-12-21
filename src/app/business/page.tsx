import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, Building2, CheckCircle2, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { MoraRepublicLogo } from '@/components/BrandLogos';
import { TawkChatButton } from '@/components/TawkChatButton';

export const metadata: Metadata = {
  title: 'Oxygen.id Business — Solusi Internet Fiber B2B & Korporasi',
  description:
    'Layanan internet dedicated dan broadband business 100% Fiber Optic Oxygen.id untuk UKM, perkantoran, hotel, dan enterprise.',
  alternates: {
    canonical: '/business',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Oxygen.id Business — Solusi Internet Fiber B2B & Korporasi',
    description:
      'Layanan internet dedicated dan broadband business 100% Fiber Optic Oxygen.id untuk UKM, perkantoran, hotel, dan enterprise.',
    url: '/business',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/hero-fiber.webp', width: 1280, height: 714, alt: 'Oxygen.id Business Fiber Optic' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oxygen.id Business — Solusi Internet Fiber B2B & Korporasi',
    description:
      'Layanan internet dedicated & broadband business 100% Fiber Optic untuk UKM, kantor, dan enterprise.',
    images: ['/images/hero-fiber.webp'],
  },
};

export default function BusinessPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <section className="relative bg-[#0B1120] text-white py-16 overflow-hidden border-b border-white/10">
        <img
          src="/images/hero-fiber.webp"
          alt="Oxygen.id Business MoraRepublic"
          width={1280}
          height={714}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#0F172A]/85 to-[#1E3A5F]/65" />
        <div className="relative z-10 oxy-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 px-3.5 py-1 text-xs font-extrabold text-sky-300 uppercase">
              <Briefcase className="h-3.5 w-3.5" /> Portal Lintas Segmen B2B
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold max-w-3xl">
              Oxygen.id Business — Konektivitas Fiber Andal untuk Pertumbuhan Bisnis
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Didukung jaringan backbone MoraRepublic dengan SLA hingga 99,5%, IP Static, dan
              dukungan NOC 24/7 untuk UKM, ruko, gedung perkantoran, dan enterprise.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <TawkChatButton
                trackingSource="business_hero_chat"
                packageName="Oxygen.id Business (B2B)"
                className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi via Live Chat</span>
              </TawkChatButton>
              <Link
                href="/paket"
                className="rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                Kembali ke Paket Residensial
              </Link>
            </div>
          </div>
          <div className="hidden lg:block shrink-0">
            <MoraRepublicLogo surface="dark" />
          </div>
        </div>
      </section>

      <div className="oxy-container mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Zap,
            title: 'Broadband Business (SME)',
            desc: 'Kecepatan simetris hingga 500 Mbps tanpa FUP dengan IP Public Static untuk kafe, ruko, dan kantor berkembang.',
          },
          {
            icon: ShieldCheck,
            title: 'Dedicated Internet Access (DIA)',
            desc: 'Bandwidth rasio 1:1 penuh dengan jaminan SLA 99,5%, routing BGP, dan pemantauan proaktif NOC 24/7.',
          },
          {
            icon: Building2,
            title: 'Managed WiFi & Mall Solutions',
            desc: 'Infrastruktur fiber in-building dan WiFi terkelola untuk apartemen, pusat perbelanjaan, dan hospitality.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-3xl bg-white p-7 border border-slate-200 shadow-xs space-y-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#FF5500]">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-extrabold text-[#1A1D20]">{card.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              <div className="pt-2 flex items-center gap-2 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> 100% Fiber Optic MoraRepublic
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
