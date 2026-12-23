import type { HeroSlide, PromoCampaign } from '@/types/cms';

export type OxyliteRegion = 'jawa' | 'non_jawa';

export interface OxyliteNataruPackage {
  id: string;
  region: OxyliteRegion;
  name: string;
  speedMbps: number;
  isUpgrade?: boolean;
  priceAllInIdr: number;
  badge?: 'Paling Laris' | 'Hemat Upgrade' | 'Favorit Non-Jawa' | 'Super Cepat';
  isBestSeller?: boolean;
  recommendedDevices: string;
  idealFor: string;
  whatsappText: string;
}

export interface StreamMonthlyTier {
  id: string;
  name: string;
  speedMbps: number;
  monthlyPriceIdr: number;
  promoLabel?: string;
  secondMonthPromoIdr?: number;
  secondMonthNote?: string;
  recommendedDevices: string;
  idealFor: string;
  whatsappText: string;
}

export interface PromoNataruFaqItem {
  question: string;
  answer: string;
}

export const PROMO_NATARU_META = {
  campaignTitle: 'Promo Internet Rumah Natal & Tahun Baru 2026',
  shortTitle: 'Promo Nataru & Desember 2026',
  tagline:
    'Internet Cepat, Keluarga Makin Dekat — Unlimited Tanpa FUP, Gratis Pemasangan & Sudah Termasuk Pajak.',
  startingPriceIdr: 116550,
  startingPriceLabel: 'Rp 116.550',
  startingNonJawaLabel: 'Rp 127.650',
  validUntilLabel: 'Berlaku hingga 31 Desember 2026',
  regionNotice: 'AREA JAWA & NON-JAWA',
  regionSubtext:
    'Paket Oxylite tersedia dengan tarif khusus untuk wilayah tercover di Area Jawa & Area Non-Jawa',
  routePath: '/promo-nataru-2026',
  flyerWebp: '/images/dashboard/festive-promo-art.webp',
  flyerJpg: '/images/banners/banner-stream-400.jpg',
  flyerWidth: 840,
  flyerHeight: 700,
  flyerAlt:
    'Ilustrasi keluarga merayakan Natal dan Tahun Baru dengan koneksi WiFi fiber optik Unlimited Tanpa FUP OxygenWiFi.id',
  footnote:
    '*Syarat & ketentuan berlaku hingga 31 Desember 2026 | Jaminan Pengembalian Dana 100% Tanpa Potongan (maks. 14 hari kerja apabila pemasangan tidak dapat dilakukan) | PT Ekamas Mora Republik Tbk.',
} as const;

export const PROMO_NATARU_BENEFITS = [
  {
    id: 'unlimited-tanpa-fup',
    title: 'Unlimited & Tanpa FUP',
    desc: 'Bebas penurunan kecepatan akhir bulan, dipakai sepuasnya.',
  },
  {
    id: 'gratis-pasang',
    title: 'Gratis Biaya Pemasangan',
    desc: 'Bebas biaya instalasi awal di lokasi tercover sesuai ketentuan.',
  },
  {
    id: 'include-ppn',
    title: 'Sudah Termasuk Pajak (Oxylite)',
    desc: 'Nominal yang tertera pada paket Oxylite sudah bersih all-in pajak.',
  },
  {
    id: 'garansi-refund',
    title: 'Garansi Pengembalian Dana 100%',
    desc: 'Jika pemasangan tidak dapat dilakukan, refund utuh maks. 14 hari kerja.',
  },
] as const;

