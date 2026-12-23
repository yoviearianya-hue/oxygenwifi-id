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
    homeTitle: 'Oxygen WiFi & Internet Rumah Unlimited | Daftar Resmi 2026',
    homeDescription:
      'Pasang Oxygen WiFi & internet rumah fiber optik unlimited tanpa FUP. Cek tarif paket terbaru, promo gratis instalasi, dan daftar wifi oxygen online.',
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

const OPTIMIZED_WEBP_BASES = new Set([
  '/images/banners/hero-main-bg',
  '/images/banners/banner-stream-400',
  '/images/banners/banner-oxygen-circle',
  '/images/hero-fiber',
  '/images/promo-banner-bg',
  '/images/oxygen/hero-tvc-2026',
  '/images/promo-oxygen-circle-mgm',
  '/images/promo-apartemen-prabayar',
  '/images/oxygen/card-home',
  '/images/oxygen/card-apartment',
  '/images/oxygen/card-caripaket',
  '/images/oxygen/card-whatsapp',
  '/images/oxygen/news-1',
  '/images/oxygen/news-2',
  '/images/oxygen/news-3',
  '/images/logo-whatsapp-3d',
  '/images/logo-morarepublic',
  '/images/logo-oxygen',
  '/images/logo-oxygen-powered',
  '/images/oxygen/logo-stream',
  '/images/oxygen/ico-fiber',
  '/images/oxygen/ico-wifi',
  '/images/oxygen/ico-no-fup',
  '/images/oxygen/ico-apps',
  '/images/oxygen/chat-mascot',
  '/images/products/promo-1212-banner',
  '/images/products/product-stream-ultra',
  '/images/products/product-stream-home',
  '/images/products/product-apartemen-fiber',
  '/images/products/product-vidio-entertainment',
  '/images/promo-1212/hero-promo-1212',
  '/images/promo-1212/card-3get1-wfh',
  '/images/promo-1212/card-12get12-family',
  '/images/promo-1212/addon-vidio-banner',
  '/images/promo-1212/why-fiber-ecosystem',
  '/images/promo-1212/testimonial-gamer-creator',
  '/images/promo-nataru/promo-nataru-2026-oxylite',
  '/images/dashboard/hero-festive-nataru',
  '/images/dashboard/hero-december-deals',
  '/images/dashboard/showcase-stream-home',
  '/images/dashboard/showcase-entertainment-family',
  '/images/dashboard/showcase-apartment-flex',
  '/images/dashboard/tvc-holiday-studio',
  '/images/dashboard/festive-promo-art',
]);

const SMALL_WEBP_BASES = new Set([
  '/images/banners/banner-stream-400',
  '/images/banners/banner-oxygen-circle',
  '/images/hero-fiber',
  '/images/oxygen/hero-tvc-2026',
  '/images/dashboard/hero-festive-nataru',
  '/images/dashboard/hero-december-deals',
]);

/** Mengarahkan gambar lokal teroptimasi ke varian WebP tanpa mematahkan URL eksternal / CMS baru. */
export function toWebpSrc(src: string, variant?: 'sm' | 'mobile'): string {
  if (!src || !src.startsWith('/images/')) return src;
  const base = src.replace(/\.(?:jpe?g|png|gif|webp)$/i, '');
  if (variant === 'mobile' && base === '/images/banners/hero-main-bg') {
    return `${base}-mobile.webp`;
  }
  if (variant === 'sm' && SMALL_WEBP_BASES.has(base)) {
    return `${base}-sm.webp`;
  }
  if (OPTIMIZED_WEBP_BASES.has(base)) {
    return `${base}.webp`;
  }
  return src;
}
