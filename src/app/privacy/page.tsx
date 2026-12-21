import type { Metadata } from 'next';
import SyaratKetentuanPage from '@/app/syarat-ketentuan/page';

export const metadata: Metadata = {
  title: 'Privacy Policy — Kebijakan Privasi & UU PDP OxygenWiFi.id',
  description:
    'Kebijakan perlindungan data pribadi (UU PDP) serta syarat & ketentuan layanan internet OxygenWiFi.id (PT Ekamas Mora Republik Tbk).',
  alternates: {
    canonical: '/syarat-ketentuan',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default SyaratKetentuanPage;