export const OXYLITE_JAWA_PACKAGES: OxyliteNataruPackage[] = [
  {
    id: 'oxylite-jawa-10',
    region: 'jawa',
    name: 'Oxylite 10 Mbps',
    speedMbps: 10,
    priceAllInIdr: 116550,
    recommendedDevices: '2–3 perangkat',
    idealFor: 'Browsing harian, chat keluarga, sekolah online & streaming HD ringan',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Internet Rumah Oxylite 10 Mbps Area Jawa (Rp 116.550/bln sudah termasuk pajak, gratis pasang, tanpa FUP). Mohon cek alamat saya.',
  },
  {
    id: 'oxylite-jawa-20',
    region: 'jawa',
    name: 'Oxylite 20 Mbps (Upgrade)',
    speedMbps: 20,
    isUpgrade: true,
    priceAllInIdr: 122100,
    recommendedDevices: '3–4 perangkat',
    idealFor: 'Upgrade ekstra kecepatan untuk kelas daring, YouTube HD & media sosial',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 20 Mbps (Upgrade) Area Jawa (Rp 122.100/bln all-in pajak, tanpa FUP). Mohon cek ketersediaan ODP rumah saya.',
  },
  {
    id: 'oxylite-jawa-25',
    region: 'jawa',
    name: 'Oxylite 25 Mbps',
    speedMbps: 25,
    priceAllInIdr: 127650,
    recommendedDevices: '4–5 perangkat',
    idealFor: 'WFH dasar, meeting online stabil & hiburan Smart TV Full HD',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 25 Mbps Area Jawa (Rp 127.650/bln sudah termasuk pajak, tanpa FUP). Mohon bantu cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-jawa-30',
    region: 'jawa',
    name: 'Oxylite 30 Mbps (Upgrade)',
    speedMbps: 30,
    isUpgrade: true,
    priceAllInIdr: 133200,
    recommendedDevices: '4–6 perangkat',
    idealFor: 'WFH lancar, streaming Full HD & kamera CCTV cloud rumah',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 30 Mbps (Upgrade) Area Jawa (Rp 133.200/bln all-in pajak, tanpa FUP). Mohon cek ODP lokasi saya.',
  },
  {
    id: 'oxylite-jawa-50',
    region: 'jawa',
    name: 'Oxylite 50 Mbps',
    speedMbps: 50,
    priceAllInIdr: 138750,
    badge: 'Paling Laris',
    isBestSeller: true,
    recommendedDevices: '6–9 perangkat',
    idealFor: 'Paling seimbang untuk keluarga aktif, WFH, Smart TV 4K & gaming',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 50 Mbps Area Jawa (Rp 138.750/bln all-in pajak, Paling Laris, tanpa FUP). Mohon cek alamat saya.',
  },
  {
    id: 'oxylite-jawa-60',
    region: 'jawa',
    name: 'Oxylite 60 Mbps',
    speedMbps: 60,
    priceAllInIdr: 166500,
    recommendedDevices: '7–10 perangkat',
    idealFor: 'Streaming 4K lancar, WFH paralel & unduhan file besar tanpa hambatan',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 60 Mbps Area Jawa (Rp 166.500/bln sudah termasuk pajak, tanpa FUP). Mohon cek jaringan rumah saya.',
  },
  {
    id: 'oxylite-jawa-75',
    region: 'jawa',
    name: 'Oxylite 75 Mbps (Upgrade)',
    speedMbps: 75,
    isUpgrade: true,
    priceAllInIdr: 152070,
    badge: 'Hemat Upgrade',
    recommendedDevices: '8–12 perangkat',
    idealFor: 'Promo Upgrade 75 Mbps ekstra hemat di Area Jawa untuk hiburan & kerja berat',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Oxylite 75 Mbps (Upgrade) Area Jawa (Rp 152.070/bln all-in pajak, tanpa FUP). Mohon cek alamat saya.',
  },
];

