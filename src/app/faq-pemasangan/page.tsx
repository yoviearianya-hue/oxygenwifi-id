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
    'Rincian biaya instalasi, ketentuan perangkat modem ONT, syarat pemasangan WiFi rumah, apartemen, dan hunian sewa/kost OxygenWiFi.id.',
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
      'Jawaban lengkap seputar syarat pasang, biaya instalasi fiber optik, ketentuan perangkat ONT, dan jaminan pengembalian dana 100% OxygenWiFi.id.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/banners/hero-main-bg.jpg`,
        width: 1280,
        height: 714,
        alt: 'FAQ Pemasangan & Ketentuan ONT OxygenWiFi.id',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ Pemasangan, Biaya Instalasi & ONT | Oxygen WiFi ID',
    description:
      'Syarat pemasangan, rincian biaya instalasi, dan ketentuan modem ONT layanan fiber optik OxygenWiFi.id.',
    images: [`${BASE_URL}/images/banners/hero-main-bg.jpg`],
  },
};

export default FaqPage;
