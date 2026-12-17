import type { HeroSlide, PromoCampaign } from '@/types/cms';

export interface OxyliteNataruPackage {
  id: string;
  name: string;
  speedMbps: number;
  priceAllInIdr: number;
  badge?: 'Paling Laris' | 'Super Cepat';
  isBestSeller?: boolean;
  recommendedDevices: string;
  idealFor: string;
  whatsappText: string;
}

export interface PromoNataruFaqItem {
  question: string;
  answer: string;
}

export const PROMO_NATARU_META = {
  campaignTitle: 'Promo Nataru 2026 — Spesial Natal & Tahun Baru 2026',
  shortTitle: 'Promo Nataru 2026 Oxylite',
  tagline: 'Koneksi Cepat, Harga Hemat! Liburan Akhir Tahun Lebih Seru dengan Internet Unlimited Tanpa Batas.',
  startingPriceIdr: 116550,
  startingPriceLabel: 'Rp 116.550',
  regionNotice: 'KHUSUS AREA PULAU JAWA',
  regionSubtext: 'Hanya untuk Area Pulau Jawa (wilayah tercover jaringan Oxygen.id)',
  routePath: '/promo-nataru-2026',
  flyerWebp: '/images/promo-nataru/promo-nataru-2026-oxylite.webp',
  flyerJpg: '/images/promo-nataru/promo-nataru-2026-oxylite.jpg',
  flyerWidth: 900,
  flyerHeight: 1200,
  flyerAlt:
    'Flyer resmi Promo Nataru 2026 Oxygen.id Oxylite 10–75 Mbps mulai Rp 116.550 per bulan all-in PPN, harga flat, gratis pasang & sewa perangkat khusus Area Pulau Jawa',
  footnote:
    '*Syarat & ketentuan berlaku | Layanan oleh PT Ekamas Mora Republik Tbk | Area tercover Oxygen.id (Khusus Area Pulau Jawa).',
} as const;

export const PROMO_NATARU_BENEFITS = [
  {
    id: 'gratis-pasang',
    title: 'Gratis Biaya Pemasangan',
    desc: 'Bebas biaya instalasi awal di lokasi tercover.',
  },
  {
    id: 'gratis-ont',
    title: 'Gratis Sewa Perangkat',
    desc: 'Modem WiFi ONT dipinjamkan tanpa biaya sewa bulanan.',
  },
  {
    id: 'unlimited-tanpa-fup',
    title: 'Internet Unlimited Tanpa FUP / Kuota',
    desc: 'Bebas penurunan kecepatan akhir bulan, dipakai sepuasnya.',
  },
  {
    id: 'include-ppn',
    title: 'Harga Termasuk PPN/Pajak',
    desc: 'Nominal yang tertera sudah nett & transparan (all-in PPN).',
  },
  {
    id: 'harga-flat',
    title: 'Harga Flat Selama Berlangganan',
    desc: 'Tarif bulanan tetap stabil tanpa lonjakan mendadak.',
  },
] as const;

