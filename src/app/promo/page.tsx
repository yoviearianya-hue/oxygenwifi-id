import React from 'react';
import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { PromoCatalogClient } from '@/components/PromoCatalogClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Promo Aktif & Program MGM Oxygen Circle — OxygenWiFi.id',
  description:
    'Katalog promo aktif OxygenWiFi.id: Promo Ajak Tetangga Oxygen Circle potongan Rp 100.000, Paket Perumahan Stream 75–400 Mbps mulai Rp 185rb, dan Prabayar Apartemen / Close Area bebas biaya instalasi Rp 400rb.',
  alternates: {
    canonical: '/promo',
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
        subtitle="Nikmati paket Perumahan Stream 75–400 Mbps mulai Rp 185.000/bulan, Prabayar Apartemen / Close Area gratis instalasi Rp 400rb, dan Promo Ajak Tetangga Oxygen Circle potongan tagihan Rp 100.000."
        bgImage="/images/banners/banner-oxygen-circle.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#0F172A]/82 to-[#0F172A]/50"
      />
      <div className="oxy-container mt-10">
        <PromoCatalogClient promos={cms.promos} />
      </div>
    </div>
  );
}
