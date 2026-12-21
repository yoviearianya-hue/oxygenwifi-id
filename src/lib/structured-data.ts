import { SITE_CONFIG } from './site-config';
import { PROMO_NATARU_PACKAGES } from '@/data/promoNataru';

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
  ...PROMO_NATARU_PACKAGES.map((pkg, idx) => ({
    name: `${pkg.name}${pkg.badge ? ` (${pkg.badge})` : ''} — Promo Nataru 2026`,
    description: `WiFi Fiber ${pkg.name} ${pkg.speedMbps} Mbps Unlimited Tanpa FUP — Harga Flat All-In PPN, Gratis Pasang & Sewa ONT (Khusus Area Pulau Jawa)`,
    price: pkg.priceAllInIdr,
    url: `${SITE_URL}/promo-nataru-2026`,
    isStartingPrice: idx === 0,
    taxIncluded: true,
    areaServedName: 'Pulau Jawa',
  })),
  {
    name: 'Stream 75',
    description: 'WiFi Rumah 75 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
    price: 185000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 100',
    description: 'WiFi Rumah 100 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
    price: 199000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 200',
    description: 'WiFi Rumah 200 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
    price: 242000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 300',
    description: 'WiFi Rumah 300 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
    price: 306000,
    url: `${SITE_URL}/paket/stream`,
  },
  {
    name: 'Stream 400',
    description: 'WiFi Rumah 400 Mbps Unlimited Tanpa FUP — 100% Fiber Optic',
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
      'Ya. Seluruh paket Promo Nataru 2026 Oxylite (10–75 Mbps khusus Area Pulau Jawa), paket Perumahan Stream (75–400 Mbps), maupun Apartemen / Close Area Prabayar menggunakan jaringan 100% Fiber Optic (FTTH) Unlimited Tanpa FUP, tanpa pembatasan kuota harian maupun bulanan.',
  },
  {
    question: 'Apakah ada biaya instalasi dan biaya sewa modem ONT?',
    answer:
      'Untuk Promo Nataru 2026 Oxylite (10–75 Mbps mulai Rp 116.550–Rp 179.820/bln, khusus Area Pulau Jawa), biaya pemasangan dan sewa perangkat ONT GRATIS dengan harga flat sudah termasuk pajak/PPN. Untuk paket Apartemen & Close Area Prabayar, biaya instalasi (normal Rp 400.000) GRATIS dan modem WiFi ONT dipinjamkan tanpa biaya sewa, sudah termasuk PPN 11%. Untuk paket Perumahan Stream, modem WiFi ONT dipinjamkan selama masa berlangganan aktif.',
  },
  {
    question: 'Bagaimana cara mendapatkan potongan tagihan Rp 100.000 dari Promo Oxygen Circle?',
    answer:
      'Ajak tetangga atau teman berlangganan melalui program Oxygen Circle (Member Get Member) via WhatsApp resmi 0817 9088 885. Anda mendapat potongan tagihan Rp 100.000 untuk setiap tetangga yang berhasil terpasang.',
  },
  {
    question: 'Apakah ada jaminan uang kembali jika pemasangan gagal?',
    answer:
      'Ada. OxygenWiFi.id memberikan Jaminan Pengembalian Dana 100%: jika pemasangan tidak dapat dilakukan, dana dikembalikan 100% tanpa potongan maksimal 14 hari kerja.',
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
        'Penyedia layanan internet (ISP) 100% Fiber Optic Unlimited Tanpa FUP: Promo Nataru 2026 Oxylite (10–75 Mbps mulai Rp 116.550/bln all-in PPN, khusus Area Pulau Jawa), WiFi Rumah Stream (75–400 Mbps), dan Apartemen & Close Area Prabayar.',
      url: SITE_URL_SLASH,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-oxygen.png`,
        width: 900,
        height: 223,
      },
      image: `${SITE_URL}/images/banners/hero-main-bg.jpg`,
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
