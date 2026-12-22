export interface OntGuideStep {
  title: string;
  description: string;
  menuPath: string;
  fieldToEdit: string;
  recommendedValue: string;
  cautionNote?: string;
}

export interface OntGuideSection {
  id: string;
  heading: string;
  summary: string;
  steps: OntGuideStep[];
  uiMock: {
    browserTitle: string;
    sidebarItems: string[];
    activeSidebarItem: string;
    panelTitle: string;
    fields: Array<{ label: string; exampleValue: string; highlight?: boolean }>;
    actionButtons: string[];
  };
}

export interface OntFaqItem {
  question: string;
  answer: string;
}

export interface OntInternalLink {
  label: string;
  href: string;
  description: string;
}

export interface OntTutorialGuide {
  id: string;
  slug: 'tutorial-setting-ont-dasan' | 'tutorial-setting-ont-huawei' | 'tutorial-setting-ont-zte';
  brand: 'Dasan' | 'Huawei' | 'ZTE';
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  heroBadge: string;
  heroSubtitle: string;
  summary: string;
  gatewayIp: string;
  defaultUsername: string;
  defaultPassword: string;
  credentialNote: string;
  supportedBands: string;
  maxClientRange: string;
  readTimeMinutes: number;
  publishedDate: string;
  updatedDate: string;
  sections: OntGuideSection[];
  fieldTips: string[];
  relatedLinks: OntInternalLink[];
  faqItems: OntFaqItem[];
}

export type VideoTutorialCategory =
  | 'Troubleshoot & Jaringan'
  | 'Setting Modem ONT'
  | 'Billing & Pembayaran'
  | 'Layanan & Edukasi';

export interface VideoTutorialItem {
  id: string;
  youtubeId: string;
  title: string;
  originalRefTitle: string;
  category: VideoTutorialCategory;
  publishedLabel: string;
  publishedIso: string;
  durationHint: string;
  summary: string;
}

