import type { Metadata } from 'next';
import FaqPage from '@/app/bantuan/faq/page';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

export const metadata: Metadata = {
  title: {
    absolute: 'FAQ Pemasangan, Biaya Instalasi & ONT | Oxygen WiFi ID',
  },
  description:
    'Rincian biaya instalasi, ketentuan perangkat modem ONT, syarat pemasangan WiFi rumah, apartemen, dan hunian sewa/kost OxygenWiFi.id.',
  alternates: {
    canonical: `${BASE_URL}/bantuan/faq`,
  },
};

export default FaqPage;
