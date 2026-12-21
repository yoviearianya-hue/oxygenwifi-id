import React from 'react';
import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { PromoCatalogClient } from '@/components/PromoCatalogClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { PromoNataruSection } from '@/components/PromoNataruSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Promo Nataru 2026 Oxylite & Oxygen Circle MGM',
  description:
    'Promo Nataru 2026 Oxylite 10–75 Mbps mulai Rp 116.550/bln all-in PPN (Pulau Jawa), gratis instalasi & sewa ONT, Stream 75–400 Mbps & Oxygen Circle Rp 100rb.',
  alternates: {
    canonical: '/promo',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Promo Nataru 2026 Oxylite & Oxygen Circle MGM | OxygenWiFi.id',
    description:
      'Promo Nataru 2026 Oxylite 10–75 Mbps mulai Rp 116.550/bln all-in PPN (Pulau Jawa), gratis instalasi & sewa ONT, serta Oxygen Circle potongan Rp 100rb.',
    url: '/promo',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/images/promo-nataru/promo-nataru-2026-oxylite.jpg',
        width: 1200,
        height: 1600,
        alt: 'Promo Nataru 2026 Oxygen.id Oxylite 10–75 Mbps Mulai Rp 116.550/Bln',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Promo Nataru 2026 Oxylite & Oxygen Circle MGM',
    description:
      'Oxylite 10–75 Mbps mulai Rp 116.550/bln all-in PPN khusus Pulau Jawa, harga flat, tanpa FUP & Oxygen Circle Rp 100rb.',
    images: ['/images/promo-nataru/promo-nataru-2026-oxylite.jpg'],
  },
};

export default async function PromoPage() {
  const cms = await readCmsStore();
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Kampanye & Promo Spesial"
        badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
        badgeTone="orange"
        title="Promo Aktif & Program MGM OxygenWiFi.id"
        subtitle="Nikmati Promo Nataru 2026 Oxylite 10–75 Mbps mulai Rp 116.550/bulan all-in PPN (khusus Area Pulau Jawa), Perumahan Stream 75–400 Mbps, Prabayar Apartemen gratis instalasi Rp 400rb, dan Promo Oxygen Circle Rp 100.000."
        bgImage="/images/banners/banner-oxygen-circle.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#0F172A]/82 to-[#0F172A]/50"
      />
      <div className="oxy-container mt-10 space-y-12">
        <PromoNataruSection variant="full" trackingPrefix="promo" />
        <PromoCatalogClient promos={cms.promos} />
      </div>
    </div>
  );
}
