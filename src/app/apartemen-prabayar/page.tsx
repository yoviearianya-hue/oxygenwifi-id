import type { Metadata } from 'next';
import WifiApartemenPrabayarPage from '@/app/wifi-apartemen-prabayar-oxygen/page';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/apartemen-prabayar`;

export const metadata: Metadata = {
  title: {
    absolute: 'WiFi Apartemen Prabayar Tanpa Kontrak | Oxygen WiFi ID',
  },
  description:
    'Layanan WiFi apartemen sistem prabayar mulai Rp 297.000/bln tanpa kontrak tahunan. Gratis instalasi, sewa ONT, dan PPN 11%, bebas FUP.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'WiFi Apartemen Prabayar Tanpa Kontrak | Oxygen WiFi ID',
    description:
      'Paket internet apartemen prabayar mulai Rp 297.000/bulan tanpa kontrak 1 tahun, gratis instalasi, sewa ONT, PPN 11%, dan bebas FUP.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/promo-apartemen-prabayar.jpg`,
        width: 800,
        height: 1222,
        alt: 'Paket WiFi Apartemen Prabayar OxygenWiFi.id mulai Rp 297.000/bulan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WiFi Apartemen Prabayar Tanpa Kontrak | Oxygen WiFi ID',
    description:
      'WiFi apartemen prabayar mulai Rp 297.000/bln tanpa kontrak tahunan, gratis instalasi, ONT, & PPN 11%.',
    images: [`${BASE_URL}/images/promo-apartemen-prabayar.jpg`],
  },
};

export default WifiApartemenPrabayarPage;
