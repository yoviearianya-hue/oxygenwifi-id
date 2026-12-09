import type { HeroSlide, PackageItem, PromoCampaign } from '@/types/cms';

export interface Promo1212Tier {
  id: string;
  speedMbps: 300 | 400;
  planName: string;
  priceBeforePpn: number;
  priceAfterPpn: number;
  equivalentMonthlyBeforePpn: number;
  equivalentMonthlyAfterPpn: number;
  badge: string;
  featureNote: string;
  ctaLabel: string;
  whatsappText: string;
}

export interface Promo1212Group {
  id: 'ap-3-get-1' | 'ap-12-get-12';
  code: string;
  isBestValue: boolean;
  topRibbon?: string;
  topLeftBadge: string;
  topRightBadge: string;
  title: string;
  subtitle: string;
  totalActiveMonths: number;
  paidMonths: number;
  freeMonths: number;
  imageSrc: string;
  imageAlt: string;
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

export interface Promo1212SimulationRow {
  id: string;
  packageName: string;
  schemeLabel: string;
  activeMonthsLabel: string;
  monthlyPrePpn: string;
  totalPrePpn: string;
  afterPpnTotal: string;
  afterPpnMonthly: string;
  highlightBadge?: string;
  isHighlighted?: boolean;
}

export const PROMO_1212_META = {
  campaignTitle: 'Promo 12.12 Oxygen.id — Road to 12.12',
  periodLabel: '8 – 31 Desember 2026',
  deadlineLabel: 'Maksimal pemesanan 31 Desember 2026',
  routePath: '/promo-1212',
  bannerImage: '/images/promo-1212/hero-promo-1212.webp',
  bannerAlt:
    'Ilustrasi router fiber optik Wi-Fi 6 berkecepatan tinggi Promo 12.12 Oxygen.id dengan aliran cahaya fiber oranye dan ungu',
} as const;

export const PROMO_1212_GROUPS: Promo1212Group[] = [
  {
    id: 'ap-3-get-1',
    code: '3 Get 1',
    isBestValue: false,
    topLeftBadge: '⚡ FLEKSIBEL • BAYAR 3 GRATIS 1 (4 BULAN)',
    topRightBadge: 'Internet Only • Tanpa FUP',
    title: 'Hemat 25% — Coba Kencangnya 4 Bulan Penuh',
    subtitle: 'Pas untuk WFH, apartemen, atau kebutuhan internet cepat tanpa komitmen panjang.',
    totalActiveMonths: 4,
    paidMonths: 3,
    freeMonths: 1,
    imageSrc: '/images/promo-1212/card-3get1-wfh.webp',
    imageAlt:
      'Profesional muda Indonesia bekerja dari rumah (WFH) dengan nyaman menggunakan WiFi fiber Oxygen.id paket 3 Get 1',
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
        featureNote: 'Ideal untuk 8–12 perangkat, WFH & 4K',
        ctaLabel: 'Pilih 300 Mbps (3+1)',
        whatsappText:
          'Halo Yovi Oxygen, saya ingin daftar Promo 12.12 Stream 300 Mbps skema AP 3 Get 1 (4 bulan aktif, After PPN Rp 918.000). Mohon bantu cek jaringan alamat saya.',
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
        featureNote: 'Ideal untuk 12–18 perangkat & upload cepat',
        ctaLabel: 'Pilih 400 Mbps (3+1)',
        whatsappText:
          'Halo Yovi Oxygen, saya ingin daftar Promo 12.12 Stream 400 Mbps skema AP 3 Get 1 (4 bulan aktif, After PPN Rp 1.068.000). Mohon bantu cek jaringan alamat saya.',
      },
    ],
    terms: [
      'Skema pembayaran di depan (Advance Payment) 3 bulan + gratis 1 bulan (total 4 bulan aktif).',
      'Berlaku untuk pelanggan baru serta reconnect (mengikuti S&K yang berlaku).',
      'Periode promo 8–31 Desember 2026 (maksimal input pemesanan 31 Desember 2026).',
    ],
  },
  {
    id: 'ap-12-get-12',
    code: '12 Get 12',
    isBestValue: true,
    topRibbon: '🏆 PALING CUAN • HEMAT 50%',
    topLeftBadge: 'BAYAR 12 GRATIS 12 • 2 TAHUN AKTIF',
    topRightBadge: 'Bebas Tagihan 1 Tahun',
    title: 'Bayar Setahun, Pakai 2 Tahun Penuh!',
    subtitle: 'Kunci tarif super hemat untuk seluruh keluarga hingga 24 bulan tanpa FUP.',
    totalActiveMonths: 24,
    paidMonths: 12,
    freeMonths: 12,
    imageSrc: '/images/promo-1212/card-12get12-family.webp',
    imageAlt:
      'Keluarga modern Indonesia menikmati hiburan streaming bersama di ruang tamu dengan WiFi Oxygen.id Promo 12 Get 12',
    tiers: [
      {
        id: 'promo-1212-ap12g12-stream-300',
        speedMbps: 300,
        planName: 'Stream 300 Mbps* (AP 12 Get 12)',
        priceBeforePpn: 3308108,
        priceAfterPpn: 3672000,
        equivalentMonthlyBeforePpn: 137838,
        equivalentMonthlyAfterPpn: 153000,
        badge: 'Paling Laris • Hemat 50%',
        featureNote: 'Hemat total Rp 3,3 jutaan untuk 2 tahun',
        ctaLabel: 'Ambil 300 Mbps (12+12)',
        whatsappText:
          'Halo Yovi Oxygen, saya ingin ambil Promo 12.12 Stream 300 Mbps skema AP 12 Get 12 (24 bulan aktif, After PPN Rp 3.672.000). Mohon bantu cek ketersediaan ODP di alamat saya.',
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
        featureNote: 'Maksimal untuk Smart TV 4K, CCTV & keluarga besar',
        ctaLabel: 'Ambil 400 Mbps (12+12)',
        whatsappText:
          'Halo Yovi Oxygen, saya ingin ambil Promo 12.12 Stream 400 Mbps skema AP 12 Get 12 (24 bulan aktif, After PPN Rp 4.272.000). Mohon bantu cek ketersediaan ODP di alamat saya.',
      },
    ],
    terms: [
      'Skema pembayaran di depan (Advance Payment) 12 bulan + gratis 12 bulan (total 24 bulan aktif).',
      'Berlaku untuk pelanggan baru serta reconnect (mengikuti S&K yang berlaku).',
      'Periode promo 8–31 Desember 2026 (maksimal input pemesanan 31 Desember 2026).',
    ],
  },
];

