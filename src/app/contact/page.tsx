import type { Metadata } from 'next';
import HubungiKamiPage from '@/app/bantuan/hubungi-kami/page';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact Us — Hubungi WhatsApp Resmi Yovi Oxygen',
  description: `Hubungi kontak person resmi OxygenWiFi.id via WhatsApp ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}) untuk pasang baru, Promo Oxygen Circle, dan layanan pelanggan.`,
  alternates: {
    canonical: 'https://oxygenwifi.id/bantuan/hubungi-kami',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default HubungiKamiPage;