export const OXYLITE_NON_JAWA_PACKAGES: OxyliteNataruPackage[] = [
  {
    id: 'oxylite-nonjawa-10',
    region: 'non_jawa',
    name: 'Oxylite 10 Mbps',
    speedMbps: 10,
    priceAllInIdr: 127650,
    recommendedDevices: '2–3 perangkat',
    idealFor: 'Koneksi harian hemat all-in pajak untuk browsing & belajar daring',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 10 Mbps Area Non-Jawa (Rp 127.650/bln sudah termasuk pajak, tanpa FUP). Mohon cek ODP alamat saya.',
  },
  {
    id: 'oxylite-nonjawa-20',
    region: 'non_jawa',
    name: 'Oxylite 20 Mbps (Upgrade)',
    speedMbps: 20,
    isUpgrade: true,
    priceAllInIdr: 133200,
    recommendedDevices: '3–4 perangkat',
    idealFor: 'Upgrade kecepatan ekstra untuk video HD & aktivitas rumah tangga',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 20 Mbps (Upgrade) Area Non-Jawa (Rp 133.200/bln sudah termasuk pajak, tanpa FUP). Mohon cek jaringan saya.',
  },
  {
    id: 'oxylite-nonjawa-25',
    region: 'non_jawa',
    name: 'Oxylite 25 Mbps',
    speedMbps: 25,
    priceAllInIdr: 138750,
    recommendedDevices: '4–5 perangkat',
    idealFor: 'Kerja remote, Zoom meeting & Smart TV rumah tangga',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 25 Mbps Area Non-Jawa (Rp 138.750/bln all-in pajak, tanpa FUP). Mohon cek ketersediaan jaringan.',
  },
  {
    id: 'oxylite-nonjawa-30',
    region: 'non_jawa',
    name: 'Oxylite 30 Mbps (Upgrade)',
    speedMbps: 30,
    isUpgrade: true,
    priceAllInIdr: 144300,
    recommendedDevices: '4–6 perangkat',
    idealFor: 'Kenyamanan WFH + CCTV cloud tanpa batas kuota FUP',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 30 Mbps (Upgrade) Area Non-Jawa (Rp 144.300/bln all-in pajak, tanpa FUP). Mohon cek alamat saya.',
  },
  {
    id: 'oxylite-nonjawa-50',
    region: 'non_jawa',
    name: 'Oxylite 50 Mbps',
    speedMbps: 50,
    priceAllInIdr: 149850,
    badge: 'Favorit Non-Jawa',
    isBestSeller: true,
    recommendedDevices: '6–9 perangkat',
    idealFor: 'Pilihan favorit keluarga di luar Jawa untuk 4K streaming & kerja bersama',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 50 Mbps Area Non-Jawa (Rp 149.850/bln all-in pajak, tanpa FUP). Mohon cek alamat saya.',
  },
  {
    id: 'oxylite-nonjawa-60',
    region: 'non_jawa',
    name: 'Oxylite 60 Mbps',
    speedMbps: 60,
    priceAllInIdr: 166500,
    recommendedDevices: '7–10 perangkat',
    idealFor: 'Kecepatan ekstra stabil untuk rumah ramai gadget',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 60 Mbps Area Non-Jawa (Rp 166.500/bln sudah termasuk pajak, tanpa FUP). Mohon cek jaringan saya.',
  },
  {
    id: 'oxylite-nonjawa-75',
    region: 'non_jawa',
    name: 'Oxylite 75 Mbps (Upgrade)',
    speedMbps: 75,
    isUpgrade: true,
    priceAllInIdr: 179820,
    badge: 'Super Cepat',
    recommendedDevices: '8–12 perangkat',
    idealFor: 'Kapasitas puncak Oxylite Area Non-Jawa untuk Smart TV 4K, gaming & CCTV',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Oxylite 75 Mbps (Upgrade) Area Non-Jawa (Rp 179.820/bln all-in pajak, tanpa FUP). Mohon cek ODP saya.',
  },
];

// Alias kompatibilitas default (Area Jawa)
export const PROMO_NATARU_PACKAGES: OxyliteNataruPackage[] = OXYLITE_JAWA_PACKAGES;

