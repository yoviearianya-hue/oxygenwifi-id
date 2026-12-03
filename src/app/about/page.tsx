import type { Metadata } from 'next';
import TentangKamiPage from '@/app/tentang-kami/page';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About OxygenWiFi.id — Tentang Kami & Profil MoraRepublic',
  description: `Profil resmi OxygenWiFi.id (${SITE_CONFIG.legalCorporateName} / MoraRepublic), layanan WiFi rumah 100% Fiber Optic Unlimited Tanpa FUP.`,
  alternates: {
    canonical: '/about',
  },
};

export default TentangKamiPage;
