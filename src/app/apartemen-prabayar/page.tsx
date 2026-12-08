import type { Metadata } from 'next';
import WifiApartemenPrabayarPage from '@/app/wifi-apartemen-prabayar-oxygen/page';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

export const metadata: Metadata = {
  title: {
    absolute: 'WiFi Apartemen Prabayar Tanpa Kontrak | Oxygen WiFi ID',
  },
  description:
    'Layanan WiFi apartemen sistem prabayar mulai Rp 297.000/bln tanpa kontrak tahunan. Gratis instalasi, sewa ONT, dan PPN 11%, bebas FUP.',
  alternates: {
    canonical: `${BASE_URL}/wifi-apartemen-prabayar-oxygen`,
  },
};

export default WifiApartemenPrabayarPage;