export const PROMO_1212_SIMULATION_ROWS: Promo1212SimulationRow[] = [
  {
    id: 'sim-300-3g1',
    packageName: 'Stream 300 Mbps*',
    schemeLabel: 'AP 3 Get 1',
    activeMonthsLabel: '4 bulan',
    monthlyPrePpn: 'Rp 206.757/bln',
    totalPrePpn: 'Rp 827.027',
    afterPpnTotal: 'Rp 918.000',
    afterPpnMonthly: 'Rp 229.500/bln',
  },
  {
    id: 'sim-400-3g1',
    packageName: 'Stream 400 Mbps*',
    schemeLabel: 'AP 3 Get 1',
    activeMonthsLabel: '4 bulan',
    monthlyPrePpn: 'Rp 240.541/bln',
    totalPrePpn: 'Rp 962.162',
    afterPpnTotal: 'Rp 1.068.000',
    afterPpnMonthly: 'Rp 267.000/bln',
  },
  {
    id: 'sim-300-12g12',
    packageName: 'Stream 300 Mbps*',
    schemeLabel: 'AP 12 Get 12',
    activeMonthsLabel: '24 bulan',
    monthlyPrePpn: 'Rp 137.838/bln',
    totalPrePpn: 'Rp 3.308.108',
    afterPpnTotal: 'Rp 3.672.000',
    afterPpnMonthly: 'Rp 153.000/bln',
    highlightBadge: 'BEST SELLER • HEMAT 50%',
    isHighlighted: true,
  },
  {
    id: 'sim-400-12g12',
    packageName: 'Stream 400 Mbps*',
    schemeLabel: 'AP 12 Get 12',
    activeMonthsLabel: '24 bulan',
    monthlyPrePpn: 'Rp 160.360/bln',
    totalPrePpn: 'Rp 3.848.649',
    afterPpnTotal: 'Rp 4.272.000',
    afterPpnMonthly: 'Rp 178.000/bln',
    highlightBadge: 'BEST VALUE',
    isHighlighted: true,
  },
];

export const PROMO_1212_VIDIO_ADDON: Promo1212VidioAddon = {
  id: 'promo-1212-vidio-platinum-3bln',
  title: 'Promo AP Add-On Vidio Platinum (3 Bulan)',
  badge: 'ADD-ON SPESIAL 12.12',
  normalMonthlyBeforePpn: 45000,
  normalMonthlyAfterPpn: 49950,
  promo3MonthsBeforePpn: 39000,
  promo3MonthsAfterPpn: 43290,
  imageSrc: '/images/promo-1212/addon-vidio-banner.webp',
  imageAlt:
    'Ruang tamu modern menonton pertandingan bola 4K dengan Add-On Vidio Platinum Oxygen.id Rp 39.000 untuk 3 bulan',
  terms: [
    'Berlaku untuk skema pembayaran di depan 3 bulan sekaligus (Rp 39.000 belum PPN / Rp 43.290 after PPN).',
    'Periode promo 8–31 Desember 2026 dan berlaku untuk semua paket yang dibuka di Oxygen.id.',
    'Harga promo berlaku untuk 1× pembelian add-on; mulai bulan ke-4 harga kembali normal Rp 45.000/bulan (belum PPN).',
  ],
};

