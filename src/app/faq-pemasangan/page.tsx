import type { Metadata } from 'next';
import FaqPage from '@/app/bantuan/faq/page';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/faq-pemasangan`;

export const metadata: Metadata = {
  title: {
    absolute: 'FAQ Pemasangan, Biaya Instalasi & ONT | Oxygen WiFi ID',
  },
  description:
    'Panduan lengkap daftar wifi oxygen online, syarat pemasangan baru, rincian biaya instalasi & ONT, serta info promo oxygen internet terbaru bulan ini.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'FAQ Pemasangan, Biaya Instalasi & ONT | Oxygen WiFi ID',
    description:
      'Panduan lengkap daftar wifi oxygen online, syarat pemasangan baru, rincian biaya instalasi & ONT, serta info promo oxygen internet terbaru bulan ini.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/banners/hero-main-bg.jpg`,
        width: 1280,
        height: 714,
        alt: 'FAQ Pemasangan & Panduan Daftar WiFi Oxygen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ Pemasangan, Biaya Instalasi & ONT | Oxygen WiFi ID',
    description:
      'Panduan daftar wifi oxygen, syarat pemasangan baru, biaya instalasi & perangkat ONT, serta promo terbaru OxygenWiFi.id.',
    images: [`${BASE_URL}/images/banners/hero-main-bg.jpg`],
  },
};

export default FaqPage;
