import type { HeroSlide, PackageItem, PromoCampaign } from '@/types/cms';

export interface Promo1212Tier {
  id: string;
  speedMbps: 300 | 400;
  planName: string;
  priceBeforePpn: number;
  priceAfterPpn: number;
  equivalentMonthlyBeforePpn: number;
  equivalentMonthlyAfterPpn: number;
  badge?: string;
}

export interface Promo1212Group {
  id: 'ap-3-get-1' | 'ap-12-get-12';
  code: string;
  title: string;
  subtitle: string;
  highlightBadge: string;
  totalActiveMonths: number;
  paidMonths: number;
  freeMonths: number;
  imageSrc: string;
  imageAlt: string;
  accentGradient: string;
  tiers: Promo1212Tier[];
  terms: string[];
}

export interface Promo1212VidioAddon {
  id: string;
  title: string;
  badge: string;
  normalMonthlyBeforePpn: number;
  normalMonthlyAfterPpn: number;
  promo3MonthsBeforePpn: number;
  promo3MonthsAfterPpn: number;
  imageSrc: string;
  imageAlt: string;
  terms: string[];
}

export interface Promo1212FaqItem {
  question: string;
  answer: string;
}

export const PROMO_1212_META = {
  campaignTitle: 'Promo 12.12 Oxygen.id — Road to 12.12',
  periodLabel: '8 – 31 Desember 2026',
  deadlineLabel: 'Maksimal pemesanan 31 Desember 2026',
  bannerImage: '/images/products/promo-1212-banner.webp',
  bannerAlt: 'Banner Promo 12.12 Oxygen.id — Advance Payment 3 Get 1, 12 Get 12, dan Vidio Platinum',
} as const;

export const PROMO_1212_GROUPS: Promo1212Group[] = [
  {
    id: 'ap-3-get-1',
    code: 'AP 3 Get 1',
    title: 'Promo Advance Payment 3 Get 1',
    subtitle: 'Bayar di depan 3 bulan, gratis 1 bulan (total 4 bulan aktif) — Internet Only tanpa FUP',
    highlightBadge: 'BAYAR 3 GRATIS 1 • 4 BULAN',
    totalActiveMonths: 4,
    paidMonths: 3,
    freeMonths: 1,
    imageSrc: '/images/products/product-stream-ultra.webp',
    imageAlt: 'Router Fiber Optik Ultra Cepat Stream 300 & 400 Mbps Promo AP 3 Get 1',
    accentGradient: 'from-[#3B26A8] via-[#5B38D8] to-[#7C3AED]',
    tiers: [
      {
        id: 'promo-1212-ap3g1-stream-300',
        speedMbps: 300,
        planName: 'Stream 300 Mbps* (AP 3 Get 1)',
        priceBeforePpn: 827027,
        priceAfterPpn: 918000,
        equivalentMonthlyBeforePpn: 206757,
        equivalentMonthlyAfterPpn: 229500,
        badge: 'Hemat 25%',
      },
      {
        id: 'promo-1212-ap3g1-stream-400',
        speedMbps: 400,
        planName: 'Stream 400 Mbps* (AP 3 Get 1)',
        priceBeforePpn: 962162,
        priceAfterPpn: 1068000,
        equivalentMonthlyBeforePpn: 240541,
        equivalentMonthlyAfterPpn: 267000,
        badge: 'Top Speed',
      },
    ],
    terms: [
      'Berlaku untuk skema pembayaran di depan (Advance Payment) 3 bulan + gratis 1 bulan (total 4 bulan aktif).',
      'Berlaku untuk pelanggan baru serta pelanggan reconnect (mengikuti S&K yang berlaku).',
      'Periode promo 8–31 Desember 2026 (maksimal input pemesanan 31 Desember 2026).',
    ],
  },
  {
    id: 'ap-12-get-12',
    code: 'AP 12 Get 12',
    title: 'Promo Advance Payment 12 Get 12',
    subtitle: 'Bayar di depan 12 bulan, gratis 12 bulan (total 24 bulan / 2 tahun aktif) — Super Hemat 50%!',
    highlightBadge: 'BAYAR 12 GRATIS 12 • 2 TAHUN',
    totalActiveMonths: 24,
    paidMonths: 12,
    freeMonths: 12,
    imageSrc: '/images/products/promo-1212-banner.webp',
    imageAlt: 'Promo 12.12 Oxygen.id AP 12 Get 12 Stream 300 dan 400 Mbps Hemat 50 Persen',
    accentGradient: 'from-[#1E1065] via-[#4C1D95] to-[#C23B00]',
    tiers: [
      {
        id: 'promo-1212-ap12g12-stream-300',
        speedMbps: 300,
        planName: 'Stream 300 Mbps* (AP 12 Get 12)',
        priceBeforePpn: 3308108,
        priceAfterPpn: 3672000,
        equivalentMonthlyBeforePpn: 137838,
        equivalentMonthlyAfterPpn: 153000,
        badge: 'Paling Hemat • Setara 137rb/bln',
      },
      {
        id: 'promo-1212-ap12g12-stream-400',
        speedMbps: 400,
        planName: 'Stream 400 Mbps* (AP 12 Get 12)',
        priceBeforePpn: 3848649,
        priceAfterPpn: 4272000,
        equivalentMonthlyBeforePpn: 160360,
        equivalentMonthlyAfterPpn: 178000,
        badge: 'Best Value 400 Mbps',
      },
    ],
    terms: [
      'Berlaku untuk skema pembayaran di depan (Advance Payment) 12 bulan + gratis 12 bulan (total 24 bulan aktif).',
      'Berlaku untuk pelanggan baru serta pelanggan reconnect (mengikuti S&K yang berlaku).',
      'Periode promo 8–31 Desember 2026 (maksimal input pemesanan 31 Desember 2026).',
    ],
  },
];

