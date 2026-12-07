/**
 * Modular data source for the "Hot News" section (/hot-news & /hot-news/[slug]).
 *
 * Cara menambah atau mengedit berita baru:
 * 1. Tambahkan objek baru ke array `HOT_NEWS_ARTICLES` di bawah ini mengikuti tipe `HotNewsArticle`.
 * 2. Pastikan `id` dan `slug` unik (huruf kecil, dipisah tanda hubung, tanpa spasi).
 * 3. Gunakan salah satu kategori resmi di `HOT_NEWS_CATEGORIES`.
 * 4. Setelah menambah artikel baru, tambahkan juga URL `https://oxygenwifi.id/hot-news/<slug>`
 *    ke `public/sitemap.xml` dengan `<lastmod>` terbaru lalu jalankan build.
 */

export const HOT_NEWS_CATEGORIES = [
  'Promo & Penawaran',
  'Panduan WiFi',
  'Info Layanan',
] as const;

export type HotNewsCategory = (typeof HOT_NEWS_CATEGORIES)[number];

export interface HotNewsSubsection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface HotNewsTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface HotNewsCallout {
  label: string;
  text: string;
  tone?: 'orange' | 'sky' | 'emerald';
}

export interface HotNewsSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  subsections?: HotNewsSubsection[];
  table?: HotNewsTable;
  callout?: HotNewsCallout;
}

export interface HotNewsFaqItem {
  question: string;
  answer: string;
}

export interface HotNewsRelatedLink {
  href: string;
  label: string;
  description: string;
}

export interface HotNewsArticle {
  id: string;
  slug: string;
  title: string;
  category: HotNewsCategory;
  publishedDate: string; // Format ISO YYYY-MM-DD
  updatedDate?: string; // Format ISO YYYY-MM-DD
  readTime: string;
  excerpt: string;
  contentSections: HotNewsSection[];
  faqItems: HotNewsFaqItem[];
  targetKeyword: string;
  secondaryKeywords?: string[];
  metaTitle: string;
  metaDescription: string;
  author: string;
  coverImage: string;
  coverWidth: number;
  coverHeight: number;
  coverAlt: string;
  isFeatured?: boolean;
  tawkContextLabel: string;
  relatedLinks: HotNewsRelatedLink[];
}

