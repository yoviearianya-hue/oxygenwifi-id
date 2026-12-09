import React from 'react';
import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { PromoCatalogClient } from '@/components/PromoCatalogClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { Promo1212Section } from '@/components/Promo1212Section';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Promo 12.12 & Program MGM Oxygen Circle — OxygenWiFi.id',
  description:
    'Promo 12.12 Oxygen.id (8–31 Des 2026): AP 3 Get 1 & AP 12 Get 12 Stream 300–400 Mbps setara Rp 137rb/bln, Add-On Vidio Platinum Rp 39rb/3 bln, dan Oxygen Circle Rp 100rb.',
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
      <div className="oxy-container mt-10 space-y-12">
        <Promo1212Section variant="full" trackingPrefix="promo" />
        <PromoCatalogClient promos={cms.promos} />
      </div>
    </div>
  );
}