export const STREAM_PROMO_DESEMBER = {
  promoBadge: 'PROMO DESEMBER • BULAN KE-2 HANYA RP 134.561',
  secondMonthPriceIdr: 134561,
  secondMonthLabel: 'Rp 134.561',
  eligibleSpeeds: [200, 300, 400] as const,
  headline: 'Khusus Stream 200, 300 & 400 Mbps: Bulan Kedua Hanya Rp 134.561!',
  subheadline:
    'Nikmati kecepatan tinggi hingga 400 Mbps tanpa FUP dengan tarif spesial bulan kedua Rp 134.561 (bulan ke-3 kembali harga normal). Berlaku s.d. 31 Desember 2026.',
  tiers: [
    {
      id: 'stream-75',
      name: 'Stream 75',
      speedMbps: 75,
      monthlyPriceIdr: 185000,
      recommendedDevices: '5–8 perangkat',
      idealFor: 'WFH, meeting video & Smart TV HD/4K harian',
      whatsappText:
        'Halo Yovi Oxygen, saya ingin daftar paket Stream 75 Mbps (Rp 185.000/bln Unlimited Tanpa FUP). Mohon cek jaringan alamat saya.',
    },
    {
      id: 'stream-100',
      name: 'Stream 100 Promo',
      speedMbps: 100,
      monthlyPriceIdr: 199000,
      promoLabel: 'Promo',
      recommendedDevices: '8–12 perangkat',
      idealFor: 'Terpopuler untuk keluarga aktif, WFH & streaming 4K',
      whatsappText:
        'Halo Yovi Oxygen, saya ingin daftar paket Stream 100 Promo (Rp 199.000/bln Unlimited Tanpa FUP). Mohon cek ODP alamat saya.',
    },
    {
      id: 'stream-200',
      name: 'Stream 200',
      speedMbps: 200,
      monthlyPriceIdr: 242000,
      promoLabel: 'Bln Ke-2 Rp 134.561',
      secondMonthPromoIdr: 134561,
      secondMonthNote: 'Bulan ke-2 hanya Rp 134.561 • Bln ke-3 normal Rp 242.000',
      recommendedDevices: '12–18 perangkat',
      idealFor: 'Gaming kompetitif, smart home & streaming bersamaan',
      whatsappText:
        'Halo Yovi Oxygen, saya tertarik Promo Desember Stream 200 Mbps (Rp 242.000/bln, Bulan ke-2 Rp 134.561). Mohon cek ODP rumah saya.',
    },
    {
      id: 'stream-300',
      name: 'Stream 300',
      speedMbps: 300,
      monthlyPriceIdr: 306000,
      promoLabel: 'Bln Ke-2 Rp 134.561',
      secondMonthPromoIdr: 134561,
      secondMonthNote: 'Bulan ke-2 hanya Rp 134.561 • Bln ke-3 normal Rp 306.000',
      recommendedDevices: '16–22 perangkat',
      idealFor: 'Kreator konten, backup cloud & banyak perangkat aktif',
      whatsappText:
        'Halo Yovi Oxygen, saya tertarik Promo Desember Stream 300 Mbps (Rp 306.000/bln, Bulan ke-2 Rp 134.561). Mohon cek alamat saya.',
    },
    {
      id: 'stream-400',
      name: 'Stream 400',
      speedMbps: 400,
      monthlyPriceIdr: 356000,
      promoLabel: 'Bln Ke-2 Rp 134.561',
      secondMonthPromoIdr: 134561,
      secondMonthNote: 'Bulan ke-2 hanya Rp 134.561 • Bln ke-3 normal Rp 356.000',
      recommendedDevices: '20+ perangkat',
      idealFor: 'Kecepatan maksimal hingga 400 Mbps untuk rumah besar & kantor',
      whatsappText:
        'Halo Yovi Oxygen, saya tertarik Promo Desember Stream 400 Mbps (Rp 356.000/bln, Bulan ke-2 Rp 134.561). Mohon cek jaringan alamat saya.',
    },
  ] satisfies StreamMonthlyTier[],
} as const;

export const PROMO_1212_DESEMBER_HIGHLIGHT = {
  periodLabel: '7 – 31 Desember 2026',
  title: 'Promo Spesial 12:12 (7–31 Desember 2026)',
  schemes: [
    {
      id: '12-get-12',
      badge: 'HEMAT 50% • 2 TAHUN AKTIF',
      heading: 'Bayar 12 Bulan GRATIS 12 Bulan',
      subheading: 'Total 24 bulan koneksi fiber bebas FUP tanpa memikirkan kenaikan tarif.',
      plans: [
        {
          name: 'Stream 300 Mbps',
          totalIdr: 3672000,
          effectiveMonthlyIdr: 153000,
          whatsappText:
            'Halo Yovi Oxygen, saya ingin ambil Promo Spesial 12:12 Bayar 12 Gratis 12 Stream 300 Mbps (Rp 3.672.000). Mohon cek alamat saya.',
        },
        {
          name: 'Stream 400 Mbps',
          totalIdr: 4272000,
          effectiveMonthlyIdr: 178000,
          whatsappText:
            'Halo Yovi Oxygen, saya ingin ambil Promo Spesial 12:12 Bayar 12 Gratis 12 Stream 400 Mbps (Rp 4.272.000). Mohon cek alamat saya.',
        },
      ],
    },
    {
      id: '3-get-1',
      badge: 'HEMAT 25% • 4 BULAN AKTIF',
      heading: 'Bayar 3 Bulan GRATIS 1 Bulan',
      subheading: 'Ideal untuk uji kecepatan 300–400 Mbps selama 4 bulan penuh lebih hemat.',
      plans: [
        {
          name: 'Stream 300 Mbps',
          totalIdr: 918000,
          effectiveMonthlyIdr: 229500,
          whatsappText:
            'Halo Yovi Oxygen, saya ingin daftar Promo Spesial 12:12 Bayar 3 Gratis 1 Stream 300 Mbps (Rp 918.000). Mohon cek ODP saya.',
        },
        {
          name: 'Stream 400 Mbps',
          totalIdr: 1068000,
          effectiveMonthlyIdr: 267000,
          whatsappText:
            'Halo Yovi Oxygen, saya ingin daftar Promo Spesial 12:12 Bayar 3 Gratis 1 Stream 400 Mbps (Rp 1.068.000). Mohon cek ODP saya.',
        },
      ],
    },
  ],
} as const;