export const PROMO_1212_DEDICATED_FAQS: Promo1212FaqItem[] = [
  {
    question: 'Apakah kecepatan Stream 300 Mbps & 400 Mbps benar-benar tanpa FUP?',
    answer:
      'Ya. Seluruh paket Stream 300 Mbps dan Stream 400 Mbps dalam Promo 12.12 menggunakan jaringan 100% Fiber Optic (FTTH) True Unlimited tanpa batasan kuota pemakaian wajar (tanpa FUP). Kecepatan tidak dipangkas otomatis di minggu ketiga maupun akhir bulan meski dipakai rutin untuk WFH, streaming 4K, gaming, dan CCTV cloud.',
  },
  {
    question: 'Kapan pembayaran Advance Payment dilakukan?',
    answer:
      'Pembayaran Advance Payment (baik skema 3 Get 1 maupun 12 Get 12) dilakukan di muka setelah titik ODP alamat Anda terkonfirmasi ter-cover dan Nomor ID Pelanggan resmi diterbitkan. Seluruh pembayaran dikirim melalui kanal resmi perusahaan (Virtual Account Bank, QRIS, E-Wallet, atau gerai ritel atas nama Oxygen.id) dan disertai Jaminan Pengembalian Dana 100% tanpa potongan apabila pemasangan tidak dapat dilakukan.',
  },
  {
    question: 'Apakah harga yang tertera sudah termasuk PPN 11%?',
    answer:
      'Harga pokok promo (seperti setara Rp 137.838/bln atau Rp 206.757/bln) adalah nominal sebelum PPN 11%. Agar transparan, kami juga menampilkan nominal estimasi After PPN 11%: untuk AP 3 Get 1 total Rp 918.000 (300 Mbps, Rp 229.500/bln) dan Rp 1.068.000 (400 Mbps, Rp 267.000/bln); sedangkan AP 12 Get 12 total Rp 3.672.000 (300 Mbps, Rp 153.000/bln) dan Rp 4.272.000 (400 Mbps, Rp 178.000/bln).',
  },
  {
    question: 'Apakah promo berlaku untuk apartemen dan perumahan?',
    answer:
      'Skema Promo 12.12 Advance Payment (Stream 300 & 400 Mbps) utamanya ditujukan untuk segmen perumahan/open area yang terjangkau jaringan FTTH Oxygen.id, dan ketersediaannya di tiap gedung/kawasan diverifikasi langsung oleh tim sales. Untuk penghuni apartemen atau close area yang membutuhkan sistem prabayar tanpa kontrak tahunan, tersedia paket khusus Apartemen Prabayar mulai Rp 297.000/bln all-in.',
  },
  {
    question: 'Bagaimana cara mengaktifkan Add-On Vidio Platinum Rp 39.000/3 bulan?',
    answer:
      'Anda cukup menyampaikan permintaan Add-On Vidio Platinum (Rp 39.000 sebelum PPN / Rp 43.290 after PPN untuk 3 bulan) saat mendaftar paket Oxygen.id melalui Live Chat atau WhatsApp sales resmi Yovi Oxygen (0817 9088 885) selama periode 8–31 Desember 2026. Promo ini berlaku untuk semua paket yang dibuka di Oxygen.id (1× pembelian; mulai bulan ke-4 kembali ke harga normal Rp 45.000/bln sebelum PPN).',
  },
];

// Alias untuk kompatibilitas impor lama
export const PROMO_1212_PUBLIC_FAQS = PROMO_1212_DEDICATED_FAQS;

export const PROMO_1212_CLAIM_STEPS = [
  {
    step: '1',
    title: 'Kirim Lokasi / Sharelock',
    description:
      'Hubungi Live Chat atau WhatsApp resmi Yovi Oxygen dan kirim alamat lengkap, RT/RW, atau titik sharelock rumah Anda.',
  },
  {
    step: '2',
    title: 'Cek Jaringan 5 Menit',
    description:
      'Tim sales memeriksa jarak kabel dan ketersediaan slot port ODP/FAT terdekat secara real-time tanpa menunggu berhari-hari.',
  },
  {
    step: '3',
    title: 'Pilih Paket & Jadwal Teknisi',
    description:
      'Pilih AP 3 Get 1 atau AP 12 Get 12 (+ opsional Add-On Vidio Platinum Rp 39rb/3 bln), selesaikan registrasi, dan kunci jadwal teknisi.',
  },
  {
    step: '4',
    title: 'Terpasang & Aktif',
    description:
      'Teknisi memasang kabel fiber & modem ONT hingga WiFi 300–400 Mbps langsung aktif, stabil, dan siap dipakai sekeluarga.',
  },
] as const;