export const PROMO_1212_VIDIO_ADDON: Promo1212VidioAddon = {
  id: 'promo-1212-vidio-platinum-3bln',
  title: 'Promo AP Add-On Vidio Platinum (3 Bulan)',
  badge: 'ADD-ON HIBURAN • HEMAT 71%',
  normalMonthlyBeforePpn: 45000,
  normalMonthlyAfterPpn: 49950,
  promo3MonthsBeforePpn: 39000,
  promo3MonthsAfterPpn: 43290,
  imageSrc: '/images/products/product-vidio-entertainment.webp',
  imageAlt: 'Promo Add-On Vidio Platinum 3 Bulan Oxygen.id Rp 39.000 untuk nonton olahraga dan film 4K',
  terms: [
    'Berlaku untuk skema pembayaran di depan 3 bulan sekaligus (Rp 39.000 belum PPN / Rp 43.290 after PPN).',
    'Periode promo 8–31 Desember 2026 dan berlaku untuk semua paket yang dibuka di Oxygen.id.',
    'Harga promo berlaku untuk 1× pembelian add-on; mulai bulan ke-4 harga kembali normal Rp 45.000/bulan (belum PPN).',
  ],
};

export const PROMO_1212_PUBLIC_FAQS: Promo1212FaqItem[] = [
  {
    question: 'Kapan Promo 12.12 Oxygen.id berlaku dan apa saja paket yang tersedia?',
    answer:
      'Promo 12.12 berlaku selama periode 8–31 Desember 2026 (maksimal pemesanan 31 Desember 2026) dengan tiga pilihan utama: Advance Payment (AP) 3 Get 1 untuk Stream 300 & 400 Mbps, Advance Payment (AP) 12 Get 12 untuk Stream 300 & 400 Mbps, serta Add-On Vidio Platinum 3 Bulan seharga Rp 39.000 (Rp 43.290 setelah PPN).',
  },
  {
    question: 'Berapa rincian harga Promo AP 3 Get 1 dan AP 12 Get 12 setelah PPN 11%?',
    answer:
      'Untuk AP 3 Get 1 (total 4 bulan aktif): Stream 300 Mbps Rp 827.027 (Rp 918.000 setelah PPN, setara Rp 206.757/bln sebelum PPN) dan Stream 400 Mbps Rp 962.162 (Rp 1.068.000 setelah PPN, setara Rp 240.541/bln sebelum PPN). Untuk AP 12 Get 12 (total 24 bulan aktif): Stream 300 Mbps Rp 3.308.108 (Rp 3.672.000 setelah PPN, setara Rp 137.838/bln sebelum PPN) dan Stream 400 Mbps Rp 3.848.649 (Rp 4.272.000 setelah PPN, setara Rp 160.360/bln sebelum PPN).',
  },
  {
    question: 'Siapa saja yang bisa mengikuti Promo 12.12 Advance Payment Oxygen.id?',
    answer:
      'Promo AP 3 Get 1 dan AP 12 Get 12 berlaku untuk pelanggan baru dan pelanggan reconnect (mengikuti syarat & ketentuan yang berlaku). Khusus Promo Add-On Vidio Platinum 3 Bulan berlaku untuk semua paket yang dibuka di Oxygen.id.',
  },
  {
    question: 'Bagaimana ketentuan tarif Add-On Vidio Platinum setelah 3 bulan berakhir?',
    answer:
      'Harga promo Rp 39.000 untuk 3 bulan (Rp 43.290 setelah PPN) berlaku untuk 1 kali pembelian add-on. Mulai bulan ke-4, tarif add-on Vidio Platinum kembali ke harga normal Rp 45.000/bulan (Rp 49.950 setelah PPN).',
  },
];