export const ONT_TUTORIAL_GUIDES: OntTutorialGuide[] = [
  {
    id: 'ont-dasan',
    slug: 'tutorial-setting-ont-dasan',
    brand: 'Dasan',
    shortTitle: 'Setting ONT Dasan',
    title: 'Panduan Setting Modem ONT Dasan: Ubah SSID, Password WiFi & Batas Perangkat',
    metaTitle: 'Tutorial Setting ONT Dasan: Ganti WiFi & Batas User',
    metaDescription:
      'Cara login modem ONT Dasan lewat 192.168.55.1 untuk mengganti nama WiFi (SSID), sandi WPA-PSK, mengatur Station Number maks. 32 user, & cek perangkat aktif.',
    targetKeyword: 'tutorial setting ont dasan',
    secondaryKeywords: [
      'ganti password wifi ont dasan',
      'login 192.168.55.1 oxygen',
      'batasi perangkat wifi dasan',
    ],
    heroBadge: 'Panduan Modem Dasan • 192.168.55.1',
    heroSubtitle:
      'Langkah praktis mengelola SSID 2.4 GHz & 5 GHz, memperbarui password WPA-PSK, hingga mengontrol kuota perangkat aktif pada router fiber ONT Dasan.',
    summary:
      'Atur nama jaringan (SSID), kata sandi WPA-PSK, batasi hingga 32 perangkat lewat Station Number, dan pantau user aktif pada modem Dasan Oxygen.id.',
    gatewayIp: '192.168.55.1',
    defaultUsername: 'admin',
    defaultPassword: 'oxygen',
    credentialNote:
      'Gunakan IP gateway 192.168.55.1 saat terhubung ke WiFi atau LAN modem Dasan. Bila sandi default tidak diterima, cek stiker di bagian bawah unit atau hubungi dukungan teknis.',
    supportedBands: 'Dual Band (2.4 GHz & 5 GHz)',
    maxClientRange: '0 (tanpa batas) atau 1–32 user',
    readTimeMinutes: 5,
    publishedDate: '2026-12-22',
    updatedDate: '2026-12-22',
    sections: [
      {
        id: 'dasan-ganti-ssid',
        heading: '1. Mengubah Nama Jaringan WiFi (SSID) 2.4 GHz & 5 GHz',
        summary:
          'Memisahkan penamaan pita 2.4 GHz dan 5 GHz membantu ponsel maupun laptop kerja langsung memilih jalur tercepat saat berada di dekat router.',
        uiMock: {
          browserTitle: 'http://192.168.55.1 — Dasan ONT Web Admin',
          sidebarItems: ['Status', 'Network', 'Wi-Fi Setup', 'Security', 'Management'],
          activeSidebarItem: 'Wi-Fi Setup → WiFi 2.4GHz / 5GHz Settings',
          panelTitle: 'Wireless LAN SSID Configuration',
          fields: [
            { label: 'Frequency Band', exampleValue: 'WiFi 5GHz Settings (atau 2.4GHz)' },
            { label: 'SSID Name', exampleValue: 'Keluarga_5GHz', highlight: true },
            { label: 'Broadcast SSID', exampleValue: 'Enable' },
          ],
          actionButtons: ['Apply', 'Save/Reboot'],
        },
        steps: [
          {
            title: 'Masuk ke Panel Web Modem Dasan',
            description:
              'Sambungkan ponsel atau laptop ke WiFi router Dasan, buka peramban, lalu ketik alamat gateway 192.168.55.1. Masukkan username admin dan password oxygen untuk membuka dashboard.',
            menuPath: 'Browser → http://192.168.55.1',
            fieldToEdit: 'Username & Password',
            recommendedValue: 'admin / oxygen',
          },
          {
            title: 'Buka Pengaturan Frekuensi 2.4 GHz atau 5 GHz',
            description:
              'Di bilah menu sebelah kiri, klik Wi-Fi Setup kemudian tentukan frekuensi yang ingin diubah: WiFi 2.4GHz Settings (jangkauan jauh menembus tembok) atau WiFi 5GHz Settings (throughput tinggi & minim interferensi).',
            menuPath: 'Wi-Fi Setup → WiFi 2.4GHz Settings / WiFi 5GHz Settings',
            fieldToEdit: 'SSID',
            recommendedValue: 'Contoh: RumahSehat_5G (bedakan akhiran 2.4G & 5G)',
          },
          {
            title: 'Terapkan Perubahan dan Simpan Permanen',
            description:
              'Setelah mengganti kolom SSID, klik tombol Apply terlebih dahulu agar konfigurasi aktif, lalu tekan Save/Reboot supaya nama WiFi baru tidak kembali ke pengaturan lama saat listrik padam.',
            menuPath: 'Halaman Wi-Fi Settings',
            fieldToEdit: 'Konfirmasi Pengaturan',
            recommendedValue: 'Klik Apply → Save/Reboot',
            cautionNote:
              'Koneksi perangkat Anda akan terputus sebentar setelah Apply; sambungkan ulang ke nama SSID baru.',
          },
        ],
      },
      {
        id: 'dasan-ganti-password',
        heading: '2. Memperbarui Kata Sandi WiFi (WPA-PSK)',
        summary:
          'Ganti sandi WiFi minimal setiap 3–6 bulan memakai kombinasi huruf besar, huruf kecil, dan angka agar bandwidth rumah tidak dipakai pihak luar.',
        uiMock: {
          browserTitle: 'http://192.168.55.1 — Keamanan WiFi Dasan',
          sidebarItems: ['Status', 'Wi-Fi Setup', 'Security', 'Management'],
          activeSidebarItem: 'Wi-Fi Setup → Encryption / WPA-PSK',
          panelTitle: 'WLAN Security Credentials',
          fields: [
            { label: 'Security Mode', exampleValue: 'WPA2-PSK / WPA-PSK' },
            { label: 'Pre-Shared Key (WPA-PSK)', exampleValue: 'KopiPagi#2027', highlight: true },
            { label: 'Minimal Karakter', exampleValue: '8 s/d 63 karakter' },
          ],
          actionButtons: ['Apply', 'Save/Reboot'],
        },
        steps: [
          {
            title: 'Akses Menu Wi-Fi Setup Band Terpilih',
            description:
              'Login ulang ke 192.168.55.1 bila sesi terputus, kemudian masuk ke menu Wi-Fi Setup dan pilih pita 2.4GHz atau 5GHz yang kata sandinya akan diperbarui.',
            menuPath: 'Wi-Fi Setup → WiFi 2.4GHz / 5GHz Settings',
            fieldToEdit: 'Login Sesi Admin',
            recommendedValue: 'admin / oxygen',
          },
          {
            title: 'Isi Sandi Baru di Kolom WPA-PSK',
            description:
              'Gulir ke bagian keamanan enkripsi lalu ketik sandi baru pada kolom WPA-PSK (wajib minimal 8 karakter dan hindari tanggal lahir atau nomor rumah yang mudah ditebak).',
            menuPath: 'Wi-Fi Setup → Security',
            fieldToEdit: 'WPA-PSK',
            recommendedValue: 'Minimal 8–12 karakter kombinasi huruf & angka',
          },
          {
            title: 'Klik Apply dan Lanjutkan Save/Reboot',
            description:
              'Tekan Apply untuk menyimpan perubahan sementara, lalu klik Save/Reboot agar sandi tersimpan permanen di memori router. Hubungkan kembali Smart TV, ponsel, dan laptop memakai kata sandi baru.',
            menuPath: 'Tombol Aksi Bawah Halaman',
            fieldToEdit: 'Simpan Permanen',
            recommendedValue: 'Apply → Save/Reboot',
          },
        ],
      },
      {
        id: 'dasan-batasi-perangkat',
        heading: '3. Membatasi Jumlah Perangkat Terhubung (Station Number)',
        summary:
          'Untuk menjaga kestabilan ping meeting maupun streaming 4K, Anda bisa mengunci kapasitas maksimal perangkat yang diizinkan mengakses tiap pita WiFi.',
        uiMock: {
          browserTitle: 'http://192.168.55.1 — Pembatasan Klien Dasan',
          sidebarItems: ['Status', 'Wi-Fi Setup', 'QoS', 'Management'],
          activeSidebarItem: 'Wi-Fi Setup → Station Number',
          panelTitle: 'Access Client Quota',
          fields: [
            { label: 'Band Target', exampleValue: 'WiFi 2.4GHz & 5GHz' },
            { label: 'Station Number', exampleValue: '12 (maks. 32, 0 = bebas)', highlight: true },
          ],
          actionButtons: ['Apply', 'Save/Reboot'],
        },
        steps: [
          {
            title: 'Buka Pengaturan WiFi Sesuai Pita Frekuensi',
            description:
              'Masuk ke 192.168.55.1 (admin / oxygen), pilih Wi-Fi Setup, dan tentukan apakah pembatasan ingin diterapkan pada WiFi 2.4GHz Settings, WiFi 5GHz Settings, atau keduanya.',
            menuPath: 'Wi-Fi Setup → WiFi 2.4GHz / 5GHz Settings',
            fieldToEdit: 'Band Frekuensi',
            recommendedValue: 'Atur masing-masing pada 2.4 GHz dan 5 GHz',
          },
          {
            title: 'Masukkan Angka Kuota di Kolom Station Number',
            description:
              'Cari kolom Station Number. Angka 0 menandakan tanpa pembatasan, sedangkan pengisian angka 1 hingga 32 membatasi maksimal perangkat yang dapat tersambung bersamaan.',
            menuPath: 'Wi-Fi Setup → Station Number',
            fieldToEdit: 'Station Number',
            recommendedValue: 'Isi 1–32 (atau 0 untuk nonaktifkan batas)',
          },
          {
            title: 'Simpan Lewat Apply & Save/Reboot',
            description:
              'Setelah menetapkan angka kuota sesuai jumlah gadget penghuni rumah, klik Apply lalu tekan Save/Reboot untuk mengaktifkan batasan secara permanen.',
            menuPath: 'Tombol Aksi Bawah Halaman',
            fieldToEdit: 'Aktifkan Kuota',
            recommendedValue: 'Apply → Save/Reboot',
          },
        ],
      },
      {
        id: 'dasan-cek-perangkat',
        heading: '4. Melihat Daftar Perangkat yang Sedang Terkoneksi',
        summary:
          'Pantau secara berkala daftar klien aktif untuk mendeteksi jika ada perangkat asing yang ikut terhubung atau menyedot bandwidth.',
        uiMock: {
          browserTitle: 'http://192.168.55.1 — Monitor Klien Aktif',
          sidebarItems: ['Status', 'Wi-Fi Setup', 'Security', 'Management'],
          activeSidebarItem: 'Status → Current Wireless Users',
          panelTitle: 'Current Wireless Users Table',
          fields: [
            { label: 'Client 1 (5 GHz)', exampleValue: 'Laptop-Kerja (RSSI -52 dBm)', highlight: true },
            { label: 'Client 2 (2.4 GHz)', exampleValue: 'SmartTV-RuangTamu (RSSI -61 dBm)' },
          ],
          actionButtons: ['Refresh Table'],
        },
        steps: [
          {
            title: 'Masuk ke Menu Status di Dashboard Dasan',
            description:
              'Dari halaman admin 192.168.55.1, klik kategori Status di menu navigasi utama tanpa perlu masuk ke pengaturan keamanan WiFi.',
            menuPath: 'Menu Utama → Status',
            fieldToEdit: 'Navigasi Monitoring',
            recommendedValue: 'Buka tab Status',
          },
          {
            title: 'Pilih Submenu Current Wireless Users',
            description:
              'Klik Current Wireless Users untuk menampilkan tabel alamat MAC, pita frekuensi, serta kualitas sinyal perangkat yang sedang online lewat WiFi. Bila ada MAC address mencurigakan, segera ganti WPA-PSK di langkah sebelumnya.',
            menuPath: 'Status → Current Wireless Users',
            fieldToEdit: 'Daftar MAC & Klien Aktif',
            recommendedValue: 'Audit rutin minimal sebulan sekali',
          },
        ],
      },
    ],
    fieldTips: [
      'Pada modem Dasan, tombol Apply hanya menguji perubahan sementara — jangan lupa menekan Save/Reboot agar setting tidak hilang setelah mati lampu.',
      'Jangan menekan tombol lubang jarum Reset fisik di belakang bodi ONT; tindakan ini akan menghapus profil otentikasi serat optik (PPPoE/VLAN) sehingga koneksi terputus.',
      'Jika perangkat kerja sering bergerak antar ruangan dan terasa lambat, pisahkan nama SSID 2.4 GHz dan 5 GHz supaya Anda bisa memilih 5 GHz secara sadar.',
    ],
    relatedLinks: [
      {
        label: 'Hitung Kebutuhan Bandwidth via Kalkulator WiFi',
        href: '/kalkulator-wifi',
        description: 'Simulasikan jumlah perangkat & angka Station Number ideal di rumah Anda.',
      },
      {
        label: 'Lihat Daftar Paket WiFi Unlimited Oxygen.id',
        href: '/paket',
        description: 'Bandingkan paket Stream 75–400 Mbps & Promo Nataru Oxylite.',
      },
      {
        label: 'FAQ Pemasangan & Ketentuan Perangkat ONT',
        href: '/faq-pemasangan',
        description: 'Pahami hak peminjaman modem ONT & penanganan gangguan fisik.',
      },
    ],
    faqItems: [
      {
        question: 'Kenapa alamat 192.168.55.1 tidak bisa dibuka dari HP saya?',
        answer:
          'Pastikan HP tidak memakai paket data seluler atau VPN aktif dan sudah terhubung langsung ke WiFi modem Dasan. Bila tetap gagal, cek Default Gateway pada detail WiFi di HP atau hubungi tim teknis via Live Chat.',
      },
      {
        question: 'Berapa batas maksimal Station Number di ONT Dasan?',
        answer:
          'Kolom Station Number dapat diisi angka 1 sampai 32 perangkat per pita frekuensi. Mengisi nilai 0 menandakan pembatasan dinonaktifkan.',
      },
      {
        question: 'Apakah setting SSID 2.4 GHz otomatis ikut mengubah yang 5 GHz?',
        answer:
          'Tidak. Pada modem Dasan, menu WiFi 2.4GHz Settings dan WiFi 5GHz Settings terpisah, sehingga Anda perlu mengubah nama maupun kata sandi pada kedua menu tersebut bila menggunakan mode Dual Band.',
      },
    ],
  },
  {
    id: 'ont-huawei',
    slug: 'tutorial-setting-ont-huawei',
    brand: 'Huawei',
    shortTitle: 'Setting ONT Huawei',
    title: 'Panduan Setting Modem ONT Huawei: Ganti SSID, Sandi & Batasi Perangkat',
    metaTitle: 'Tutorial Setting ONT Huawei: Ubah WiFi & Cek User Aktif',
    metaDescription:
      'Cara login ONT Huawei di 192.168.100.1 untuk mengganti SSID, password WPA PreSharedKey 2.4 GHz/5 GHz, batas 1–32 user, & cek perangkat terhubung.',
    targetKeyword: 'tutorial setting ont huawei',
    secondaryKeywords: [
      'ganti password wifi huawei 192.168.100.1',
      'setting wifi huawei oxygen',
      'cek perangkat terhubung ont huawei',
    ],
    heroBadge: 'Panduan Modem Huawei • 192.168.100.1',
    heroSubtitle:
      'Panduan cepat masuk ke antarmuka web ONT Huawei EchoLife untuk mengubah nama WiFi, memperbarui password enkripsi, dan mengaudit perangkat terkoneksi.',
    summary:
      'Akses 192.168.100.1 (username user / password user) untuk mengubah SSID & WPA PreSharedKey, mengunci jumlah perangkat (1–32), serta mengecek perangkat aktif.',
    gatewayIp: '192.168.100.1',
    defaultUsername: 'user',
    defaultPassword: 'user (atau stiker bawah modem)',
    credentialNote:
      'Pada beberapa batch firmware ONT Huawei terbaru, username dan kata sandi unik dicetak langsung pada stiker label di bagian bawah atau belakang unit.',
    supportedBands: 'Single / Dual Band (2.4 GHz & 5 GHz)',
    maxClientRange: '1–32 perangkat per SSID',
    readTimeMinutes: 4,
    publishedDate: '2026-12-22',
    updatedDate: '2026-12-22',
    sections: [
      {
        id: 'huawei-ganti-ssid-password',
        heading: '1. Mengganti Nama WiFi (SSID) dan Password di ONT Huawei',
        summary:
          'Di antarmuka Huawei, pengaturan nama WiFi dan WPA PreSharedKey berada dalam satu halaman yang sama sehingga bisa diperbarui sekaligus.',
        uiMock: {
          browserTitle: 'http://192.168.100.1 — Huawei ONT Configuration',
          sidebarItems: ['System Info', 'Status', 'Advanced', 'Maintenance'],
          activeSidebarItem: 'Advanced → Wlan → 2.4GHz / 5GHz Basic Network',
          panelTitle: 'WLAN Basic Network Settings',
          fields: [
            { label: 'Network Band', exampleValue: '5GHz Basic Network / 2.4GHz' },
            { label: 'SSID Name', exampleValue: 'RumahNyaman_5G', highlight: true },
            { label: 'WPA PreSharedKey', exampleValue: 'SantaiSore#88', highlight: true },
          ],
          actionButtons: ['Apply'],
        },
        steps: [
          {
            title: 'Buka 192.168.100.1 dan Login Akun User',
            description:
              'Pastikan laptop atau ponsel Anda sudah tersambung ke WiFi ONT Huawei. Ketik 192.168.100.1 di browser, lalu login memakai username user dan password user. Bila ditolak, periksa stiker informasi login di bawah bodi modem.',
            menuPath: 'Browser → http://192.168.100.1',
            fieldToEdit: 'Account & Password',
            recommendedValue: 'user / user (atau cek stiker bawah modem)',
          },
          {
            title: 'Masuk Menu Advanced → Wlan lalu Pilih Frekuensi',
            description:
              'Di panel menu atas atau kiri, buka tab Advanced → Wlan, lalu pilih 2.4GHz Basic Network (jangkauan luas) atau 5GHz Basic Network (kecepatan tinggi dekat modem).',
            menuPath: 'Advanced → Wlan → 2.4GHz Basic Network / 5GHz Basic Network',
            fieldToEdit: 'Tab Frekuensi',
            recommendedValue: 'Sesuaikan kedua band agar sinkron keamanannya',
          },
          {
            title: 'Perbarui SSID & WPA PreSharedKey lalu Klik Apply',
            description:
              'Ubah nama WiFi di baris SSID Name dan ketik kata sandi baru minimal 8 karakter di kolom WPA PreSharedKey. Tekan Apply dan sambungkan kembali seluruh gadget Anda menggunakan nama serta sandi terbaru.',
            menuPath: 'Halaman Basic Network Settings',
            fieldToEdit: 'SSID & WPA PreSharedKey',
            recommendedValue: 'Sandi min. 8 karakter kombinasi huruf + angka',
          },
        ],
      },
      {
        id: 'huawei-batasi-perangkat',
        heading: '2. Mengatur Batas Perangkat Tersambung (Associated Devices)',
        summary:
          'Mencegah koneksi penuh akibat terlalu banyak gadget tamu atau perangkat tidak dikenal tersambung bersamaan.',
        uiMock: {
          browserTitle: 'http://192.168.100.1 — Limit Klien Huawei',
          sidebarItems: ['Status', 'Advanced → Wlan', 'Security', 'Diagnostics'],
          activeSidebarItem: 'Advanced → Wlan → Number Of Associated Devices',
          panelTitle: 'Device Limit Control',
          fields: [
            { label: 'Pita Frekuensi', exampleValue: '2.4GHz Basic Network' },
            { label: 'Number Of Associated Devices', exampleValue: '15 (isi 1–32)', highlight: true },
          ],
          actionButtons: ['Apply'],
        },
        steps: [
          {
            title: 'Akses Menu Wlan Band yang Ingin Dibatasi',
            description:
              'Login ke 192.168.100.1, kemudian arahkan ke Advanced → Wlan → 2.4GHz Basic Network atau 5GHz Basic Network sesuai SSID yang paling ramai dipakai.',
            menuPath: 'Advanced → Wlan → 2.4GHz / 5GHz Basic Network',
            fieldToEdit: 'Target SSID',
            recommendedValue: 'Pilih pita yang ingin dikunci kuotanya',
          },
          {
            title: 'Ubah Angka Number Of Associated Devices',
            description:
              'Isi kolom Number Of Associated Devices dengan angka antara 1 hingga 32 sesuai total HP, laptop, TV, dan CCTV di pita tersebut, lalu klik Apply untuk langsung menerapkan pembatasan.',
            menuPath: 'Basic Network Settings',
            fieldToEdit: 'Number Of Associated Devices',
            recommendedValue: '1–32 perangkat → klik Apply',
          },
        ],
      },
      {
        id: 'huawei-cek-perangkat',
        heading: '3. Melihat Daftar Perangkat Aktif di ONT Huawei',
        summary:
          'Verifikasi dengan cepat gadget mana saja yang sedang mendapatkan alamat IP dari router Huawei.',
        uiMock: {
          browserTitle: 'http://192.168.100.1 — Status Klien Huawei',
          sidebarItems: ['System Info', 'Status', 'Advanced', 'Maintenance'],
          activeSidebarItem: 'Status → User Device Information',
          panelTitle: 'Connected LAN & WLAN Devices',
          fields: [
            { label: 'Device 1', exampleValue: 'MacBook-Pro (Online • 5 GHz)', highlight: true },
            { label: 'Device 2', exampleValue: 'Galaxy-S24 (Online • 5 GHz)' },
          ],
          actionButtons: ['Refresh'],
        },
        steps: [
          {
            title: 'Buka Tab Status → User Device Information',
            description:
              'Setelah login ke 192.168.100.1, klik tab Status lalu pilih submenu User Device Information. Daftar perangkat yang terhubung via kabel LAN maupun WiFi beserta status koneksinya akan tampil di layar.',
            menuPath: 'Status → User Device Information',
            fieldToEdit: 'Tabel Perangkat Online',
            recommendedValue: 'Cek kesesuaian nama host & MAC perangkat keluarga',
          },
        ],
      },
    ],
    fieldTips: [
      'Di modem Huawei, jangan ubah pengaturan WAN Configuration atau TR-069 karena dapat memutus jalur provisioning ke pusat jaringan Oxygen.id.',
      'Jika Anda menggunakan fitur Guest WiFi terpisah pada router tambahan, jaga batas perangkat pada pita 2.4 GHz agar Smart Home tidak terdepak saat rumah ramai tamu.',
      'Bila terjadi perubahan sandi admin akibat reset tidak disengaja, periksa kembali stiker bagian bawah ONT atau hubungi Live Chat / WhatsApp Yovi Oxygen di 0817 9088 885.',
    ],
    relatedLinks: [
      {
        label: 'Simulasi Beban Perangkat di Kalkulator WiFi',
        href: '/kalkulator-wifi',
        description: 'Hitung kapasitas Mbps yang aman untuk seluruh gadget online sekaligus.',
      },
      {
        label: 'Panduan Pembayaran Resmi OxygenWiFi.id',
        href: '/bantuan/cara-bayar',
        description: 'Cek kanal VA Bank, QRIS, E-Wallet, dan Gerai Ritel resmi.',
      },
      {
        label: 'Artikel: Pisahkan Guest WiFi Saat Rumah Ramai',
        href: '/hot-news/cara-pisahkan-guest-wifi-aman-saat-ramai-tamu-2027',
        description: 'Tips keamanan jaringan utama saat banyak tamu berkunjung.',
      },
    ],
    faqItems: [
      {
        question: 'Bagaimana jika username user dan password user ditolak saat login 192.168.100.1?',
        answer:
          'Beberapa unit Huawei keluaran terbaru memakai kata sandi unik pabrik yang tercetak pada stiker di bagian bawah modem (label Password atau Admin/User Password). Jika label pudar, hubungi tim teknis resmi melalui Live Chat.',
      },
      {
        question: 'Setelah klik Apply, apakah modem Huawei harus dimatikan manual?',
        answer:
          'Tidak perlu. Pengaturan WiFi baru langsung diterapkan dalam beberapa detik setelah Apply ditekan; Anda hanya perlu menghubungkan ulang perangkat ke WiFi dengan nama atau password baru.',
      },
      {
        question: 'Apakah pembatasan 32 perangkat berlaku gabungan 2.4 GHz dan 5 GHz?',
        answer:
          'Angka Number Of Associated Devices diatur per pita frekuensi/SSID. Misalnya jika Anda mengisi 15 di 2.4 GHz dan 15 di 5 GHz, masing-masing pita menampung maksimal 15 perangkat.',
      },
    ],
  },
  {
    id: 'ont-zte',
    slug: 'tutorial-setting-ont-zte',
    brand: 'ZTE',
    shortTitle: 'Setting ONT ZTE',
    title: 'Panduan Setting Modem ONT ZTE (Single Band & Dual Band): SSID, Password & Max Client',
    metaTitle: 'Tutorial Setting ONT ZTE: Single & Dual Band 2.4G/5G',
    metaDescription:
      'Cara setting ONT ZTE via 192.168.1.1 (user/user) untuk varian Single Band & Dual Band: ubah SSID1/SSID5, WPA Passphrase, Maximum Client 1–32, & cek user.',
    targetKeyword: 'tutorial setting ont zte',
    secondaryKeywords: [
      'cara ganti password wifi zte 192.168.1.1',
      'setting dual band ont zte ssid1 ssid5',
      'pembatasan maximum client zte',
    ],
    heroBadge: 'Panduan Modem ZTE • 192.168.1.1',
    heroSubtitle:
      'Lengkap untuk ONT ZTE Single Band (2.4 GHz) maupun Dual Band (SSID1 2.4 GHz & SSID5 5 GHz): ubah nama WiFi, WPA Passphrase, dan Maximum Client.',
    summary:
      'Panduan terpisah untuk firmware ZTE Single Band dan Dual Band lewat 192.168.1.1 (user/user): ubah SSID, WPA Passphrase, Maximum Client 1–32, dan Associated Devices.',
    gatewayIp: '192.168.1.1',
    defaultUsername: 'user',
    defaultPassword: 'user',
    credentialNote:
      'Masuk melalui browser ke 192.168.1.1 menggunakan username user dan password user saat perangkat terkoneksi ke jaringan modem ZTE.',
    supportedBands: 'Varian Single Band (2.4 GHz) & Dual Band (SSID1 2.4G + SSID5 5G)',
    maxClientRange: '1–32 klien per SSID aktif',
    readTimeMinutes: 5,
    publishedDate: '2026-12-22',
    updatedDate: '2026-12-22',
    sections: [
      {
        id: 'zte-single-band',
        heading: '1. Mengubah SSID & Password pada ZTE Single Band (2.4 GHz)',
        summary:
          'Pada varian ZTE Single Band, ubah nama WiFi dan password secara berurutan di submenu yang terpisah agar perubahan tidak bentrok.',
        uiMock: {
          browserTitle: 'http://192.168.1.1 — ZTE Single Band Web UI',
          sidebarItems: ['Status', 'Network → Wlan', 'Security', 'Application'],
          activeSidebarItem: 'Network → Wlan → SSID Settings & Security',
          panelTitle: 'Single Band 2.4 GHz Config',
          fields: [
            { label: 'SSID Name (SSID Settings)', exampleValue: 'WiFiRumah_ZTE', highlight: true },
            { label: 'WPA Passphrase (Security)', exampleValue: 'AmanSelalu#26', highlight: true },
          ],
          actionButtons: ['Submit'],
        },
        steps: [
          {
            title: 'Login ke 192.168.1.1 dan Ganti SSID Terlebih Dahulu',
            description:
              'Masuk ke 192.168.1.1 (user / user), buka Network → Wlan → SSID Settings, ubah kolom SSID name sesuai keinginan, lalu klik Submit. WiFi akan memutus koneksi sementara.',
            menuPath: 'Network → Wlan → SSID Settings',
            fieldToEdit: 'SSID name',
            recommendedValue: 'Klik Submit → sambung ulang ke nama WiFi baru pakai sandi LAMA',
            cautionNote:
              'Wajib sambungkan dulu ke nama WiFi baru dengan password lama sebelum lanjut mengganti password.',
          },
          {
            title: 'Login Kembali untuk Memperbarui WPA Passphrase',
            description:
              'Setelah tersambung ke SSID baru, buka lagi 192.168.1.1 (user / user), pilih Network → Wlan → Security, isi kolom WPA Passphrase minimal 8 karakter yang kuat, lalu tekan Submit.',
            menuPath: 'Network → Wlan → Security',
            fieldToEdit: 'WPA Passphrase',
            recommendedValue: 'Min. 8 karakter → klik Submit → reconnect pakai sandi BARU',
          },
        ],
      },
      {
        id: 'zte-dual-band',
        heading: '2. Mengubah SSID & Password pada ZTE Dual Band (2.4 GHz & 5 GHz)',
        summary:
          'Pada ONT ZTE Dual Band terbaru, Anda bisa mengedit nama sekaligus sandi langsung per indeks SSID aktif: SSID1 (2.4 GHz) dan SSID5 (5 GHz).',
        uiMock: {
          browserTitle: 'http://192.168.1.1 — ZTE Dual Band Web UI',
          sidebarItems: ['Home', 'Internet', 'Local Network', 'Management'],
          activeSidebarItem: 'Local Network → Wlan → WLAN Basic → WLAN SSID Configuration',
          panelTitle: 'Dual Band SSID1 (2.4G) & SSID5 (5G)',
          fields: [
            { label: 'Active Index', exampleValue: 'SSID1 (2.4GHz) / SSID5 (5GHz) [ON]' },
            { label: 'SSID Name', exampleValue: 'OxygenHome_5G', highlight: true },
            { label: 'WPA Passphrase', exampleValue: 'KencangTerus#27', highlight: true },
          ],
          actionButtons: ['Apply'],
        },
        steps: [
          {
            title: 'Buka Menu Local Network → Wlan → WLAN Basic',
            description:
              'Login ke 192.168.1.1 (user / user), kemudian masuk ke tab Local Network → Wlan → WLAN Basic dan buka bagian WLAN SSID Configuration.',
            menuPath: 'Local Network → Wlan → WLAN Basic → WLAN SSID Configuration',
            fieldToEdit: 'Pilih Indeks SSID Aktif',
            recommendedValue: 'Pilih SSID yang statusnya ON (Active)',
          },
          {
            title: 'Atur SSID1 (2.4 GHz) dan SSID5 (5 GHz)',
            description:
              'Klik SSID1 untuk menyetel jaringan 2.4 GHz atau SSID5 untuk frekuensi 5 GHz. Ubah kolom SSID name dan WPA Passphrase (minimal 8 karakter), lalu tekan Apply.',
            menuPath: 'WLAN SSID Configuration → SSID1 / SSID5',
            fieldToEdit: 'SSID name & WPA Passphrase',
            recommendedValue: 'Klik Apply di tiap pita yang diedit',
          },
        ],
      },
      {
        id: 'zte-batasi-dan-cek-user',
        heading: '3. Membatasi Jumlah Klien (Maximum Client) & Cek User Aktif',
        summary:
          'Kunci kuota perangkat hingga maksimal 32 klien per SSID dan pantau perangkat yang sedang online dari menu Associated Devices.',
        uiMock: {
          browserTitle: 'http://192.168.1.1 — Maximum Client & Monitoring',
          sidebarItems: ['Local Network', 'WLAN Basic', 'Network → Wlan'],
          activeSidebarItem: 'WLAN SSID Config (Maximum Client) & Associated Devices',
          panelTitle: 'Kapasitas & Daftar Klien ZTE',
          fields: [
            { label: 'Maximum Client (SSID1 / SSID5)', exampleValue: '16 (isi 1–32)', highlight: true },
            { label: 'Associated Devices', exampleValue: 'IP, MAC & Sinyal Perangkat Online' },
          ],
          actionButtons: ['Apply'],
        },
        steps: [
          {
            title: 'Tetapkan Angka Maximum Client (1–32)',
            description:
              'Pada halaman Local Network → Wlan → WLAN Basic → WLAN SSID Configuration, buka SSID1 (2.4 GHz) atau SSID5 (5 GHz) yang berstatus ON, ubah nilai kolom Maximum Client menjadi angka antara 1 sampai 32, lalu tekan Apply.',
            menuPath: 'WLAN SSID Configuration → SSID1 / SSID5',
            fieldToEdit: 'Maximum Client',
            recommendedValue: 'Angka 1–32 sesuai jumlah perangkat di pita tersebut',
          },
          {
            title: 'Lihat Daftar Klien di Menu Associated Devices',
            description:
              'Untuk mengaudit siapa saja yang sedang memakai WiFi rumah Anda, buka Network → Wlan → Associated Devices. Daftar alamat MAC serta status perangkat yang tersambung akan langsung terlihat.',
            menuPath: 'Network → Wlan → Associated Devices',
            fieldToEdit: 'Monitoring Perangkat Online',
            recommendedValue: 'Cocokkan perangkat dengan daftar gadget keluarga',
          },
        ],
      },
    ],
    fieldTips: [
      'Di ZTE Single Band, ubah nama SSID dulu (Submit), reconnect pakai sandi lama, barulah ubah WPA Passphrase (Submit) supaya Anda tidak terkunci saat proses simpan.',
      'Pada ZTE Dual Band, umumnya SSID1 adalah 2.4 GHz dan SSID5 adalah 5 GHz — jangan salah mengedit SSID2/SSID3 yang dalam status nonaktif (OFF).',
      'Tinggal di apartemen atau kost? Pastikan frekuensi 5 GHz diprioritaskan untuk laptop kerja dan streaming karena kanal 2.4 GHz di gedung bertingkat sering padat oleh tetangga unit.',
    ],
    relatedLinks: [
      {
        label: 'Paket WiFi Apartemen Prabayar Tanpa Kontrak 1 Tahun',
        href: '/apartemen-prabayar',
        description: 'Solusi internet unit apartemen mulai Rp 297rb/bulan bebas FUP.',
      },
      {
        label: 'Cek Tarif Paket Rumah & Promo Nataru 2026',
        href: '/paket',
        description: 'Bandingkan kecepatan 10–400 Mbps tanpa batasan kuota.',
      },
      {
        label: 'Artikel: Tips Sinyal WiFi di Rumah 2 Lantai',
        href: '/hot-news/cara-optimalkan-sinyal-wifi-rumah-2-lantai',
        description: 'Strategi penempatan router & pemanfaatan band 5 GHz.',
      },
    ],
    faqItems: [
      {
        question: 'Kenapa tampilan menu di ZTE saya berbeda dengan panduan Dual Band?',
        answer:
          'Oxygen.id menggunakan lebih dari satu seri ONT ZTE. Apabila menu di kiri langsung menampilkan Network → Wlan → SSID Settings (tanpa Local Network → WLAN Basic), artinya modem Anda memakai antarmuka ZTE Single Band 2.4 GHz.',
      },
      {
        question: 'Apa arti SSID1 dan SSID5 pada menu WLAN SSID Configuration ZTE?',
        answer:
          'Pada router ZTE Dual Band, indeks SSID1 mewakili jaringan WiFi 2.4 GHz sedangkan SSID5 mewakili jaringan WiFi 5 GHz. Pastikan Anda hanya mengubah SSID yang berstatus aktif (ON).',
      },
      {
        question: 'Apakah Maximum Client di ONT ZTE bisa diset ke angka lebih dari 32?',
        answer:
          'Rentang aman yang direkomendasikan untuk stabilitas per radio SSID pada antarmuka ZTE adalah 1 hingga 32 klien. Jika total gadget Anda lebih banyak, bagi ke pita 2.4 GHz dan 5 GHz atau pertimbangkan akses poin tambahan.',
      },
    ],
  },
];

