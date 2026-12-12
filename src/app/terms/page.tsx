import type { Metadata } from 'next';
import SyaratKetentuanPage from '@/app/syarat-ketentuan/page';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Syarat & Ketentuan OxygenWiFi.id',
  description:
    'Syarat & ketentuan resmi berlangganan internet OxygenWiFi.id, Jaminan Pengembalian Dana 100%, Program Oxygen Circle MGM, dan kepatuhan UU PDP.',
  alternates: {
    canonical: 'https://oxygenwifi.id/syarat-ketentuan',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default SyaratKetentuanPage;
