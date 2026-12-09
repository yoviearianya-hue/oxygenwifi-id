import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { Promo1212FullPageContent } from '@/components/Promo1212FullPageContent';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/promo-1212`;

export const metadata: Metadata = {
  title: {
    absolute: 'Promo 12.12 Oxygen WiFi: 300 Mbps Rp 137rb/Bln | 12 Get 12',
  },
  description:
    'Flash Promo 12.12 Oxygen.id (8–31 Des 2026): Bayar 12 Gratis 12 WiFi 300 Mbps setara Rp 137rb/bln, AP 3 Get 1, & Vidio Platinum Rp 13rb/bln.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Promo 12.12 Oxygen WiFi: 300 Mbps Rp 137rb/Bln | 12 Get 12',
    description:
      'Bayar 1 tahun gratis 1 tahun penuh! Stream 300 Mbps setara Rp 137.838/bln & 400 Mbps setara Rp 160.360/bln (pre-PPN), plus Add-On Vidio Platinum Rp 39rb/3 bln.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/promo-1212/hero-promo-1212.webp`,
        width: 1280,
        height: 720,
        alt: 'Flash Promo 12.12 Oxygen.id — WiFi 300 Mbps Cuma Rp 137 Ribuan/Bulan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Promo 12.12 Oxygen WiFi: 300 Mbps Cuma Rp 137rb/Bln',
    description:
      'Bayar 12 Gratis 12 Bulan (24 bln aktif) atau Bayar 3 Gratis 1 Bulan tanpa FUP + Vidio Platinum Rp 13rb/bln. Periode 8–31 Des 2026.',
    images: [`${BASE_URL}/images/promo-1212/hero-promo-1212.webp`],
  },
};

export default function Promo1212Page() {
  return <Promo1212FullPageContent canonicalUrl={PAGE_URL} />;
}
