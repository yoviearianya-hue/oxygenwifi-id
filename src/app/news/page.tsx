import React from 'react';
import type { Metadata } from 'next';
import { Newspaper } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { NewsCatalogClient } from '@/components/NewsCatalogClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'News — Berita, Pengumuman & Siaran Pers OxygenWiFi.id',
  description:
    'Kabar terbaru seputar paket Stream 75–400 Mbps, Promo Oxygen Circle, perluasan jaringan fiber optik, dan siaran pers resmi OxygenWiFi.id MoraRepublic.',
  alternates: {
    canonical: '/news',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'News — Berita, Pengumuman & Siaran Pers OxygenWiFi.id',
    description:
      'Kabar terbaru seputar paket Stream 75–400 Mbps, Promo Oxygen Circle, perluasan jaringan fiber optik, dan siaran pers resmi OxygenWiFi.id MoraRepublic.',
    url: '/news',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/oxygen/hero-tvc-2026.webp', width: 1280, height: 714, alt: 'Newsroom OxygenWiFi.id' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'News — Berita & Siaran Pers OxygenWiFi.id',
    description:
      'Kabar terbaru seputar layanan internet fiber optik dan pengumuman resmi OxygenWiFi.id.',
    images: ['/images/oxygen/hero-tvc-2026.webp'],
  },
};

export default async function NewsPage() {
  const cms = await readCmsStore();
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Newsroom"
        badgeIcon={<Newspaper className="h-3.5 w-3.5" />}
        title="Berita, Pengumuman & Siaran Pers"
        subtitle="Ikuti perkembangan perluasan jaringan FTTH, fitur layanan terbaru, dan berita resmi dari OxygenWiFi.id — MoraRepublic."
        bgImage="/images/oxygen/hero-tvc-2026.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#0F172A]/86 to-[#0F172A]/60"
      />
      <div className="oxy-container mt-10">
        <NewsCatalogClient news={cms.news} />
      </div>
    </div>
  );
}