export const PROMO_NATARU_FAQS: PromoNataruFaqItem[] = [
  {
    question:
      'Apa perbedaan harga paket Oxylite Area Jawa dan Area Non-Jawa pada promo Desember 2026?',
    answer:
      'Seluruh tarif Oxylite sudah termasuk pajak, gratis pemasangan, dan tanpa FUP. Untuk Area Jawa: 10 Mbps Rp 116.550, 20 Mbps (Upgrade) Rp 122.100, 25 Mbps Rp 127.650, 30 Mbps (Upgrade) Rp 133.200, 50 Mbps Rp 138.750, 60 Mbps Rp 166.500, dan 75 Mbps (Upgrade) Rp 152.070. Untuk Area Non-Jawa: 10 Mbps Rp 127.650, 20 Mbps (Upgrade) Rp 133.200, 25 Mbps Rp 138.750, 30 Mbps (Upgrade) Rp 144.300, 50 Mbps Rp 149.850, 60 Mbps Rp 166.500, dan 75 Mbps (Upgrade) Rp 179.820.',
  },
  {
    question: 'Bagaimana ketentuan Promo Desember Bulan Kedua Hanya Rp 134.561 untuk paket Stream?',
    answer:
      'Promo Desember ini berlaku khusus untuk pelanggan paket Stream 200 (Rp 242.000/bln), Stream 300 (Rp 306.000/bln), dan Stream 400 (Rp 356.000/bln) hingga 31 Desember 2026. Pada tagihan bulan kedua, Anda cukup membayar Rp 134.561, lalu mulai bulan ketiga tarif kembali normal.',
  },
  {
    question: 'Apakah Promo Spesial 12:12 Bayar 12 Gratis 12 masih berlaku sampai 31 Desember 2026?',
    answer:
      'Ya. Promo Spesial 12:12 berlangsung periode 7–31 Desember 2026. Tersedia skema Bayar 12 Bulan Gratis 12 Bulan untuk Stream 300 Mbps (Rp 3.672.000) dan Stream 400 Mbps (Rp 4.272.000), serta Bayar 3 Bulan Gratis 1 Bulan untuk Stream 300 Mbps (Rp 918.000) dan Stream 400 Mbps (Rp 1.068.000).',
  },
  {
    question: 'Bagaimana jika lokasi rumah saya ternyata belum ter-cover saat dicek teknisi?',
    answer:
      'OxygenWiFi.id memberikan Jaminan Pengembalian Dana 100% Tanpa Potongan: apabila pemasangan tidak dapat dilakukan setelah survei/verifikasi lapangan, dana dikembalikan penuh maksimal 14 hari kerja sesuai ketentuan.',
  },
  {
    question: 'Bagaimana cara mendaftar promo internet rumah resmi tanpa takut salah nomor?',
    answer:
      'Hubungi kontak sales resmi Yovi Oxygen via Live Chat di website ini atau WhatsApp 0817 9088 885. Tim akan mengecek jaringan area secara real-time, menerbitkan ID Pelanggan resmi, dan seluruh pembayaran dikirim lewat kanal pembayaran resmi Oxygen.id (Virtual Account/QRIS/E-Wallet/Gerai Ritel).',
  },
];