export const HOT_NEWS_ARTICLES: HotNewsArticle[] = [
  {
    id: 'hn-001',
    slug: 'promo-wifi-75-mbps-185-ribu-desember-2026',
    title: 'Promo WiFi 75 Mbps Rp 185 Ribu/Bulan Desember 2026: Rincian Hemat, Tanpa FUP & Gratis Instalasi',
    category: 'Promo & Penawaran',
    publishedDate: '2026-12-07',
    updatedDate: '2026-12-07',
    readTime: '6 menit baca',
    excerpt:
      'Bedah lengkap promo Stream 75 Mbps mulai Rp 185.000/bulan untuk rumah tapak di Desember 2026. Simak rincian biaya riil, kebijakan bebas FUP, syarat gratis instalasi, serta kapan sebaiknya naik ke 100 atau 200 Mbps.',
    targetKeyword: 'promo wifi 75 mbps 185 ribu desember 2026',
    secondaryKeywords: [
      'stream 75 mbps oxygen',
      'wifi rumah murah tanpa fup',
      'pasang wifi gratis instalasi',
    ],
    metaTitle: 'Promo WiFi 75 Mbps Rp 185 Ribu/Bulan Desember 2026 — Tanpa FUP | Hot News OxygenWiFi.id',
    metaDescription:
      'Ulasan rincian hemat paket Stream 75 Mbps mulai Rp 185.000/bulan periode Desember 2026. Cek kebijakan tanpa FUP, syarat promo gratis instalasi, dan perbandingan paket 75–400 Mbps.',
    author: 'Tim Editorial OxygenWiFi.id',
    coverImage: '/images/banners/banner-stream-400.webp',
    coverWidth: 1280,
    coverHeight: 714,
    coverAlt: 'Ilustrasi promo WiFi fiber optik rumah Stream 75 Mbps mulai Rp 185.000 per bulan',
    isFeatured: true,
    tawkContextLabel: 'Hot News: Promo Stream 75 Mbps (Rp 185rb/bln)',
    contentSections: [
      {
        id: 'kenapa-stream-75-menarik',
        heading: 'Mengapa Paket Stream 75 Mbps Rp 185.000/Bulan Banyak Dicari Akhir Tahun?',
        paragraphs: [
          'Memasuki Desember 2026, mayoritas rumah tangga di kota besar sudah memiliki lebih dari lima perangkat yang terhubung ke internet secara bersamaan: ponsel anggota keluarga, satu atau dua laptop kerja hybrid, Smart TV ruang keluarga, hingga kamera CCTV online. Di kisaran harga di bawah Rp 200 ribu, banyak layanan sebelumnya hanya menawarkan kecepatan 20–30 Mbps—yang terasa sempit begitu ada rapat video dan tayangan streaming berjalan berbarengan.',
          'Lewat program Stream 75 Mbps mulai Rp 185.000 per bulan untuk segmen perumahan (rumah tapak / open area), Anda memperoleh tarif setara sekitar Rp 2.467 per Mbps per bulan. Angka ini memberi ruang napas jauh lebih lapang untuk pemakaian harian tanpa harus langsung membayar tarif Rp 300 ribuan sejak bulan pertama.',
        ],
        callout: {
          label: 'Ringkasan Cepat',
          text: 'Paket Stream 75 Mbps (Rp 185.000/bln) menggunakan jalur 100% Fiber Optic (FTTH), bebas kuota FUP, serta tersedia promo gratis biaya instalasi pada periode & area tertentu yang dapat dikonfirmasi langsung melalui Live Chat sebelum pemasangan.',
          tone: 'orange',
        },
      },
      {
        id: 'rincian-biaya-dan-gratis-instalasi',
        heading: 'Rincian Biaya, Perangkat ONT, dan Ketentuan Promo Gratis Instalasi',
        paragraphs: [
          'Agar tidak kaget saat tagihan pertama terbit, biasakan memeriksa empat komponen utama setiap kali mendaftar internet rumah: tarif paket bulanan, biaya tarik kabel/instalasi awal, peminjaman perangkat modem ONT dual-band, serta pajak PPN 11% dan biaya admin kanal pembayaran.',
        ],
        bulletPoints: [
          'Tarif pokok Stream 75 Mbps: Rp 185.000/bulan (harga promo segmen perumahan / open area, belum termasuk PPN 11% bila berlaku pada skema billing perumahan—pastikan total nett di Live Chat sebelum konfirmasi order).',
          'Kebijakan kuota: Unlimited tanpa FUP (Fair Usage Policy), sehingga kecepatan tidak dipangkas otomatis di minggu ketiga atau akhir bulan.',
          'Promo instalasi: Gratis biaya pasang sesuai ketentuan promo aktif & ketersediaan titik ODP standar di alamat rumah Anda.',
          'Perangkat ONT WiFi: Modem fiber optik sudah disediakan selama berlangganan aktif, lengkap dengan pita WiFi dual-band (2,4 GHz dan 5 GHz).',
          'Jaminan pengembalian dana: Apabila registrasi & pembayaran sudah dilakukan namun instalasi tidak dapat dieksekusi karena kendala teknis lapangan, dana dikembalikan 100% tanpa potongan (estimasi proses maks. 14 hari kerja).',
        ],
        subsections: [
          {
            heading: 'Simulasi Perbandingan Pengeluaran vs Paket Data Seluler',
            paragraphs: [
              'Jika dalam satu rumah terdapat 3 orang yang masing-masing membeli paket data seluler Rp 85.000–Rp 110.000 per bulan, total belanja internet keluarga bisa menembus Rp 255.000–Rp 330.000 setiap bulan—dan masih terbatas kuota serta tidak stabil untuk Smart TV atau CCTV 24 jam. Mengalihkan beban pemakaian rumah ke satu jalur fiber 75 Mbps membuat pengeluaran lebih terukur dan baterai ponsel lebih awet.',
            ],
          },
        ],
      },
      {
        id: 'perbandingan-katalog-stream',
        heading: 'Perbandingan Stream 75 Mbps dengan Tier 100 hingga 400 Mbps',
        paragraphs: [
          'Tidak semua rumah wajib berhenti di 75 Mbps. Dengan selisih harga hanya Rp 14.000/bulan ke Stream 100 Mbps atau Rp 57.000/bulan ke Stream 200 Mbps, membandingkan rasio harga per Mbps membantu Anda menentukan paket paling rasional untuk 1–2 tahun ke depan.',
        ],
        table: {
          caption: 'Daftar harga katalog resmi segmen Perumahan (Stream) OxygenWiFi.id per Desember 2026',
          headers: ['Nama Paket', 'Kecepatan', 'Harga / Bulan', 'Estimasi / Mbps', 'Profil Ideal'],
          rows: [
            ['Stream 75', 'Up to 75 Mbps', 'Rp 185.000', '~Rp 2.467', '1–4 penghuni, 5–8 perangkat, 1 TV 4K + WFH'],
            ['Stream 100', 'Up to 100 Mbps', 'Rp 199.000', '~Rp 1.990', '3–5 penghuni, 8–12 perangkat, WFH aktif + gaming'],
            ['Stream 200', 'Up to 200 Mbps', 'Rp 242.000', '~Rp 1.210', 'Rumah 2 lantai, 2 TV 4K, CCTV & kreator konten'],
            ['Stream 300', 'Up to 300 Mbps', 'Rp 306.000', '~Rp 1.020', 'Keluarga besar, server lokal/NAS, unduhan berat'],
            ['Stream 400', 'Up to 400 Mbps', 'Rp 356.000', '~Rp 890', 'Banyak pengguna serentak, studio rumah & kantor kecil'],
          ],
        },
        subsections: [
          {
            heading: 'Kapan 75 Mbps Sudah Pas, Kapan Perlu Naik Kelas?',
            paragraphs: [
              'Pilih Stream 75 Mbps jika aktivitas puncak di rumah biasanya terdiri dari 1–2 rapat Zoom/Meet HD, 1 streaming TV Full HD/4K, beberapa ponsel browsing/media sosial, dan 1–2 kamera CCTV online. Namun bila sering terjadi unduhan update game berukuran puluhan GB bersamaan dengan dua panggilan video kerja, menambah Rp 14.000 untuk Stream 100 Mbps adalah peningkatan paling hemat di seluruh katalog.',
            ],
          },
        ],
      },
      {
        id: 'tips-daftar-aman-dan-cepat',
        heading: 'Langkah Aman Sebelum Klaim Promo di Alamat Anda',
        paragraphs: [
          'Karena promo perumahan mensyaratkan jarak kabel optik yang terjangkau dari kotak distribusi (ODP) terdekat, hindari menebak-nebak status jangkauan dari daftar umum yang mungkin belum terbarui. Cukup kirimkan nama jalan, nomor rumah, RT/RW, kelurahan, atau patokan lokasi lewat Live Chat resmi agar tim sales memeriksa slot port ODP secara aktual.',
        ],
        bulletPoints: [
          'Siapkan alamat lengkap dan patokan terdekat (atau share deskripsi kompleks/blok).',
          'Pastikan Anda menerima Nomor ID Pelanggan resmi sebelum melakukan transfer pembayaran.',
          'Lakukan pembayaran hanya melalui kanal resmi (Virtual Account Bank, QRIS, E-Wallet, atau gerai ritel modern atas nama Oxygen.id).',
          'Tanyakan jadwal slot teknisi pagi (09.00–12.00) atau siang agar ada anggota keluarga yang mendampingi penentuan titik modem ONT.',
        ],
      },
    ],
    faqItems: [
      {
        question: 'Apakah harga Rp 185.000/bulan Stream 75 Mbps berlaku untuk apartemen?',
        answer:
          'Tidak. Paket Stream 75 Mbps Rp 185.000/bulan berlaku khusus segmen perumahan / rumah tapak (open area). Untuk penghuni apartemen dan kawasan close area, tersedia paket khusus Apartemen Prabayar mulai Rp 297.000/bulan yang sudah all-in (gratis instalasi Rp 400.000, sewa ONT, dan PPN 11%).',
      },
      {
        question: 'Benarkah Stream 75 Mbps tidak ada batas kuota FUP?',
        answer:
          'Benar. Paket Stream OxygenWiFi.id menggunakan skema unlimited tanpa FUP sehingga tidak ada penurunan kecepatan otomatis akibat pemakaian volume data besar dalam satu bulan.',
      },
      {
        question: 'Bagaimana syarat mendapatkan promo gratis instalasi di Desember 2026?',
        answer:
          'Promo gratis instalasi berlaku pada periode promo berjalan untuk pemasangan standar di lokasi yang telah tercover jaringan ODP aktif. Silakan konfirmasi kelayakan alamat Anda lewat tombol Live Chat di halaman ini.',
      },
      {
        question: 'Jika rumah ternyata belum ada slot ODP kosong setelah bayar, apakah dana hangus?',
        answer:
          'Tidak hangus. Jika pemasangan tidak dapat dilakukan akibat kendala teknis atau ketiadaan slot jaringan, tersedia jaminan pengembalian dana 100% tanpa potongan dengan estimasi proses maksimal 14 hari kerja.',
      },
    ],
    relatedLinks: [
      {
        href: '/promo-wifi-oxygen-185-ribu',
        label: 'Halaman Khusus Promo Stream 75 Mbps (Rp 185rb)',
        description: 'Lihat ringkasan lengkap rincian promo, fitur, dan tabel paket aktif.',
      },
      {
        href: '/kalkulator-wifi',
        label: 'Kalkulator Kebutuhan Kecepatan WiFi Rumah',
        description: 'Hitung apakah 75 Mbps sudah cukup untuk jumlah perangkat di rumah Anda.',
      },
    ],
  },
  {
    id: 'hn-002',
    slug: 'solusi-wifi-apartemen-prabayar-tanpa-kontrak',
    title: 'Solusi WiFi Apartemen Prabayar Tanpa Kontrak: Fleksibel Mulai Rp 297 Ribu/Bulan All-In',
    category: 'Info Layanan',
    publishedDate: '2026-12-05',
    updatedDate: '2026-12-07',
    readTime: '6 menit baca',
    excerpt:
      'Tinggal menyewa unit apartemen 3–6 bulan tapi enggan terikat kontrak WiFi 1 tahun dan denda penalti? Pelajari cara kerja paket Apartemen Prabayar mulai Rp 297.000/bulan yang sudah termasuk instalasi, ONT, dan PPN 11%.',
    targetKeyword: 'wifi apartemen prabayar tanpa kontrak',
    secondaryKeywords: [
      'internet apartemen jakarta murah',
      'paket prabayar oxygen apartemen 297 ribu',
      'pasang wifi apartemen tanpa penalti',
    ],
    metaTitle: 'Solusi WiFi Apartemen Prabayar Tanpa Kontrak Mulai Rp 297 Ribu All-In | Hot News',
    metaDescription:
      'Ulasan praktis WiFi apartemen prabayar tanpa kontrak 1 tahun mulai Rp 297.000/bulan. Sudah termasuk gratis instalasi Rp 400rb, sewa ONT, dan PPN 11%. Cocok untuk penyewa fleksibel.',
    author: 'Tim Editorial OxygenWiFi.id',
    coverImage: '/images/oxygen/news-3.webp',
    coverWidth: 720,
    coverHeight: 402,
    coverAlt: 'Ilustrasi koneksi WiFi fiber optik prabayar untuk penghuni gedung apartemen',
    isFeatured: false,
    tawkContextLabel: 'Hot News: WiFi Apartemen Prabayar (Rp 297rb/bln)',
    contentSections: [
      {
        id: 'masalah-kontrak-wifi-apartemen',
        heading: 'Kendala Klasik Penghuni Apartemen: Sewa Unit Fleksibel, WiFi Malah Terikat 12 Bulan',
        paragraphs: [
          'Banyak pekerja proyek, mahasiswa, ekspatriat, maupun pasangan muda menyewa unit apartemen dengan durasi 3 bulan, 6 bulan, atau menunggu jadwal serah terima rumah baru. Masalah muncul saat hendak memasang WiFi fiber: sebagian besar layanan pascabayar menerapkan masa berlangganan minimum 12 bulan beserta denda pemutusan dini jika penyewa pindah sebelum kontrak habis.',
          'Mengandalkan tethering ponsel atau modem 4G/5G di lantai tinggi gedung apartemen sering kali bukan solusi nyaman. Dinding beton bertulang, kaca gedung berlapis film metalik, dan kepadatan menara seluler membuat ping melonjak serta sinyal mudah drop saat rapat daring malam hari.',
        ],
      },
      {
        id: 'cara-kerja-sistem-prabayar',
        heading: 'Bagaimana Cara Kerja Paket Apartemen Prabayar Oxygen.id?',
        paragraphs: [
          'Berbeda dari tagihan pascabayar yang menumpuk otomatis saat lupa berhenti, skema prabayar bekerja transparan: Anda membayar di muka untuk masa aktif yang dibutuhkan—baik per bulan maupun sekaligus 1 tahun (Yearly) bagi penghuni jangka panjang yang ingin lebih hemat.',
        ],
        bulletPoints: [
          'Tanpa ikatan kontrak 1 tahun pada opsi pembayaran bulanan (cocok untuk sewa jangka pendek atau masa transisi).',
          'Harga bersih (all-in): nominal paket sudah mencakup gratis biaya instalasi (normal Rp 400.000), sewa perangkat modem ONT WiFi, dan pajak PPN 11%.',
          'Harga tetap tidak berubah selama masa promo berlaku, tanpa biaya tersembunyi yang tiba-tiba muncul di bulan kedua.',
          'Tetap 100% Fiber Optic (in-building) dengan kebijakan Unlimited bebas FUP sehingga aman untuk WFH harian dan streaming 4K.',
        ],
        callout: {
          label: 'Catatan Gedung & Close Area',
          text: 'Layanan apartemen masuk kategori close area dengan izin infrastruktur pengelola gedung (BM). Sebelum penjadwalan teknisi, tim Live Chat akan mengecek kesiapan tower serta prosedur surat izin pasang (working permit) bila disyaratkan oleh manajemen gedung Anda.',
          tone: 'sky',
        },
      },
      {
        id: 'pilihan-harga-bulanan-vs-yearly',
        heading: 'Daftar Harga Bulanan vs Yearly (Hemat 2 Bulan)',
        paragraphs: [
          'Bila masa sewa Anda fleksibel (di bawah 10 bulan), paket bulanan adalah pilihan paling aman. Sebaliknya, jika Anda pemilik unit atau menyewa minimal setahun penuh, paket Yearly memotong total biaya setara gratis 2 bulan dibanding bayar bulanan 12 kali.',
        ],
        table: {
          caption: 'Perbandingan paket resmi Internet Only Apartemen & Close Area (all-in PPN 11%, ONT, gratis instalasi)',
          headers: ['Kecepatan', 'Prabayar Bulanan', 'Paket Yearly (12 Bln)', 'Penghematan Yearly'],
          rows: [
            ['75 Mbps', 'Rp 297.000 / bln', 'Rp 2.970.000 / thn', 'Hemat Rp 594.000 (2 bln)'],
            ['100 Mbps', 'Rp 350.000 / bln', 'Rp 3.500.000 / thn', 'Hemat Rp 700.000 (2 bln)'],
            ['150 Mbps', 'Rp 450.000 / bln', 'Rp 4.500.000 / thn', 'Hemat Rp 900.000 (2 bln)'],
            ['200 Mbps', 'Rp 540.000 / bln', 'Rp 5.400.000 / thn', 'Hemat Rp 1.080.000 (2 bln)'],
          ],
        },
      },
      {
        id: 'tips-sebelum-pasang-di-apartemen',
        heading: 'Checklist Praktis Sebelum Memasang WiFi di Unit Apartemen',
        paragraphs: [
          'Proses pemasangan di gedung bertingkat umumnya lebih rapi karena jalur shaft fiber sudah ditanam di koridor lantai, namun tetap membutuhkan koordinasi singkat agar teknisi dapat masuk tanpa tertahan di lobi.',
        ],
        subsections: [
          {
            heading: '1. Siapkan Info Tower, Lantai & Nomor Unit',
            paragraphs: [
              'Dalam satu kompleks apartemen besar, terkadang kesiapan port antar-tower berbeda. Menyebutkan nama gedung, tower, lantai, dan nomor unit saat Live Chat mempercepat validasi ketersediaan.',
            ],
          },
          {
            heading: '2. Koordinasikan Jadwal dengan Pengelola Gedung (BM)',
            paragraphs: [
              'Beberapa apartemen hanya mengizinkan pengerjaan instalasi pada jam kerja Senin–Sabtu (misalnya pukul 09.00–17.00 WIB). Pastikan nama penyewa/pemilik unit sudah terdaftar dan siapkan salinan KTP/surat kuasa singkat bila diminta resepsionis.',
            ],
          },
          {
            heading: '3. Pilih Kecepatan Sesuai Tipe Unit',
            paragraphs: [
              'Untuk unit Studio atau 1BR dengan 1–2 penghuni, 75 Mbps sudah sangat responsif. Sementara untuk unit 2BR–3BR yang dihuni keluarga atau dua pekerja remote yang rutin mengunggah file besar, 100 Mbps atau 150 Mbps memberi kestabilan lebih optimal.',
            ],
          },
        ],
      },
    ],
    faqItems: [
      {
        question: 'Apakah paket Apartemen Prabayar Rp 297.000/bulan benar-benar sudah bersih termasuk PPN?',
        answer:
          'Ya. Harga paket Apartemen & Close Area Sistem Prabayar sudah mencakup biaya instalasi (normal Rp 400.000), sewa perangkat modem ONT WiFi, dan PPN 11%.',
      },
      {
        question: 'Bagaimana jika saya hanya menyewa apartemen selama 4 atau 6 bulan?',
        answer:
          'Anda dapat memilih opsi Prabayar Bulanan yang fleksibel tanpa ikatan kontrak 12 bulan. Bila selesai menyewa, cukup hubungi admin sebelum periode berikutnya untuk panduan penghentian & pengembalian perangkat ONT.',
      },
      {
        question: 'Apakah pemilik unit (investor sewa) bisa memakai paket Yearly?',
        answer:
          'Bisa. Banyak pemilik unit apartemen furnished memilih paket Yearly (bayar setara 10 bulan untuk 12 bulan aktif) karena lebih hemat Rp 594.000 hingga Rp 1.080.000 per tahun dan siap pakai bagi penyewa.',
      },
      {
        question: 'Bagaimana cara memastikan gedung apartemen saya sudah tercover?',
        answer:
          'Klik tombol Live Chat di halaman ini dan sebutkan nama apartemen beserta tower/lantai Anda. Admin akan memverifikasi cakupan gedung dan slot port terbaru secara langsung.',
      },
    ],
    relatedLinks: [
      {
        href: '/wifi-apartemen-prabayar-oxygen',
        label: 'Landing Page WiFi Apartemen Prabayar (Rp 297rb)',
        description: 'Cek direktori gedung mitra, tabel bulanan vs yearly, dan syarat pasang.',
      },
      {
        href: '/paket/apartment-mall',
        label: 'Katalog Lengkap Apartemen & Close Area',
        description: 'Bandingkan seluruh fitur paket 75–200 Mbps bulanan dan tahunan.',
      },
    ],
  },
  {
    id: 'hn-003',
    slug: 'beda-internet-true-unlimited-dan-fup',
    title: 'Beda Internet True Unlimited vs FUP: Mengapa WiFi Sering Tiba-Tiba Lemot di Akhir Bulan?',
    category: 'Panduan WiFi',
    publishedDate: '2026-12-03',
    updatedDate: '2026-12-07',
    readTime: '7 menit baca',
    excerpt:
      'Sama-sama berlabel "unlimited", tapi mengapa koneksi WiFi di rumah sering melambat drastis mulai tanggal 20? Pahami mekanisme Fair Usage Policy (FUP), throttling, dan simulasi kuota bulanan keluarga modern.',
    targetKeyword: 'beda internet true unlimited dan fup',
    secondaryKeywords: [
      'apa itu fup wifi rumah',
      'internet fiber tanpa fup',
      'kenapa wifi lemot di akhir bulan',
    ],
    metaTitle: 'Beda Internet True Unlimited dan FUP: Panduan Lengkap WiFi Rumah | Hot News',
    metaDescription:
      'Penjelasan teknis perbedaan internet true unlimited tanpa FUP vs unlimited dengan Fair Usage Policy (FUP). Lengkap dengan simulasi konsumsi data bulanan & tips memilih ISP.',
    author: 'Tim Editorial OxygenWiFi.id',
    coverImage: '/images/hero-fiber.webp',
    coverWidth: 1280,
    coverHeight: 714,
    coverAlt: 'Ilustrasi jaringan kabel fiber optik berkecepatan tinggi tanpa batasan FUP',
    isFeatured: false,
    tawkContextLabel: 'Hot News: Konsultasi Internet Tanpa FUP',
    contentSections: [
      {
        id: 'apa-itu-fup-sebenarnya',
        heading: 'Apa Itu FUP (Fair Usage Policy) pada Layanan Internet Rumah?',
        paragraphs: [
          'Istilah "unlimited" dalam brosur internet rumah tidak selalu berarti bebas kecepatan penuh sepanjang bulan. Banyak penyedia layanan menerapkan Fair Usage Policy (FUP)—yaitu batas volume pemakaian data wajar dalam satu siklus tagihan (misalnya 700 GB, 1.000 GB, atau 1.500 GB).',
          'Begitu total data unduh dan unggah di rumah Anda melewati ambang batas tersebut, sambungan internet memang tidak diputus (sehingga secara harfiah tetap boleh disebut unlimited), tetapi kecepatannya diturunkan secara otomatis (throttling) sampai periode tagihan berikutnya di-reset di tanggal 1.',
        ],
        callout: {
          label: 'Gejala Khas Kena FUP',
          text: 'Speedtest di minggu pertama normal di 50–100 Mbps, lalu di tanggal 18–28 tiba-tiba tertahan rata di angka yang jauh lebih kecil (misal 15–30 Mbps) sepanjang hari—bahkan saat dini hari dan diuji dengan kabel LAN langsung ke modem.',
          tone: 'emerald',
        },
      },
      {
        id: 'tabel-perbandingan-true-unlimited-vs-fup',
        heading: 'Perbandingan Langsung: True Unlimited vs Unlimited Ber-FUP',
        paragraphs: [
          'Berikut perbedaan mendasar antara paket fiber optik true unlimited (tanpa FUP) seperti lini Stream OxygenWiFi.id dibandingkan paket yang memberlakukan kuota batas wajar bertingkat:',
        ],
        table: {
          caption: 'Komparasi karakteristik paket True Unlimited vs paket dengan Fair Usage Policy (FUP)',
          headers: ['Aspek', 'True Unlimited (Tanpa FUP)', 'Unlimited dengan FUP'],
          rows: [
            ['Batas Volume Data / Bulan', 'Tidak ada batas GB/TB', 'Ada batas (umumnya bertahap, misal tahap 1 & 2)'],
            ['Kecepatan di Akhir Bulan', 'Tetap sesuai profil paket', 'Diturunkan (throttling) setelah kuota terlewati'],
            ['Dampak Streaming 4K & Backup Cloud', 'Aman dipakai tiap hari tanpa khawatir', 'Cepat menguras jatah kuota bulanan'],
            ['Kebutuhan Beli Add-On Kecepatan', 'Tidak perlu booster tambahan', 'Sering harus beli paket reset/booster jika butuh cepat'],
            ['Konsistensi Upload WFH & CCTV', 'Stabil sepanjang siklus tagihan', 'Upload ikut terhambat saat kecepatan diturunkan'],
          ],
        },
      },
      {
        id: 'berapa-banyak-kuota-rumah-tangga',
        heading: 'Seberapa Cepat Keluarga Modern Menghabiskan 1.000 GB (1 TB) Sebulan?',
        paragraphs: [
          'Dulu, angka 1 TB terdengar sangat besar. Namun di tahun 2026—ketika resolusi video default Smart TV sudah 4K HDR, ukuran game konsol/PC rutin menembus 80–150 GB, dan foto/video ponsel otomatis di-backup ke cloud—batas 1 TB ternyata bisa terlewati tanpa disadari.',
        ],
        table: {
          caption: 'Simulasi konservatif pemakaian data rumah tangga 4 orang dalam 30 hari',
          headers: ['Aktivitas Harian / Bulanan', 'Estimasi Konsumsi', 'Total / 30 Hari'],
          rows: [
            ['Streaming TV 4K HDR (2,5 jam/hari)', '~7 GB / jam', '± 525 GB'],
            ['Video call WFH Zoom/Meet HD (2 laptop, 3 jam/hari kerja)', '~1,5 GB / jam / laptop', '± 198 GB'],
            ['Media sosial, YouTube 1080p, scrolling 4 HP', '~3 GB / HP / hari', '± 360 GB'],
            ['2 Kamera CCTV cloud/remote view Full HD', '~1,2 GB / kamera / hari', '± 72 GB'],
            ['Update OS, backup cloud & 2 update game besar', 'Berkala per bulan', '± 220 GB'],
            ['Estimasi Total Konsumsi Bulanan', 'Semua aktivitas gabungan', '± 1.375 GB (1,37 TB)'],
          ],
        },
      },
      {
        id: 'beda-throttling-fup-vs-gangguan-lain',
        heading: 'Cara Membedakan Kena FUP vs Masalah WiFi Internal Rumah',
        paragraphs: [
          'Tidak semua WiFi melambat berarti terkena FUP atau gangguan ISP. Sebelum menyimpulkan, lakukan tiga pengecekan sederhana berikut:',
        ],
        bulletPoints: [
          'Uji menggunakan kabel LAN langsung ke modem ONT (bukan dari kamar lantai 2) agar faktor redaman tembok tersingkirkan.',
          'Pastikan tidak ada satu perangkat yang sedang mengunggah backup video besar atau mengunduh patch game di latar belakang.',
          'Cek di dua waktu berbeda (jam sibuk 20.00 WIB vs pagi 06.00 WIB). Jika kecepatan selalu mentok di angka datar persis setengah atau sepertiga paket hanya di paruh akhir bulan, besar kemungkinan jalur tersebut terkena batas FUP.',
        ],
        subsections: [
          {
            heading: 'Keuntungan Tambahan Jaringan Fiber Tanpa FUP untuk WFH',
            paragraphs: [
              'Pekerja jarak jauh, desainer grafis, editor video, maupun pemilik toko online yang rutin melakukan live streaming sangat bergantung pada kecepatan upload yang konsisten. Pada paket true unlimited berbasis FTTH, Anda tidak perlu lagi memantau meteran kuota setiap tanggal tua atau mematikan resolusi 4K Smart TV demi menjaga bandwidth kerja besok pagi.',
            ],
          },
        ],
      },
    ],
    faqItems: [
      {
        question: 'Apakah semua paket OxygenWiFi.id benar-benar tanpa FUP?',
        answer:
          'Ya, baik paket Perumahan (Stream 75–400 Mbps) maupun paket Apartemen & Close Area Prabayar (75–200 Mbps) hadir dengan kebijakan unlimited bebas FUP.',
      },
      {
        question: 'Kalau tidak ada FUP, apakah kecepatan selalu 100% penuh di semua sudut rumah?',
        answer:
          'Kebijakan tanpa FUP menjamin tidak ada pemangkasan kecepatan akibat volume data. Namun hasil speedtest nirkabel tetap dipengaruhi jarak ke router, dinding beton/hebel, interferensi kanal tetangga, pita 2,4 GHz vs 5 GHz, dan kemampuan chip WiFi perangkat.',
      },
      {
        question: 'Apakah penggunaan torrent atau update game besar memicu penurunan kecepatan di paket tanpa FUP?',
        answer:
          'Total volume unduhan tidak memicu pemangkasan FUP. Meski demikian, saat unduhan besar berlangsung penuh, perangkat lain di rumah tetap berbagi lebar pita yang sama pada saat itu—setelah unduhan selesai, kecepatan langsung kembali lapang.',
      },
      {
        question: 'Bagaimana cara menghitung kecepatan paket tanpa FUP yang pas untuk rumah saya?',
        answer:
          'Gunakan alat Kalkulator WiFi di menu utama (/kalkulator-wifi) dengan memasukkan jumlah HP, laptop WFH, Smart TV 4K, CCTV, konsol gaming, serta jumlah lantai bangunan untuk mendapat rekomendasi Mbps yang akurat.',
      },
    ],
    relatedLinks: [
      {
        href: '/kalkulator-wifi',
        label: 'Hitung Kebutuhan Bandwidth di Kalkulator WiFi',
        description: 'Simulasikan perangkat aktif + waktu unduh/unggah fiber simetris.',
      },
      {
        href: '/promo-wifi-oxygen-185-ribu',
        label: 'Lihat Promo Stream 75 Mbps Tanpa FUP (Rp 185rb/bln)',
        description: 'Beralih ke internet fiber rumah bebas FUP dengan harga terjangkau.',
      },
    ],
  },
  {
    id: 'hn-004',
    slug: 'cara-optimalkan-sinyal-wifi-rumah-2-lantai',
    title: 'Cara Optimalkan Sinyal WiFi Rumah 2 Lantai: Penempatan Router Dual-Band 2,4 GHz & 5 GHz',
    category: 'Panduan WiFi',
    publishedDate: '2026-12-01',
    updatedDate: '2026-12-07',
    readTime: '7 menit baca',
    excerpt:
      'Langganan 100–200 Mbps tapi di kamar lantai 2 cuma dapat 1 bar? Pelajari trik penempatan router dual-band, beda karakter 2,4 GHz vs 5 GHz menembus dinding bata/hebel, dan kapan wajib pakai Access Point kabel LAN atau Mesh WiFi.',
    targetKeyword: 'cara optimalkan sinyal wifi rumah 2 lantai',
    secondaryKeywords: [
      'penempatan router wifi 2 lantai',
      'beda wifi 2.4 ghz dan 5 ghz',
      'mesh wifi vs repeater rumah bertingkat',
    ],
    metaTitle: 'Cara Optimalkan Sinyal WiFi Rumah 2 Lantai (2,4 GHz vs 5 GHz) | Hot News',
    metaDescription:
      'Tips praktis memaksimalkan sinyal WiFi dual-band di rumah 2 lantai berdinding bata/hebel. Pelajari posisi router ideal, setting 2,4 GHz vs 5 GHz, dan pilihan AP kabel vs Mesh.',
    author: 'Tim Editorial OxygenWiFi.id',
    coverImage: '/images/oxygen/hero-tvc-2026.webp',
    coverWidth: 1280,
    coverHeight: 714,
    coverAlt: 'Keluarga menikmati sinyal WiFi fiber optik dual-band yang stabil di rumah bertingkat',
    isFeatured: false,
    tawkContextLabel: 'Hot News: Konsultasi Paket WiFi Rumah 2 Lantai',
    contentSections: [
      {
        id: 'kenapa-sinyal-drop-di-lantai-2',
        heading: 'Mengapa Sinyal WiFi Cepat Hilang di Rumah 2 Lantai di Indonesia?',
        paragraphs: [
          'Mayoritas rumah bertingkat di Indonesia dibangun menggunakan dak beton bertulang besi, bata merah, atau bata ringan (hebel) yang dilapisi plester dan acian semen. Berbeda dari rumah berpartisi gypsum/kayu di luar negeri, kombinasi beton + besi tulangan bertindak seperti perisai yang menyerap dan memantulkan gelombang radio WiFi secara drastis.',
          'Karena itu, menaikkan paket dari 75 Mbps ke 300 Mbps tidak akan otomatis menyembuhkan sinyal 1 bar di kamar lantai atas apabila hanya mengandalkan satu modem ONT yang diletakkan di sudut ruang tamu lantai 1.',
        ],
      },
      {
        id: 'beda-24ghz-dan-5ghz',
        heading: 'Pahami Karakter Pita 2,4 GHz vs 5 GHz Sebelum Mengatur Perangkat',
        paragraphs: [
          'Modem ONT modern umumnya memancarkan dua pita frekuensi sekaligus (Dual-Band). Kesalahan paling umum adalah membiarkan semua perangkat menumpuk di 2,4 GHz—atau memaksa 5 GHz menembus dua tembok bata dan dak beton.',
        ],
        table: {
          caption: 'Perbedaan praktis pita WiFi 2,4 GHz dan 5 GHz di lingkungan perumahan',
          headers: ['Karakteristik', 'WiFi 2,4 GHz', 'WiFi 5 GHz'],
          rows: [
            ['Daya Tembus Tembok/Dak', 'Lebih kuat & jangkauan lebih jauh', 'Lebih pendek, cepat teredam tembok tebal'],
            ['Kecepatan Riil Tipikal', 'Sekitar 30–70 Mbps (padat interferensi)', 'Bisa tembus 150–400+ Mbps dekat router'],
            ['Interferensi Lingkungan', 'Tinggi (WiFi tetangga, Bluetooth, microwave)', 'Lebih bersih karena pilihan kanal jauh lebih banyak'],
            ['Perangkat Paling Cocok', 'CCTV, smart home/IoT, kamar terjauh', 'Laptop WFH, HP di area terbuka, Smart TV 4K, gaming'],
          ],
        },
        callout: {
          label: 'Tips Penamaan SSID',
          text: 'Pisahkan nama jaringan (misal: RumahKita_2.4G dan RumahKita_5G) jika perangkat kerja Anda sering "nyangkut" di 2,4 GHz padahal berada dekat router. Dengan SSID terpisah, Anda bisa mengunci laptop WFH & Smart TV ke 5 GHz secara manual.',
          tone: 'orange',
        },
      },
      {
        id: 'aturan-penempatan-router-ideal',
        heading: '5 Aturan Penempatan Modem ONT Utama Tanpa Biaya Tambahan',
        paragraphs: [
          'Sebelum membeli perangkat tambahan, coba evaluasi dulu lokasi fisik modem ONT Anda. Menggeser router beberapa meter saja sering kali sudah memperbaiki kualitas sinyal secara signifikan:',
        ],
        bulletPoints: [
          'Dekatkan ke area tangga atau void terbuka: bukaan tangga menjadi "lorong" alami gelombang radio naik ke lantai 2 tanpa harus menembus dak beton penuh.',
          'Posisikan tinggi di 1,2–1,5 meter (meja konsol atau braket dinding), bukan diletakkan di lantai atau disembunyikan di dalam laci/kabinet TV tertutup.',
          'Jauhkan dari penghalang air dan logam: akuarium, kulkas, dispenser, cermin besar, dan microwave sangat agresif meredam sinyal WiFi.',
          'Arahkan antena secara bervariasi: jika router memiliki 2–4 antena eksternal, posisikan sebagian vertikal (untuk sebaran horizontal selantai) dan satu miring ~45°–60° untuk membantu pancaran ke arah lantai atas.',
          'Gunakan kabel LAN langsung untuk perangkat statis dekat modem (PC kerja, Smart TV utama, konsol game) agar ruang udara (airtime) WiFi lebih lega untuk ponsel.',
        ],
      },
      {
        id: 'ap-kabel-vs-mesh-vs-repeater',
        heading: 'Memilih Penguat Sinyal Lantai 2: AP Kabel LAN vs Mesh WiFi vs Repeater',
        paragraphs: [
          'Jika lantai 2 memiliki 2–3 kamar tidur yang tertutup pintu kayu tebal atau kamar mandi berlapis keramik, satu router di lantai 1 memang tidak cukup. Berikut perbandingan tiga solusi paling umum:',
        ],
        table: {
          caption: 'Perbandingan efektivitas perangkat perluasan sinyal untuk rumah 2 lantai',
          headers: ['Solusi', 'Cara Koneksi ke ONT', 'Kualitas Kecepatan Lantai 2', 'Rekomendasi'],
          rows: [
            ['Access Point (AP) Kabel LAN', 'Tarik 1 kabel LAN Cat6 ke lantai 2', 'Hampir 100% penuh, ping rendah & stabil', 'Paling ideal untuk paket 100–400 Mbps'],
            ['Mesh WiFi (Wired Backhaul)', 'Node lantai 2 terhubung kabel LAN Cat6', 'Penuh + roaming 1 nama WiFi mulus', 'Terbaik jika ingin 1 SSID tanpa putus'],
            ['Mesh WiFi (Wireless Backhaul)', 'Antar-node tersambung nirkabel', 'Cukup baik jika node ditaruh dekat tangga', 'Praktis saat tidak memungkinkan tarik kabel'],
            ['Repeater Nirkabel Murah', 'Menangkap lalu memancar ulang WiFi', 'Throughput terpotong ±40–50%, ping naik', 'Hanya darurat untuk browsing ringan / CCTV'],
          ],
        },
        subsections: [
          {
            heading: 'Estimasi Saat Pemasangan Baru',
            paragraphs: [
              'Bila Anda baru berencana memasang internet fiber di rumah 2 lantai, informasikan posisi ruang kerja & kamar utama saat teknisi datang. Memasang ONT di titik tengah dekat tangga sejak hari pertama jauh lebih rapi daripada harus memindahkan kabel fiber di kemudian hari.',
            ],
          },
        ],
      },
    ],
    faqItems: [
      {
        question: 'Mengapa speedtest di lantai 1 dapat 100 Mbps, tapi di lantai 2 cuma 18 Mbps?',
        answer:
          'Umumnya karena perangkat otomatis turun ke pita 2,4 GHz dan sinyalnya teredam dak beton serta dinding bata/hebel. Menarik satu kabel LAN Cat6 ke Access Point Gigabit di koridor lantai 2 adalah cara paling efektif mengembalikan kecepatan mendekati 100 Mbps.',
      },
      {
        question: 'Apakah repeater colok listrik seharga Rp 100 ribuan efektif untuk paket 100–200 Mbps?',
        answer:
          'Kurang efektif. Sebagian besar repeater ekonomis hanya mendukung single-band 2,4 GHz dan membagi bandwidth untuk menerima sekaligus memancarkan ulang, sehingga kecepatan riil di lantai 2 sering tertahan di 20–40 Mbps dengan ping lebih tinggi.',
      },
      {
        question: 'Di mana posisi terbaik menaruh node Mesh WiFi atau repeater jika belum ada kabel LAN?',
        answer:
          'Taruh di titik tengah (misalnya bordes tangga atau koridor lantai 2 yang menghadap tangga) di mana sinyal dari lantai 1 masih minimal 2–3 bar. Jangan menaruhnya di dalam kamar yang sinyalnya sudah hilang.',
      },
      {
        question: 'Paket kecepatan berapa yang ideal untuk rumah 2 lantai?',
        answer:
          'Tergantung jumlah perangkat serentak, umumnya rumah 2 lantai dengan 2–5 penghuni nyaman di Stream 100 Mbps (Rp 199.000/bln) atau Stream 200 Mbps (Rp 242.000/bln). Anda bisa menghitung margin +35% khusus 2 lantai di halaman /kalkulator-wifi.',
      },
    ],
    relatedLinks: [
      {
        href: '/kalkulator-wifi',
        label: 'Simulasi Kebutuhan Rumah 2 Lantai di Kalkulator WiFi',
        description: 'Pilih opsi "2 Lantai (Bata/Hebel)" untuk melihat rekomendasi Mbps & margin +35%.',
      },
      {
        href: '/paket/stream',
        label: 'Lihat Katalog Stream 75–400 Mbps Perumahan',
        description: 'Bandingkan paket dual-band 100 Mbps (Rp 199rb) & 200 Mbps (Rp 242rb).',
      },
    ],
  },
];

export function getAllHotNews(): HotNewsArticle[] {
  return [...HOT_NEWS_ARTICLES].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
}

export function getFeaturedHotNews(): HotNewsArticle {
  const sorted = getAllHotNews();
  return sorted.find((article) => article.isFeatured) ?? sorted[0];
}

export function getHotNewsBySlug(slug: string): HotNewsArticle | undefined {
  return HOT_NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedHotNews(currentSlug: string, limit = 3): HotNewsArticle[] {
  const current = getHotNewsBySlug(currentSlug);
  const others = getAllHotNews().filter((article) => article.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((a) => a.category === current.category);
  const otherCategory = others.filter((a) => a.category !== current.category);
  return [...sameCategory, ...otherCategory].slice(0, limit);
}

export function formatHotNewsDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00+07:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