export const VIDEO_TUTORIALS: VideoTutorialItem[] = [
  {
    id: 'vid-01',
    youtubeId: 'v_GKX_AJlJ4',
    title: 'OXYCOOL: Langkah Awal Menuju Digitalisasi Masa Depan',
    originalRefTitle: 'OXYCOOL || Jadi Bagian Langkah Awal Menuju Digitalisasi Masa Depan',
    category: 'Layanan & Edukasi',
    publishedLabel: '3 Mei 2026',
    publishedIso: '2026-05-03',
    durationHint: 'Video Edukasi',
    summary:
      'Mengenal program OXYCOOL dan ekosistem konektivitas fiber optik Oxygen.id untuk mendukung aktivitas digital harian.',
  },
  {
    id: 'vid-02',
    youtubeId: '7DnNKo_LhBA',
    title: 'TechTalk #01: Mengenal Teknologi Internet of Things (IoT)',
    originalRefTitle: '#TECHTALK01 | Apasih itu IoT ??',
    category: 'Layanan & Edukasi',
    publishedLabel: '13 Apr 2026',
    publishedIso: '2026-04-13',
    durationHint: 'TechTalk',
    summary:
      'Penjelasan ringan cara kerja perangkat smart home (IoT) dan kebutuhan jaringan rumah agar lampu pintar, CCTV, serta sensor berjalan stabil.',
  },
  {
    id: 'vid-03',
    youtubeId: '7B8EWSpTGLw',
    title: 'Solusi Mengatasi Port LAN Modem Tidak Menyala atau Tidak Terdeteksi',
    originalRefTitle: 'Ini Solusi Jika Port LAN Tidak Menyala Atau LAN Tidak Berfungsi',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '29 Mar 2026',
    publishedIso: '2026-03-29',
    durationHint: 'Troubleshoot LAN',
    summary:
      'Langkah pengecekan kabel UTP/RJ45, perpindahan port LAN di belakang ONT, serta pengecekan driver adapter komputer sebelum menghubungi teknisi.',
  },
  {
    id: 'vid-04',
    youtubeId: 'P7VmnWjFESc',
    title: 'Lampu Indikator Power Modem Mati? Ini Cek Awalnya',
    originalRefTitle: 'Lampu Power Modem Tidak Menyala? Ini solusinya!',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '9 Feb 2026',
    publishedIso: '2026-02-09',
    durationHint: 'Troubleshoot Daya',
    summary:
      'Panduan memeriksa tombol ON/OFF di bodi modem, kesesuaian adaptor DC, dan kondisi stopkontak rumah saat lampu power ONT padam.',
  },
  {
    id: 'vid-05',
    youtubeId: 'sUYrd0ejcY8',
    title: 'Cara Mengatasi Remote Set Top Box (STB) TV Tidak Merespons',
    originalRefTitle: 'REMOTE STB NGAMBEK? GAK MAU GERAK?',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '23 Nov 2025',
    publishedIso: '2025-11-23',
    durationHint: 'Troubleshoot STB',
    summary:
      'Cek cepat baterai remote, tes sensor inframerah via kamera ponsel, dan langkah sinkronisasi ulang ke perangkat STB TV.',
  },
  {
    id: 'vid-06',
    youtubeId: '031zoPGMYYs',
    title: 'Tips Mengatasi Koneksi Melambat (Slow Connection) & No Internet Access',
    originalRefTitle: 'Tips & Trick Hadapi Slow Connection & No Internet Access',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '12 Okt 2025',
    publishedIso: '2025-10-12',
    durationHint: 'Troubleshoot Kecepatan',
    summary:
      'Urutan diagnosa mandiri mulai dari pengecekan jumlah perangkat aktif, pengujian kabel vs WiFi 5 GHz, hingga evaluasi status lampu ONT.',
  },
  {
    id: 'vid-07',
    youtubeId: 'TDqUvcO7bT4',
    title: 'Panduan Mengunduh Invoice Tagihan via Portal Selfcare',
    originalRefTitle: 'Cara Download Invoice di Webite Selfcare',
    category: 'Billing & Pembayaran',
    publishedLabel: '31 Agu 2025',
    publishedIso: '2025-08-31',
    durationHint: 'Panduan Billing',
    summary:
      'Langkah mengunduh rincian bukti tagihan bulanan resmi berbentuk PDF langsung melalui akun layanan pelanggan.',
  },
  {
    id: 'vid-08',
    youtubeId: 'yLbzlSWwutQ',
    title: 'Cara Membayar Tagihan Oxygen.id Melalui Alfa Group & Indomaret',
    originalRefTitle: 'Cara Bayar Oxygen.id via Alfa Group & Indomaret',
    category: 'Billing & Pembayaran',
    publishedLabel: '29 Jun 2025',
    publishedIso: '2025-06-29',
    durationHint: 'Panduan Bayar Ritel',
    summary:
      'Tutorial lengkap menyelesaikan tagihan bulanan menggunakan ID Pelanggan di kasir gerai ritel terdekat dengan cepat.',
  },
  {
    id: 'vid-09',
    youtubeId: '6-qlCV7THiI',
    title: 'Cara Tepat Melakukan Restart Modem Saat Koneksi Tersendat',
    originalRefTitle: 'Internet Rumah Mengalami Kendala? Restart Modem',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '20 Agu 2021',
    publishedIso: '2021-08-20',
    durationHint: 'Perawatan Modem',
    summary:
      'Prosedur aman mematikan dan menyalakan ulang ONT untuk menyegarkan sesi jaringan serta melepaskan cache perangkat yang menumpuk.',
  },
  {
    id: 'vid-10',
    youtubeId: '-kwED4vVXsA',
    title: 'Mengatasi Error Kode E7 pada Layanan IPTV Oxygen.id',
    originalRefTitle: 'Cara Mengatasi Error kode E7 pada IPTV Oxygen.id',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '26 Des 2018',
    publishedIso: '2018-12-26',
    durationHint: 'Troubleshoot IPTV',
    summary:
      'Penjelasan penyebab munculnya pesan E7 pada layar TV kabel dan langkah memastikan kabel LAN STB tersambung pada port yang sesuai.',
  },
  {
    id: 'vid-11',
    youtubeId: 'WjkT7gR0nOg',
    title: 'Cara Mengecek Kualitas Koneksi Internet Oxygen.id di Rumah',
    originalRefTitle: 'Cara Cek Koneksi Internet Oxygen.id',
    category: 'Troubleshoot & Jaringan',
    publishedLabel: '21 Des 2018',
    publishedIso: '2018-12-21',
    durationHint: 'Uji Koneksi',
    summary:
      'Panduan mengukur hasil kecepatan download, upload, dan ping secara akurat agar hasil pengujian tidak bias oleh keterbatasan perangkat.',
  },
  {
    id: 'vid-12',
    youtubeId: 'JDjEFr7feOE',
    title: 'Video Panduan Ganti Password WiFi Modem ONT Huawei',
    originalRefTitle: 'Cara ganti password Wifi ONT Huawei',
    category: 'Setting Modem ONT',
    publishedLabel: '13 Des 2018',
    publishedIso: '2018-12-13',
    durationHint: 'Setting Huawei',
    summary:
      'Visualisasi langkah masuk ke 192.168.100.1 pada modem Huawei untuk memperbarui kata sandi dan keamanan jaringan rumah.',
  },
  {
    id: 'vid-13',
    youtubeId: 'ubblsxPJhm8',
    title: 'Cara Restart Modem ONT Dasan & Huawei dengan Aman',
    originalRefTitle: 'Cara Restart ONT Dasan & Huawei',
    category: 'Setting Modem ONT',
    publishedLabel: '12 Des 2018',
    publishedIso: '2018-12-12',
    durationHint: 'Restart ONT',
    summary:
      'Perbedaan tombol power dan tombol reset pada ONT Dasan serta Huawei agar konfigurasi penting modem tetap utuh.',
  },
  {
    id: 'vid-14',
    youtubeId: 'kR7hfd_I-sU',
    title: 'Panduan Umum Cara Bayar Layanan Oxygen.id Home',
    originalRefTitle: 'Panduan Cara bayar Oxygen.id Home',
    category: 'Billing & Pembayaran',
    publishedLabel: '4 Okt 2017',
    publishedIso: '2017-10-04',
    durationHint: 'Panduan Pembayaran',
    summary:
      'Penjelasan jalur pembayaran tagihan menggunakan ID Pelanggan resmi melalui kanal perbankan dan ATM.',
  },
];