export const PROMO_NATARU_HERO_SLIDE: HeroSlide = {
  id: 'slide-promo-nataru-2026-oxylite',
  campaign_code: 'promo-nataru-2026-oxylite',
  title: 'Promo Internet Rumah Natal & Tahun Baru: Oxylite Mulai Rp 116.550 All-In Pajak!',
  subtitle:
    'Unlimited Tanpa FUP & Gratis Pemasangan! Oxylite Area Jawa mulai Rp 116.550 (Non-Jawa Rp 127.650), Stream 200/300/400 Bulan Ke-2 Rp 134.561, plus Spesial 12:12 Bayar 12 Gratis 12 s.d. 31 Des 2026.',
  badge: 'PROMO NATARU • S.D. 31 DES 2026',
  cta_label: 'Cek Promo Desember',
  cta_href: '/promo-nataru-2026',
  image_url: '/images/dashboard/hero-festive-nataru.webp',
  accent_from: '#065F46',
  accent_to: '#C23B00',
  start_date: '2026-12-07T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  order: 0,
  active: true,
};

export const PROMO_DESEMBER_HERO_SLIDE: HeroSlide = {
  id: 'slide-promo-desember-1212',
  campaign_code: 'promo-desember-1212-2026',
  title: 'Khusus Stream 200/300/400: Bulan Kedua Hanya Rp 134.561 & Spesial 12:12!',
  subtitle:
    'Promo 7–31 Desember 2026: Bayar 12 Gratis 12 Bulan (300 Mbps Rp 3.672.000 / 400 Mbps Rp 4.272.000) atau Bayar 3 Gratis 1 Bulan, plus garansi pengembalian dana 100%.',
  badge: 'SPESIAL DESEMBER & 12:12',
  cta_label: 'Lihat Detail Promo 12:12',
  cta_href: '/promo-nataru-2026#promo-1212-desember',
  image_url: '/images/dashboard/hero-december-deals.webp',
  accent_from: '#7C2D12',
  accent_to: '#D97706',
  start_date: '2026-12-07T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  order: 1,
  active: true,
};

export const PROMO_NATARU_CAMPAIGN: PromoCampaign = {
  id: 'promo-nataru-2026-oxylite',
  title:
    'Promo Internet Rumah Desember & Nataru 2026 — Oxylite All-In Pajak, Stream Bln Ke-2 Rp 134.561 & 12:12',
  slug: 'promo-nataru-2026-oxylite',
  category: 'internet',
  excerpt:
    'Promo lengkap s.d. 31 Desember 2026! Oxylite Area Jawa Rp 116.550–Rp 166.500 (75 Mbps Upgrade Rp 152.070) & Non-Jawa Rp 127.650–Rp 179.820 all-in pajak, Stream 200/300/400 bulan kedua hanya Rp 134.561, serta Spesial 12:12 Bayar 12 Gratis 12.',
  highlight_badge: 'PROMO DESEMBER • S.D. 31 DES 2026',
  banner_desktop_url: '/images/dashboard/hero-festive-nataru.webp',
  banner_mobile_url: '/images/dashboard/hero-festive-nataru-sm.webp',
  start_date: '2026-12-07T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  claim_steps: [
    'Pilih kategori paket Anda (Oxylite Area Jawa/Non-Jawa, Stream Bulanan, atau Spesial 12:12).',
    'Kirim alamat lengkap & pin lokasi rumah ke Live Chat atau WhatsApp resmi Yovi 0817 9088 885.',
    'Tim memverifikasi coverage area ODP fiber optik dan menerbitkan ID Pelanggan resmi.',
    'Lakukan pembayaran via kanal resmi & nikmati gratis pemasangan dengan Garansi Refund 100%.',
  ],
  terms_and_conditions_html:
    '<ul><li>Promo berlaku hingga <strong>31 Desember 2026</strong>.</li><li>Paket Oxylite berlaku untuk Area Jawa &amp; Area Non-Jawa dengan harga sudah termasuk pajak, gratis pemasangan, Unlimited &amp; Tanpa FUP.</li><li>Promo Bulan Kedua Hanya Rp 134.561 berlaku untuk Stream 200, 300, dan 400 (bulan ke-3 kembali harga normal).</li><li>Promo Spesial 12:12 (7–31 Desember 2026): Bayar 12 Gratis 12 (300 Mbps Rp 3.672.000; 400 Mbps Rp 4.272.000) &amp; Bayar 3 Gratis 1 (300 Mbps Rp 918.000; 400 Mbps Rp 1.068.000).</li><li>Jaminan Pengembalian Dana 100% tanpa potongan maks. 14 hari kerja bila pemasangan tidak dapat dilakukan.</li></ul>',
  cta_target_url: '/promo-nataru-2026',
  is_homepage_highlight: false,
};
