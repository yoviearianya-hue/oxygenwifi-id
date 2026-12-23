import { SITE_CONFIG } from './site-config';
import {
  OXYLITE_JAWA_PACKAGES,
  OXYLITE_NON_JAWA_PACKAGES,
} from '@/data/promoNataru';

/**
 * Structured data (Schema.org JSON-LD) untuk OxygenWiFi.id.
 * - SITE_JSON_LD: dipasang di <head> seluruh halaman (LocalBusiness + OfferCatalog + WebSite).
 * - HOME_FAQ_JSON_LD: dipasang di <head> halaman utama (/) saja, sesuai FAQ yang tampil di beranda.
 *
 * Catatan: schema.org tidak memiliki tipe resmi "InternetServiceProvider",
 * sehingga digunakan LocalBusiness (subtipe Organization) agar lolos validator Google.
 */

const SITE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const SITE_URL_SLASH = `${SITE_URL}/`;
const ORG_ID = `${SITE_URL}/#organization`;
const CATALOG_ID = `${SITE_URL}/#offer-catalog`;

type CatalogPackage = {
  name: string;
  description: string;
  price: number;
  url: string;
  isStartingPrice?: boolean;
  taxIncluded?: boolean;
  areaServedName?: string;
};

export const OFFER_CATALOG_PACKAGES: CatalogPackage[] = [
  ...OXYLITE_JAWA_PACKAGES.map((pkg, idx) => ({
    name: `${pkg.name} — Area Jawa`,
    description: `WiFi Fiber ${pkg.name} ${pkg.speedMbps} Mbps Unlimited Tanpa FUP, Gratis Pemasangan & Sudah Termasuk Pajak (Area Jawa)`,
    price: pkg.priceAllInIdr,
    url: `${SITE_URL}/promo-nataru-2026`,
    isStartingPrice: idx === 0,
    taxIncluded: true,
    areaServedName: 'Jawa (Indonesia)',
  })),
  ...OXYLITE_NON_JAWA_PACKAGES.map((pkg) => ({
    name: `${pkg.name} — Area Non-Jawa`,
    description: `WiFi Fiber ${pkg.name} ${pkg.speedMbps} Mbps Unlimited Tanpa FUP, Gratis Pemasangan & Sudah Termasuk Pajak (Area Non-Jawa)`,
    price: pkg.priceAllInIdr,
    url: `${SITE_URL}/promo-nataru-2026`,
    taxIncluded: true,
    areaServedName: 'Luar Jawa (Indonesia)',
  })),
  {
    name: 'Stream 75',
    description: 'WiFi Rumah 75 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
    price: 185000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 100 Promo',
    description: 'WiFi Rumah 100 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
    price: 199000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 200',
    description:
      'WiFi Rumah 200 Mbps Unlimited Tanpa FUP (Promo Desember: Bulan kedua hanya Rp 134.561)',
    price: 242000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 300',
    description:
      'WiFi Rumah 300 Mbps Unlimited Tanpa FUP (Promo Desember: Bulan kedua Rp 134.561 & 12:12 Bayar 12 Gratis 12 Rp 3.672.000)',
    price: 306000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 400',
    description:
      'WiFi Rumah 400 Mbps Unlimited Tanpa FUP (Promo Desember: Bulan kedua Rp 134.561 & 12:12 Bayar 12 Gratis 12 Rp 4.272.000)',
    price: 356000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Paket Apartemen Prabayar',
    description:
      'Internet Apartemen & Close Area Sistem Prabayar 75–200 Mbps Unlimited Tanpa FUP, gratis instalasi & sewa ONT, sudah termasuk PPN 11%',
    price: 297000,
    url: `${SITE_URL}/paket/apartment-mall`,
    isStartingPrice: true,
  },
];