export const TIPS_HUB_FAQS: OntFaqItem[] = [
  {
    question: 'Bagaimana cara mengetahui merek dan IP login modem ONT di rumah saya?',
    answer:
      'Lihat merek serta stiker label di bagian bawah atau belakang bodi modem Anda. Umumnya Dasan memakai alamat 192.168.55.1 (admin/oxygen), Huawei memakai 192.168.100.1 (user/user atau sesuai stiker), dan ZTE memakai 192.168.1.1 (user/user).',
  },
  {
    question: 'Apakah aman menekan tombol jarum Reset kecil di belakang modem ONT?',
    answer:
      'Tidak disarankan tanpa arahan teknisi. Menekan tombol Reset fisik terlalu lama akan menghapus konfigurasi otentikasi VLAN/PPPoE perangkat sehingga internet tidak bisa tersambung sebelum disetting ulang oleh teknisi.',
  },
  {
    question: 'Mengapa koneksi internet tetap terasa lambat padahal SSID dan sandi sudah diganti?',
    answer:
      'Pastikan Anda tersambung ke pita 5 GHz saat berada di ruang yang sama dengan modem, periksa apakah ada lampu indikator LOS merah atau PON berkedip, dan uji kapasitas beban perangkat melalui halaman Kalkulator WiFi OxygenWiFi.id.',
  },
  {
    question: 'Jika gagal login ke modem atau butuh bantuan setting jarak jauh, ke mana harus menghubungi?',
    answer:
      'Anda dapat menekan tombol Live Chat di pojok kanan bawah atau menghubungi kontak resmi Yovi Oxygen di WhatsApp 0817 9088 885 dengan menyertakan ID Pelanggan serta foto stiker bagian bawah ONT.',
  },
];

export function getOntTutorialBySlug(slug: string): OntTutorialGuide | undefined {
  return ONT_TUTORIAL_GUIDES.find((guide) => guide.slug === slug);
}