export const PROMO_NATARU_PACKAGES: OxyliteNataruPackage[] = [
  {
    id: 'oxylite-10',
    name: 'Oxylite 10',
    speedMbps: 10,
    priceAllInIdr: 116550,
    recommendedDevices: '2–3 perangkat',
    idealFor: 'Browsing harian, chat, kelas online & streaming HD ringan',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 10 Mbps (Rp 116.550/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-20',
    name: 'Oxylite 20',
    speedMbps: 20,
    priceAllInIdr: 122100,
    recommendedDevices: '3–4 perangkat',
    idealFor: 'Keluarga kecil, belajar daring, YouTube HD & media sosial',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 20 Mbps (Rp 122.100/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-25',
    name: 'Oxylite 25',
    speedMbps: 25,
    priceAllInIdr: 127650,
    recommendedDevices: '4–5 perangkat',
    idealFor: 'WFH dasar, rapat Zoom/Meet & hiburan Smart TV Full HD',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 25 Mbps (Rp 127.650/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-30',
    name: 'Oxylite 30',
    speedMbps: 30,
    priceAllInIdr: 133200,
    recommendedDevices: '4–6 perangkat',
    idealFor: 'WFH lancar, streaming Full HD & 1 kamera CCTV cloud',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 30 Mbps (Rp 133.200/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-50',
    name: 'Oxylite 50',
    speedMbps: 50,
    priceAllInIdr: 138750,
    badge: 'Paling Laris',
    isBestSeller: true,
    recommendedDevices: '6–9 perangkat',
    idealFor: 'Paling seimbang untuk keluarga, WFH, Smart TV 4K & gaming',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 50 Mbps Paling Laris (Rp 138.750/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-60',
    name: 'Oxylite 60',
    speedMbps: 60,
    priceAllInIdr: 152070,
    badge: 'Super Cepat',
    recommendedDevices: '7–10 perangkat',
    idealFor: 'Multi-device keluarga aktif, streaming 4K & upload kerja cepat',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 60 Mbps Super Cepat (Rp 152.070/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
  {
    id: 'oxylite-75',
    name: 'Oxylite 75',
    speedMbps: 75,
    priceAllInIdr: 179820,
    badge: 'Super Cepat',
    recommendedDevices: '8–12 perangkat',
    idealFor: 'Kecepatan tertinggi Oxylite untuk WFH, 4K, gaming & CCTV',
    whatsappText:
      'Halo Yovi Oxygen, saya ingin daftar Promo Nataru 2026 Oxylite 75 Mbps Super Cepat (Rp 179.820/bln all-in PPN, harga flat, Khusus Pulau Jawa). Mohon cek jaringan alamat saya.',
  },
];

export const PROMO_NATARU_FAQS: PromoNataruFaqItem[] = [
  {
    question: 'Apakah harga Promo Nataru 2026 Oxylite mulai Rp 116.550/bulan sudah termasuk PPN dan sewa perangkat?',
    answer:
      'Ya. Seluruh harga Promo Nataru 2026 paket Oxylite 10 hingga 75 Mbps (Rp 116.550, Rp 122.100, Rp 127.650, Rp 133.200, Rp 138.750, Rp 152.070, dan Rp 179.820 per bulan) sudah termasuk PPN/pajak, gratis biaya pemasangan, gratis sewa perangkat modem ONT, dan berlaku harga flat selama berlangganan.',
  },
  {
    question: 'Di wilayah mana saja Promo Nataru 2026 Oxylite Oxygen.id berlaku?',
    answer:
      'Sesuai ketentuan resmi, Promo Nataru 2026 paket Oxylite berlaku KHUSUS AREA PULAU JAWA pada titik lokasi yang sudah tercover jaringan fiber optik Oxygen.id. Kirim alamat lengkap atau sharelock via Live Chat atau WhatsApp resmi 0817 9088 885 untuk pengecekan titik ODP secara real-time dalam 5 menit.',
  },
  {
    question: 'Apakah paket Oxylite 10–75 Mbps benar-benar Unlimited Tanpa FUP?',
    answer:
      'Benar. Seluruh varian Oxylite pada Promo Nataru 2026 menggunakan koneksi Internet Unlimited Tanpa FUP / Kuota, sehingga tidak ada pemotongan kuota atau penurunan kecepatan otomatis di akhir bulan.',
  },
  {
    question: 'Paket Oxylite mana yang paling direkomendasikan untuk rumah keluarga?',
    answer:
      'Oxylite 50 Mbps (Rp 138.750/bulan all-in PPN) menjadi pilihan Paling Laris karena selisih harganya sangat tipis dari paket di bawahnya namun sudah lega untuk 6–9 perangkat, rapat WFH, dan streaming Smart TV. Untuk beban lebih banyak (8–12 perangkat), tersedia Oxylite 60 Mbps (Rp 152.070) dan Oxylite 75 Mbps (Rp 179.820).',
  },
  {
    question: 'Bagaimana cara mendaftar Promo Nataru 2026 dan apakah aman?',
    answer:
      'Hubungi agen resmi MoraRepublic (PT Ekamas Mora Republik Tbk) melalui Live Chat website ini atau WhatsApp resmi Yovi di 0817 9088 885. Tim akan memverifikasi jalur ODP alamat Anda terlebih dahulu, menerbitkan ID Pelanggan resmi, dan seluruh pembayaran dilakukan melalui kanal resmi perusahaan (Virtual Account/QRIS/Ritel) disertai Jaminan Pengembalian Dana 100% jika pemasangan tidak dapat dilakukan.',
  },
];

export const PROMO_NATARU_HERO_SLIDE: HeroSlide = {
  id: 'slide-promo-nataru-2026-oxylite',
  campaign_code: 'promo-nataru-2026-oxylite',
  title: 'Promo Nataru 2026: Oxylite 10–75 Mbps Mulai Rp 116.550/Bln All-In PPN!',
  subtitle:
    'Spesial Natal & Tahun Baru Khusus Area Pulau Jawa — Gratis Pemasangan, Gratis Sewa Perangkat, Unlimited Tanpa FUP, Harga Flat Selama Berlangganan (Oxylite 50 Mbps Paling Laris Rp 138.750/bln).',
  badge: 'PROMO NATARU 2026 • PULAU JAWA',
  cta_label: 'Lihat Pricelist Nataru',
  cta_href: '/promo-nataru-2026',
  image_url: '/images/promo-nataru/promo-nataru-2026-oxylite.webp',
  accent_from: '#0B1120',
  accent_to: '#C23B00',
  start_date: '2026-12-17T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  order: 0,
  active: true,
};

export const PROMO_NATARU_CAMPAIGN: PromoCampaign = {
  id: 'promo-nataru-2026-oxylite',
  title: 'Promo Nataru 2026 Oxylite — Mulai Rp 116.550/Bln All-In PPN (Khusus Pulau Jawa)',
  slug: 'promo-nataru-2026-oxylite',
  category: 'internet',
  excerpt:
    'Spesial Natal & Tahun Baru 2026 Khusus Area Pulau Jawa! Pilihan Oxylite 10–75 Mbps mulai Rp 116.550/bln (50 Mbps Paling Laris Rp 138.750/bln) sudah termasuk PPN, harga flat selama berlangganan, gratis pasang, gratis sewa ONT, dan Unlimited Tanpa FUP.',
  highlight_badge: 'PROMO NATARU • PULAU JAWA',
  banner_desktop_url: '/images/promo-nataru/promo-nataru-2026-oxylite.webp',
  banner_mobile_url: '/images/promo-nataru/promo-nataru-2026-oxylite.webp',
  start_date: '2026-12-17T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  claim_steps: [
    'Kirim alamat lengkap & pin sharelock lokasi rumah (Khusus Area Pulau Jawa) ke Live Chat atau WhatsApp resmi Yovi 0817 9088 885.',
    'Tim sales memverifikasi ketersediaan jalur ODP fiber optik Oxygen.id di alamat Anda secara real-time dalam 5 menit.',
    'Pilih kecepatan Oxylite 10, 20, 25, 30, 50 (Paling Laris), 60, atau 75 Mbps dengan harga flat all-in PPN.',
    'Teknisi datang melakukan instalasi gratis dan mengaktifkan koneksi Unlimited Tanpa FUP di rumah Anda.',
  ],
  terms_and_conditions_html:
    '<ul><li>Berlaku khusus area tercover jaringan Oxygen.id di Pulau Jawa.</li><li>Harga sudah termasuk PPN/pajak, gratis biaya pemasangan, gratis sewa perangkat ONT, dan harga flat selama berlangganan.</li><li>Internet Unlimited Tanpa FUP / Kuota; layanan oleh PT Ekamas Mora Republik Tbk (MoraRepublic).</li></ul>',
  cta_target_url: '/promo-nataru-2026',
  is_homepage_highlight: false,
};