export const PROMO_1212_HERO_SLIDE: HeroSlide = {
  id: 'slide-promo-12-12-2026',
  campaign_code: 'promo-12-12-2026',
  title: 'Promo 12.12 Oxygen.id! Stream 300–400 Mbps AP 12 Get 12 Mulai Setara Rp 137rb/Bln',
  subtitle:
    'Periode 8–31 Des 2026: Pilih AP 3 Get 1 (After PPN Rp 918rb), AP 12 Get 12 (24 bulan aktif After PPN Rp 3,67jt), plus Add-On Vidio Platinum cuma Rp 39.000 per 3 Bulan!',
  badge: 'PROMO 12.12 • 8–31 DES',
  cta_label: 'Lihat Promo 12.12',
  cta_href: '/paket#promo-1212',
  image_url: '/images/products/promo-1212-banner.webp',
  accent_from: '#6D28D9',
  accent_to: '#FF5500',
  start_date: '2026-12-08T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  order: 0,
  active: true,
};

export const PROMO_1212_CAMPAIGN: PromoCampaign = {
  id: 'promo-12-12-2026',
  title: 'Promo 12.12 Oxygen.id — AP 3 Get 1, AP 12 Get 12 & Add-On Vidio Platinum Rp 39rb/3 Bln',
  slug: 'promo-12-12-oxygen',
  category: 'internet',
  excerpt:
    'Spesial 8–31 Desember 2026: Stream 300 Mbps setara Rp 137.838/bln & Stream 400 Mbps setara Rp 160.360/bln (skema AP 12 Get 12), AP 3 Get 1 mulai Rp 827.027, serta Add-On Vidio Platinum Rp 39.000 untuk 3 bulan!',
  highlight_badge: 'PROMO 12.12 • 8–31 DES 2026',
  banner_desktop_url: '/images/products/promo-1212-banner.webp',
  banner_mobile_url: '/images/products/promo-1212-banner.webp',
  start_date: '2026-12-08T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  claim_steps: [
    'Pilih paket Promo 12.12 favorit Anda: AP 3 Get 1 (Stream 300/400 Mbps), AP 12 Get 12 (24 bulan aktif Stream 300/400 Mbps), dan/atau Add-On Vidio Platinum 3 Bulan (Rp 39.000 belum PPN).',
    'Klik tombol Live Chat di halaman ini atau hubungi WhatsApp resmi Yovi Oxygen (0817 9088 885) untuk pengecekan slot port ODP di alamat pemasangan secara real-time.',
    'Lakukan registrasi sebelum batas akhir 31 Desember 2026, selesaikan pembayaran di depan (Advance Payment) lewat kanal resmi, dan jadwalkan pemasangan teknisi.',
  ],
  terms_and_conditions_html:
    '<ul><li><strong>Periode Promo 12.12:</strong> 8–31 Desember 2026 (maksimal input pemesanan 31 Desember 2026).</li><li><strong>AP 3 Get 1 (Total 4 Bulan):</strong> Stream 300 Mbps Rp 827.027 (After PPN Rp 918.000 • setara Rp 206.757/bln) &amp; Stream 400 Mbps Rp 962.162 (After PPN Rp 1.068.000 • setara Rp 240.541/bln).</li><li><strong>AP 12 Get 12 (Total 24 Bulan):</strong> Stream 300 Mbps Rp 3.308.108 (After PPN Rp 3.672.000 • setara Rp 137.838/bln) &amp; Stream 400 Mbps Rp 3.848.649 (After PPN Rp 4.272.000 • setara Rp 160.360/bln).</li><li><strong>Add-On Vidio Platinum 3 Bulan:</strong> Rp 39.000 per 3 bulan (After PPN Rp 43.290), berlaku untuk semua paket Oxygen.id (1× pembelian; bulan ke-4 kembali Rp 45.000/bln sebelum PPN).</li><li>Berlaku untuk pelanggan baru serta reconnect sesuai syarat &amp; ketentuan yang berlaku.</li></ul>',
  cta_target_url: '/paket#promo-1212',
  is_homepage_highlight: false,
};

export interface PackageProductVisual {
  src: string;
  alt: string;
  label: string;
}

/** Mengembalikan gambar konten produk WebP yang relevan untuk tiap kartu paket. */
export function getPackageProductVisual(pkg: Pick<PackageItem, 'category' | 'speed_mbps' | 'billing_cycle' | 'name'>): PackageProductVisual {
  if (pkg.category === 'apartment_mall') {
    return {
      src: '/images/products/product-apartemen-fiber.webp',
      alt: `Ilustrasi layanan fiber optik apartemen ${pkg.name}`,
      label: pkg.billing_cycle === 'yearly' ? 'Apartemen • Prabayar Yearly' : 'Apartemen • Prabayar All-In',
    };
  }
  if (pkg.speed_mbps >= 300) {
    return {
      src: '/images/products/product-stream-ultra.webp',
      alt: `Ilustrasi perangkat WiFi fiber ultra cepat ${pkg.name}`,
      label: 'Ultra Speed • Promo 12.12 Ready',
    };
  }
  return {
    src: '/images/products/product-stream-home.webp',
    alt: `Ilustrasi layanan WiFi rumah fiber optik ${pkg.name}`,
    label: '100% Fiber Optic • Tanpa FUP',
  };
}