export const PROMO_1212_HERO_SLIDE: HeroSlide = {
  id: 'slide-promo-12-12-2026',
  campaign_code: 'promo-12-12-2026',
  title: 'WiFi 300 Mbps Cuma Rp 137 Ribuan/Bln — Bayar 1 Tahun, Gratis 1 Tahun Penuh!',
  subtitle:
    'Flash Promo 12.12 (8–31 Des 2026): Pilih AP 3 Get 1 (After PPN Rp 918rb) atau AP 12 Get 12 (After PPN Rp 3,672jt untuk 24 bln), plus Add-On Vidio Platinum cuma Rp 13.000/bln!',
  badge: 'FLASH PROMO 12.12 • 8–31 DES',
  cta_label: 'Lihat Halaman Promo 12.12',
  cta_href: '/promo-1212',
  image_url: '/images/promo-1212/hero-promo-1212.webp',
  accent_from: '#6D28D9',
  accent_to: '#FF5500',
  start_date: '2026-12-08T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  order: 0,
  active: true,
};

export const PROMO_1212_CAMPAIGN: PromoCampaign = {
  id: 'promo-12-12-2026',
  title: 'Promo 12.12 Oxygen.id — WiFi 300 Mbps Setara Rp 137 Ribuan/Bln & Vidio Platinum Rp 39rb/3 Bln',
  slug: 'promo-12-12-oxygen',
  category: 'internet',
  excerpt:
    'Flash Promo 12.12 (8–31 Desember 2026): Bayar 12 Gratis 12 Bulan (300 Mbps setara Rp 137.838/bln, 400 Mbps setara Rp 160.360/bln), Bayar 3 Gratis 1 Bulan, plus Add-On Vidio Platinum Rp 39.000 per 3 bulan!',
  highlight_badge: 'FLASH PROMO 12.12 • HEMAT 50%',
  banner_desktop_url: '/images/promo-1212/hero-promo-1212.webp',
  banner_mobile_url: '/images/promo-1212/hero-promo-1212.webp',
  start_date: '2026-12-08T00:00:00Z',
  end_date: '2026-12-31T23:59:59Z',
  claim_steps: PROMO_1212_CLAIM_STEPS.map((s) => `${s.title}: ${s.description}`),
  terms_and_conditions_html:
    '<ul><li><strong>Periode Promo 12.12:</strong> 8–31 Desember 2026 (maksimal input pemesanan 31 Desember 2026).</li><li><strong>AP 3 Get 1 (Total 4 Bulan):</strong> Stream 300 Mbps Rp 827.027 (After PPN Rp 918.000 • setara Rp 206.757/bln pre-PPN) &amp; Stream 400 Mbps Rp 962.162 (After PPN Rp 1.068.000 • setara Rp 240.541/bln pre-PPN).</li><li><strong>AP 12 Get 12 (Total 24 Bulan):</strong> Stream 300 Mbps Rp 3.308.108 (After PPN Rp 3.672.000 • setara Rp 137.838/bln pre-PPN) &amp; Stream 400 Mbps Rp 3.848.649 (After PPN Rp 4.272.000 • setara Rp 160.360/bln pre-PPN).</li><li><strong>Add-On Vidio Platinum 3 Bulan:</strong> Rp 39.000 per 3 bulan (After PPN Rp 43.290 • setara Rp 13.000/bln), berlaku untuk semua paket Oxygen.id (1× pembelian; bulan ke-4 kembali Rp 45.000/bln sebelum PPN).</li><li>Berlaku untuk pelanggan baru serta reconnect sesuai syarat &amp; ketentuan yang berlaku.</li></ul>',
  cta_target_url: '/promo-1212',
  is_homepage_highlight: false,
};

export interface PackageProductVisual {
  src: string;
  alt: string;
  label: string;
}

/** Mengembalikan gambar konten produk WebP yang relevan untuk tiap kartu paket. */
export function getPackageProductVisual(
  pkg: Pick<PackageItem, 'category' | 'speed_mbps' | 'billing_cycle' | 'name'>
): PackageProductVisual {
  if (pkg.category === 'apartment_mall') {
    return {
      src: '/images/products/product-apartemen-fiber.webp',
      alt: `Ilustrasi layanan fiber optik apartemen ${pkg.name}`,
      label:
        pkg.billing_cycle === 'yearly'
          ? 'Apartemen • Prabayar Yearly'
          : 'Apartemen • Prabayar All-In',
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