export const HOME_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Apakah internet OxygenWiFi.id benar-benar Unlimited Tanpa FUP?',
    answer:
      'Ya. Seluruh paket Oxylite Area Jawa & Non-Jawa (10–75 Mbps), paket Perumahan Stream (75–400 Mbps), Promo Spesial 12:12, maupun Apartemen / Close Area Prabayar menggunakan jaringan 100% Fiber Optic (FTTH) Unlimited Tanpa FUP.',
  },
  {
    question: 'Berapa tarif Paket Oxylite & Promo Desember 2026 terbaru?',
    answer:
      'Paket Oxylite sudah termasuk pajak & gratis pemasangan: Area Jawa mulai Rp 116.550/bln (10 Mbps) hingga 50 Mbps Rp 138.750/bln & 75 Mbps (Upgrade) Rp 152.070/bln; Area Non-Jawa mulai Rp 127.650/bln hingga 75 Mbps (Upgrade) Rp 179.820/bln. Untuk Stream 200, 300, dan 400 Mbps (Rp 242rb–Rp 356rb/bln), tersedia Promo Bulan Kedua hanya Rp 134.561 serta Promo Spesial 12:12 Bayar 12 Gratis 12 hingga 31 Desember 2026.',
  },
  {
    question: 'Bagaimana cara mendapatkan potongan tagihan Rp 100.000 dari Promo Oxygen Circle?',
    answer:
      'Ajak tetangga atau teman berlangganan melalui program Oxygen Circle (Member Get Member) via WhatsApp resmi 0817 9088 885. Anda mendapat potongan tagihan Rp 100.000 untuk setiap tetangga yang berhasil terpasang.',
  },
  {
    question: 'Apakah ada jaminan uang kembali jika pemasangan gagal?',
    answer:
      'Ada. OxygenWiFi.id memberikan Jaminan Pengembalian Dana 100% tanpa potongan: jika pemasangan tidak dapat dilakukan, dana dikembalikan penuh maksimal 14 hari kerja sesuai ketentuan.',
  },
];

export const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': ORG_ID,
      name: 'OxygenWiFi.id — Oxygen.id Powered by MoraRepublic',
      alternateName: ['OxygenWiFi.id', 'Oxygen.id', 'MoraRepublic'],
      legalName: SITE_CONFIG.legalCorporateName,
      description:
        'Penyedia layanan internet (ISP) 100% Fiber Optic Unlimited Tanpa FUP: Paket Oxylite Area Jawa & Non-Jawa mulai Rp 116.550/bln all-in pajak, WiFi Rumah Stream 75–400 Mbps (Bulan ke-2 Rp 134.561), Promo Spesial 12:12, dan Apartemen Prabayar.',
      url: SITE_URL_SLASH,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-oxygen.png`,
        width: 900,
        height: 223,
      },
      image: `${SITE_URL}/images/dashboard/hero-festive-nataru.webp`,
      telephone: '+628179088885',
      priceRange: 'Rp 116.550 – Rp 540.000 / bulan',
      currenciesAccepted: 'IDR',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Cervino Village, Jl. KH Abdullah Syafei No.27, Tebet',
        addressLocality: 'Jakarta Selatan',
        addressRegion: 'DKI Jakarta',
        postalCode: '12820',
        addressCountry: 'ID',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Pulau Jawa' },
        { '@type': 'Country', name: 'Indonesia' },
      ],
      sameAs: [SITE_CONFIG.whatsappUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+628179088885',
        url: SITE_CONFIG.whatsappUrl,
        contactType: 'customer service',
        areaServed: 'ID',
        availableLanguage: ['Indonesian', 'English'],
      },
      hasOfferCatalog: { '@id': CATALOG_ID },
    },
    {
      '@type': 'OfferCatalog',
      '@id': CATALOG_ID,
      name: 'Paket Internet OxygenWiFi.id — Unlimited Tanpa FUP',
      url: `${SITE_URL}/paket`,
      numberOfItems: OFFER_CATALOG_PACKAGES.length,
      itemListElement: OFFER_CATALOG_PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        description: pkg.description,
        url: pkg.url,
        price: pkg.price,
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
        areaServed: pkg.areaServedName
          ? { '@type': 'AdministrativeArea', name: pkg.areaServedName }
          : { '@type': 'Country', name: 'Indonesia' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: pkg.price,
          ...(pkg.isStartingPrice ? { minPrice: pkg.price } : {}),
          priceCurrency: 'IDR',
          unitCode: 'MON',
          unitText: 'bulan',
          ...(pkg.taxIncluded ? { valueAddedTaxIncluded: true } : {}),
        },
        itemOffered: {
          '@type': 'Service',
          name: pkg.name,
          serviceType: 'Internet Fiber Optic Unlimited Tanpa FUP',
          provider: { '@id': ORG_ID },
        },
        seller: { '@id': ORG_ID },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL_SLASH,
      name: SITE_CONFIG.brandName,
      inLanguage: 'id-ID',
      publisher: { '@id': ORG_ID },
    },
  ],
};

export const HOME_FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: HOME_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

/** Normalisasi tanggal YYYY-MM-DD ke ISO 8601 dengan zona waktu WIB (+07:00). */
export function toIsoDateWib(dateStr: string): string {
  const clean = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
    return `${clean}T00:00:00+07:00`;
  }
  return clean.replace(' ', 'T');
}

/** Serialisasi aman untuk <script type="application/ld+json"> (mencegah injeksi `</script>`). */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
