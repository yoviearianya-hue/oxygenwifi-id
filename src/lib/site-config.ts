export const SITE_CONFIG = {
  brandName: 'OxygenWiFi.id',
  parentGroup: 'MoraRepublic',
  legalCorporateName: 'PT Ekamas Mora Republik Tbk',
  entityName: 'PT Ekamas Mora Republik Tbk (OxygenWiFi.id — MoraRepublic)',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://oxygenwifi.id',
  appEnv: process.env.NEXT_PUBLIC_APP_ENV || 'production',
  appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.2.0',
  contactPersonName: 'Yovi Oxygen',
  contactPhoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || '0817 9088 885',
  contactPhoneTel: process.env.NEXT_PUBLIC_CONTACT_PHONE_RAW || '08179088885',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '628179088885',
  whatsappUrl: 'https://wa.me/628179088885',
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    'Cervino Village, Jl. KH Abdullah Syafei No.27 , Tebet Jakarta Selatan, Indonesia - 12820',
  copyright: '© 2026 OxygenWiFi.id — Powered by MoraRepublic. All rights reserved.',
  seo: {
    homeTitle: 'OxygenWiFi.id: WiFi Rumah Super Cepat & Apartemen Prabayar Unlimited',
    homeDescription:
      'WiFi Rumah Super Cepat OxygenWiFi.id — Internet Unlimited Tanpa FUP, Tanpa Ribet mulai Rp 185.000/bln (Perumahan Stream 75–400 Mbps) & Prabayar Apartemen / Close Area mulai Rp 297.000/bln. Hubungi WhatsApp Yovi Oxygen 0817 9088 885.',
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
    gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '950893266947685',
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatBillingCycle(cycle: string): string {
  switch (cycle) {
    case 'monthly':
      return '/bulan';
    case 'yearly':
      return '/tahun';
    default:
      return '';
  }
}
