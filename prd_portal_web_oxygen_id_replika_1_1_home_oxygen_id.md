# Product Requirements Document (PRD): Portal Web ISP Residensial & Apartemen (Replika Identik `home.oxygen.id`)

## 1. Informasi Dokumen & Ringkasan Eksekutif

| Atribut | Detail Spesifikasi |
| :--- | :--- |
| **Nama Produk** | Portal Web Layanan Internet Rumah & Apartemen (Replika 1:1 `https://home.oxygen.id/`) |
| **Versi Dokumen** | 1.0 (Final Baseline) |
| **Target Platform** | Web Responsif (Desktop, Tablet, Mobile Browser) |
| **Entitas Korporasi** | Oxygen.id — MoraRepublic |
| **Alamat Kantor Pusat** | Cervino Village, Jl. KH Abdullah Syafei No.27, Tebet, Jakarta Selatan, Indonesia - 12820 |
| **Kontak Call Center** | `0817 9088 885` & Kanal Omnichannel WhatsApp / Live Chat |

### 1.1 Tujuan Produk & Sasaran Bisnis
Membangun portal web resmi segmen residensial dan apartemen yang identik dari sisi struktur informasi, antarmuka pengguna (UI/UX), alur konversi, dan kapabilitas layanan mandiri (*selfcare*) seperti `https://home.oxygen.id/`:
1. **Akuisisi Pelanggan Baru (Lead Generation & Conversion):** Memfasilitasi calon pelanggan melakukan pengecekan ketersediaan jaringan (*Cek Area*), membandingkan paket (`Stream`, `Stream +`, `Suka Suka`, `Apartment & Mall`, `Add On`), dan menyelesaikan pendaftaran daring (*Berlangganan*).
2. **Edukasi Produk & Kampanye Promosi:** Menampilkan keunggulan infrastruktur *100% Fiber Optic* tanpa kuota beserta rotasi kampanye promo tematik dan paket hiburan OTT/TV.
3. **Layanan Mandiri & Retensi Pelanggan:** Menghubungkan pelanggan eksisting ke portal `Selfcare`, pembayaran daring (`Bayar Online`), `Selfcare App`, serta pusat informasi (`Info Cara Bayar`, `Tips & Tutorial`, `FAQ`, `Syarat Ketentuan`).
4. **Dukungan Pelanggan Instan:** Menyediakan jalur komunikasi cepat melalui widget interaktif *Butuh Bantuan?* (jalur *Mau Berlangganan* dan *Layanan Pengaduan*) serta integrasi langsung ke WhatsApp dan Call Center.

### 1.2 Target Pengguna (User Personas)
* **Calon Pelanggan Rumah Tapak (Residensial):** Mencari koneksi WiFi rumah *unlimited* berkecepatan tinggi (hingga 200 Mbps+) untuk kebutuhan *streaming*, kerja jarak jauh, dan hiburan keluarga.
* **Penghuni Apartemen & Area Komersial/Mall:** Membutuhkan layanan internet khusus gedung bertingkat (`Apartment & Mall`) dengan proses pengecekan jangkauan per gedung/unit.
* **Pengguna Fleksibel / Kebutuhan Temporer:** Menginginkan paket internet fleksibel harian atau mingguan (`Suka Suka`) tanpa komitmen jangka panjang dengan perangkat ONT Dual Band WiFi.
* **Pelanggan Eksisting:** Mengakses website untuk mengecek tagihan, melakukan pembayaran daring (`Bayar Online`), mengelola akun (`Selfcare`), menambah layanan (`Add On`), atau melaporkan gangguan teknis.

---

## 2. Arsitektur Informasi & Sitemap Lengkap

Seluruh struktur navigasi dan hierarki halaman wajib memetakan setiap tautan, menu dropdown, dan sub-halaman yang terdapat pada `home.oxygen.id`:

```text
home.oxygen.id (Beranda Utama)
├── Top Utility Bar (Ekosistem & Akses Cepat)
│   ├── Oxygen.id Business (Tautan Lintas Portal B2B)
│   ├── Oxygen.id TV (Tautan Lintas Portal Hiburan TV)
│   ├── Selfcare App (Akses/Unduh Aplikasi Mobile Pelanggan)
│   └── Cek Area (Modal / Halaman Pengecekan Jangkauan Jaringan)
│
├── Main Navigation Bar (Navigasi Utama)
│   ├── Paket & Harga (Mega-Dropdown Menu)
│   │   ├── Stream — Internet Unlimited
│   │   ├── Stream + — Internet Entertainment Unlimited
│   │   ├── Suka Suka — Internet Unlimited Fleksibel
│   │   ├── Apartment & Mall — Layanan Khusus
│   │   └── Add On — Layanan Tambahan
│   ├── Promo (Katalog Promo & Detail Kampanye)
│   ├── News (Berita, Pengumuman & Siaran Pers)
│   ├── Bantuan (Dropdown Menu)
│   │   ├── Info Cara Bayar
│   │   ├── Tips & Tutorial
│   │   ├── FAQ
│   │   └── Hubungi Kami
│   ├── CTA: Berlangganan (Alur Pendaftaran Pelanggan Baru)
│   └── CTA: Selfcare (Login / Portal Pelanggan Eksisting)
│
├── Halaman Tambahan pada Footer
│   ├── Bayar Online (Portal Pembayaran Tagihan Cepat)
│   └── Syarat Ketentuan (Ketentuan Layanan & Kebijakan Berlangganan)
│
└── Global Floating Widgets
    ├── Chat Widget Oxygen.id ("Butuh Bantuan?" -> Mau Berlangganan / Layanan Pengaduan / Chat WhatsApp)
    └── Back-to-Top Button ("To Top")
```

---

## 3. Spesifikasi UI/UX, Tata Letak Visual & Design System

### 3.1 Sistem Grid & Responsivitas
* **Desktop (`>= 1200px`):** Kontainer utama 12 kolom dengan lebar maksimum `1280px`, *gutter* `24px`. Header dua tingkat (*Top Utility Bar* + *Main Navigation Bar*) tampil penuh secara horizontal.
* **Tablet (`768px – 1199px`):** Grid adaptif 8 kolom; kartu produk utama dan grid keunggulan 6 pilar menyesuaikan dari 3 kolom menjadi 2 kolom.
* **Mobile (`<= 767px`):** Grid 4 kolom dengan *padding* sisi `16px`. Menu utama terlipat ke dalam tombol hamburger (`Open main menu`) yang membuka *slide-over navigation drawer* dengan akordeon untuk submenu `Paket & Harga` dan `Bantuan`.

### 3.2 Identitas Visual, Tipografi & Komponen
* **Palet Warna:**
  * *Primary Brand:* Oranye Cerah / Merah-Jingga khas Oxygen.id (digunakan untuk tombol CTA utama `Berlangganan`, `Cari Paket Internet`, aksen aktif, dan highlight ikon).
  * *Secondary / Product Accent:* Variasi warna sub-brand untuk membedakan kartu produk `Stream`, `Stream +` (aksen hiburan/multimedia), dan `Suka Suka` (aksen fleksibel/dinamis).
  * *Surface & Background:* Putih bersih (`#FFFFFF`) sebagai latar utama, abu-abu lembut (`#F5F7FA`) untuk pemisah seksi, serta latar gelap pada footer dan *video cover overlay*.
  * *Typography Color:* Abu-abu gelap (`#1A1D20`) untuk judul utama dan teks isi demi keterbacaan tinggi, serta teks putih (`#FFFFFF`) di atas latar video/banner gelap.
* **Tipografi:** Font *sans-serif* geometris modern (seperti *Plus Jakarta Sans* / *Poppins* / *Inter*) dengan hierarki tegas antara H1 Hero (`36px–48px` Bold), H2 Section Title (`28px–36px` Bold), Card Title (`20px–24px` Bold), dan Body Copy (`14px–16px` Regular).
* **Media & Video Cover:** Penggunaan elemen `<video autoplay muted loop playsinline>` (*Video Cover*) dengan gambar *poster fallback* pada Hero Section dan 3 kartu produk utama (`Stream`, `Stream +`, `Suka Suka`).

---

## 4. Spesifikasi Fungsional Mendalam per Bagian Halaman

### 4.1 Top Utility Bar (Header Strip Atas)
* **Tata Letak:** Bilah tipis di bagian paling atas halaman di atas *Main Navigation Bar*.
* **Elemen Sisi Kiri:** Tautan navigasi lintas segmen dengan pemisah vertikal (`|`):
  * `Oxygen.id Business`
  * `Oxygen.id TV`
* **Elemen Sisi Kanan:**
  * `Selfcare App` (dilengkapi ikon aplikasi mobile)
  * `Cek Area` (membuka antarmuka pengecekan jangkauan jaringan)

### 4.2 Main Navigation Bar & Mega-Menu (Header Utama)
* **Perilaku:** *Sticky header* di bagian atas layar saat pengguna menggulir halaman ke bawah, dilengkapi bayangan halus (*drop shadow*).
* **Elemen Kiri:** Logo resmi `Oxygen.id` (klik mengarah ke beranda `/`).
* **Elemen Tengah (Menu Utama):**
  1. **Paket & Harga** (Hover/Klik memunculkan dropdown terstruktur berisi judul dan sub-deskripsi):
     * `Stream` — Sub-label: *Internet Unlimited*
     * `Stream +` — Sub-label: *Internet Entertainment Unlimited*
     * `Suka Suka` — Sub-label: *Internet Unlimited Fleksibel*
     * `Apartment & Mall` — Sub-label: *Layanan Khusus*
     * `Add On` — Sub-label: *Layanan Tambahan*
  2. **Promo** — Tautan langsung ke halaman katalog promo aktif.
  3. **News** — Tautan langsung ke halaman berita dan pembaruan layanan.
  4. **Bantuan** (Hover/Klik memunculkan dropdown 4 item):
     * `Info Cara Bayar`
     * `Tips & Tutorial`
     * `FAQ`
     * `Hubungi Kami`
* **Elemen Kanan (Action Buttons):**
  * Tombol `Berlangganan` (Gaya *solid primary button*, mengarah ke alur pendaftaran pelanggan baru).
  * Tombol `Selfcare` (Gaya *secondary/outline button*, mengarah ke portal login pelanggan).

### 4.3 Hero Section, Carousel Kampanye & Quick Package Finder
* **Struktur Visual:**
  * Latar belakang *Video Cover* penuh (*full-width*) yang dipadukan dengan *Hero Banner Slider/Carousel* interaktif (memiliki kontrol navigasi panah kiri/kanan, indikator titik *pagination*, dan *auto-slide* yang berhenti saat di-hover).
  * **Slot Slide Kampanye Aktif (CMS-Driven):** Mendukung manajemen banner kampanye terjadwal seperti *Kebut 11.11 – Harga Tetap Speed Naik*, *Add On Premium Channel 8ribu*, *MGM July 2026*, *Suka Suka*, *Selfcare November*, *Vidio Januari 2026*, *Vision Plus*, *Oxypoint*, dan *Home Base*.
* **Copywriting Utama Hero:**
  * **Headline (H1):** `"Terkoneksi Dengan Internet yang Unlimited & Cepat"` (dengan struktur SEO H1/Title: *"Provider Internet dan Wifi Rumah Cepat Unlimited - Oxygen.id"*).
  * **Subheadline:** `"Kami provider internet dan wifi yang memahami kebutuhan Anda. Kini bukan hanya internet yang unlimited serta cepat tapi juga dengan fitur yang lengkap dan harga yang terjangkau."`
* **Widget Pencari Paket Cepat (*Quick Package Finder*):**
  * Terletak menonjol di area Hero sebagai bilah aksi interaktif.
  * **Pemilih Segmen Lokasi:** Dua opsi pilihan utama:
    1. `Internet Rumah`
    2. `Internet Apartemen`
  * **Tombol Eksekusi:** `Cari Paket Internet` — saat diklik, mengarahkan pengguna ke filter katalog paket sesuai segmen yang dipilih atau memicu pengecekan jangkauan alamat (`Cek Area`).

### 4.4 Core Product Showcase (3 Pilar Produk Utama)
Menampilkan 3 kartu produk unggulan secara berdampingan (*3-column grid* pada desktop), masing-masing dilengkapi *Video Cover* di bagian atas kartu, logo sub-brand, judul nilai jual utama, deskripsi singkat, dan tautan aksi:

| Komponen Kartu | Pilar 1: Stream | Pilar 2: Stream + | Pilar 3: Suka Suka |
| :--- | :--- | :--- | :--- |
| **Media Visual** | Video Cover + Logo `Stream` | Video Cover + Logo `Stream +` | Video Cover + Logo `Suka Suka` |
| **Kategori Layanan** | `Internet Unlimited` | `Internet Entertainment Unlimited` | `Internet Unlimited Fleksibel` |
| **Headline Kartu** | `Stream On Up to 200Mbps!` | `Total Entertainment` | `Paket Fleksibel Bikin Hidup Lebih Simpel` |
| **Deskripsi Copy** | *"Untuk streamer sejati, apapun aplikasinya dapatkan kualitas streaming yang maksimal dan stabil dengan langganan paket wifi internet cepat kami."* | *"Berselancar dengan internet up to 200Mbps yang dilengkapi tayangan Saluran TV untuk hiburan seluruh anggota keluarga. Pasang dan nikmati keseruannya."* | *"Nikmati internet fleksibel hingga 150 Mbps, pilih paket harian atau mingguan, bayar sesuai kebutuhan Anda dengan ONT Dual Band WiFi. Pilih paket Anda sekarang dan nikmati kebebasannya!"* |
| **Tombol Aksi** | `lihat detail` | `lihat detail` | `lihat detail` |

### 4.5 Key Value Propositions Grid (6 Pilar Keunggulan Layanan)
Seksi khusus di bawah jajaran produk utama yang menampilkan **6 ikon fitur utama** beserta labelnya dalam tata letak grid simetris (6 kolom sejajar pada layar lebar, atau 3x2 pada layar menengah):
1. **100% Fiber Optic** — Jaringan kabel serat optik penuh hingga ke rumah pelanggan (*FTTH*).
2. **Modem WiFi** — Perangkat ONT WiFi disertakan dalam paket berlangganan.
3. **Tanpa Kuota** — Akses internet *true unlimited* tanpa batasan kuota harian/bulanan.
4. **Premium Channel** — Dukungan siaran kanal TV premium lokal maupun internasional.
5. **TV Apps** — Kompatibilitas aplikasi hiburan TV pada perangkat set-top box / smart TV.
6. **Video On Demand** — Akses konten film dan serial *on-demand* kapan saja.

### 4.6 Promo Highlight Section
* Menampilkan visual banner promosi unggulan (`Promo Image`) berukuran lebar penuh/kontainer utama yang dapat diklik.
* Dilengkapi tombol CTA `Lihat Detail` yang mengarahkan pengguna ke rincian promo yang sedang berlangsung beserta mekanisme klaim dan syarat ketentuannya.

### 4.7 Sub-Halaman Katalog Paket (`Paket & Harga`)
Setiap tautan di bawah menu `Paket & Harga` memiliki halaman khusus dengan struktur seragam:
* **Halaman `Stream` (Internet Unlimited):** Menampilkan seluruh pilihan kecepatan (mulai dari paket *entry* hingga *up to 200 Mbps* dan paket kecepatan tinggi lainnya), harga berlangganan, rincian fitur (100% Fiber Optic, Tanpa Kuota, Modem WiFi), serta tombol `Berlangganan` pada tiap kartu paket.
* **Halaman `Stream +` (Internet Entertainment Unlimited):** Menampilkan paket bundling internet kecepatan tinggi *up to 200 Mbps* beserta daftar saluran TV (*channel lineup*), aplikasi OTT mitra, dan detail perangkat STB/ONT.
* **Halaman `Suka Suka` (Internet Unlimited Fleksibel):** Menampilkan pilihan paket internet fleksibel hingga 150 Mbps dengan skema pembayaran harian atau mingguan serta informasi perangkat *ONT Dual Band WiFi*.
* **Halaman `Apartment & Mall` (Layanan Khusus):** Menampilkan daftar gedung apartemen/mall yang telah bermitra beserta form cek ketersediaan unit dan pilihan paket khusus gedung.
* **Halaman `Add On` (Layanan Tambahan):** Menampilkan layanan tambahan seperti paket kanal TV premium (misalnya promo *Add On Premium Channel 8ribu*), peningkatan kecepatan (*speed boost*), perangkat tambahan, dan integrasi OTT (*Vidio*, *Vision Plus*, dsb.).

### 4.8 Sub-Halaman Informasi & Pusat Bantuan (`Promo`, `News`, `Bantuan`)
* **`Promo` & `News`:** Halaman daftar kartu artikel/promo dengan filter kategori, tanggal publikasi, thumbnail visual, serta halaman detail baca (*article reader*) dengan tombol *share* dan CTA berlangganan.
* **`Info Cara Bayar`:** Panduan langkah demi langkah pembayaran tagihan melalui Virtual Account Bank, Transfer, E-Wallet, Gerai Ritel, dan portal `Bayar Online`.
* **`Tips & Tutorial`:** Artikel panduan teknis mandiri bagi pelanggan (pengaturan password WiFi ONT, optimasi sinyal dual-band, penggunaan aplikasi Selfcare).
* **`FAQ`:** Daftar pertanyaan yang sering diajukan dalam komponen *accordion* (buka-tutup) yang dikelompokkan berdasarkan topik (Pendaftaran, Pemasangan, Pembayaran, Teknis & Gangguan, Paket Suka Suka).
* **`Hubungi Kami`:** Informasi lengkap Call Center (`0889 8150 0882`), alamat kantor pusat Cervino Village, tautan WhatsApp resmi, dan formulir pengiriman pesan/pertanyaan.

### 4.9 Global Footer & Identitas Korporat
Footer terdiri atas 4 kolom utama di bagian atas dan baris hak cipta di bagian bawah:
1. **Kolom 1 — Kontak & Identitas Perusahaan:**
   * Label & Nomor Call Center: `call center oxygen.id` — **`0889 8150 0882`** (tautan `tel:088981500882`).
   * Logo `Oxygen.id` dan logo induk/grup **`MoraRepublic`**.
   * Alamat Lengkap: `Cervino Village, Jl. KH Abdullah Syafei No.27 , Tebet Jakarta Selatan, Indonesia - 12820`.
2. **Kolom 2 — Paket & Harga:**
   * `Stream`, `Stream +`, `Suka Suka`, `Apartment & Mall`, `Add on`.
3. **Kolom 3 — Pelanggan:**
   * `Daftar/Cek Area`, `Selfcare`, `Bayar Online`, `Hubungi Kami`.
4. **Kolom 4 — Information:**
   * `Promo`, `News`, `Info Cara Bayar`, `Tips & Tutorial`, `FAQ`, `Syarat Ketentuan`.
5. **Bottom Copyright Bar:**
   * Teks hak cipta: `© 2026 Oxygen.id. All rights reserved.`

### 4.10 Floating Interactive Widgets (Global Overlay)
Dua elemen melayang (*fixed position*) yang selalu tersedia di seluruh halaman:
1. **Chat Widget Oxygen.id (Pojok Kanan Bawah):**
   * **State Tertutup / Sapaan Awal:** Ikon *Chat Widget Oxygen.id* disertai balon teks `"Butuh Bantuan?"` dan tombol tutup `✕` untuk menyembunyikan balon sapaan.
   * **State Terbuka (Menu Interaktif):** Menampilkan dua jalur utama kebutuhan pengguna serta akses WhatsApp:
     * Opsi 1: **`Mau Berlangganan`** (mengarahkan ke form pendaftaran cepat atau agen penjualan langsung).
     * Opsi 2: **`Layanan Pengaduan`** (mengarahkan ke alur pelaporan gangguan teknis / bantuan pelanggan eksisting).
     * Tautan Langsung: **`Chat WhatsApp`** (membuka percakapan WhatsApp resmi dengan *pre-filled message*).
2. **Tombol `To Top` (Kembali ke Atas):**
   * Ikon panah melingkar (`circled-up` dengan label `To Top`) yang muncul saat pengguna menggulir halaman ke bawah (`scrollY > 400px`) dan menggulir halaman kembali ke puncak secara mulus (*smooth scroll*) saat diklik.

---

## 5. Alur Pengguna Utama & Logika Bisnis

### 5.1 Alur 1: Cek Area (Coverage Check) & Pencarian Paket
1. Pengguna mengklik `Cek Area`, `Daftar/Cek Area`, atau memilih segmen (`Internet Rumah` / `Internet Apartemen`) lalu menekan `Cari Paket Internet`.
2. Sistem menampilkan antarmuka pencarian lokasi:
   * Input pencarian alamat / nama jalan / kompleks / nama gedung apartemen (*autocomplete* berbasis peta/GIS) + opsi *pin-point* koordinat lokasi pada peta interaktif.
3. Sistem melakukan validasi spasial terhadap database jaringan fiber optik (titik ODP/FAT dan kapasitas port tersedia):
   * **Kondisi A — Area Tercover:** Menampilkan status *"Selamat! Lokasi Anda terjangkau jaringan Oxygen.id"*, menampilkan daftar paket yang tersedia di lokasi tersebut, dan tombol langsung `Lanjut Berlangganan`.
   * **Kondisi B — Area Belum Tercover:** Menampilkan informasi bahwa jaringan belum tersedia di titik tersebut dan menyediakan formulir pendaftaran minat (*waiting list* ekspansi jaringan) dengan input Nama, Nomor WhatsApp, Email, dan Koordinat Lokasi.

### 5.2 Alur 2: Pendaftaran Pelanggan Baru (`Berlangganan`)
1. Pengguna memilih paket (misalnya dari halaman `Stream`, `Stream +`, atau `Suka Suka`) atau langsung menekan tombol `Berlangganan` di header.
2. **Langkah 1 — Verifikasi Lokasi & Paket:** Konfirmasi alamat pemasangan (tervalidasi melalui Cek Area) dan pilihan paket + *Add On* opsional.
3. **Langkah 2 — Data Identitas Pelanggan:** Input Nama Lengkap sesuai KTP, NIK, Nomor HP aktif (terhubung WhatsApp), Alamat Email, serta unggah foto KTP (opsional/sesuai kebijakan verifikasi).
4. **Langkah 3 — Jadwal Instalasi & Syarat Ketentuan:** Pemilihan preferensi tanggal/sesi kunjungan teknisi dan pencentangan persetujuan `Syarat Ketentuan`.
5. **Langkah 4 — Konfirmasi & Ringkasan Order:** Sistem menerbitkan Nomor Registrasi / ID Prospek, mengirim ringkasan pendaftaran melalui WhatsApp/Email, dan meneruskan data ke sistem CRM/Telesales untuk proses verifikasi serta pembayaran awal.

### 5.3 Alur 3: Portal `Selfcare` & `Bayar Online`
* **`Selfcare`:** Halaman autentikasi pelanggan menggunakan ID Pelanggan atau Nomor HP/Email terdaftar (dengan verifikasi OTP/kata sandi) untuk melihat status langganan aktif, rincian pemakaian, riwayat tagihan, pembelian paket *Suka Suka* / *Add On*, dan poin loyalitas (*Oxypoint*).
* **`Bayar Online`:** Halaman pembayaran cepat dengan memasukkan Nomor ID Pelanggan -> sistem mengambil nominal tagihan berjalan dari sistem billing -> pengguna memilih metode pembayaran (*Virtual Account*, *QRIS*, *Kartu Kredit/Debit*, *E-Wallet*) -> status tagihan diperbarui secara *real-time* setelah pembayaran terkonfirmasi.

---

## 6. Arsitektur Teknis, CMS & Model Data

### 6.1 Arsitektur Sistem
* **Frontend Web Application:** Framework berbasis SSR/SSG (seperti Next.js atau Nuxt.js) untuk memastikan kecepatan muat awal tinggi dan indeksasi SEO optimal di seluruh halaman katalog paket, promo, dan berita.
* **Headless CMS:** Mengelola seluruh aset dinamis tanpa perlu deployment kode ulang:
  * Urutan & jadwal tayang *Hero Banner Carousel* dan *Promo Image*.
  * Harga paket, kecepatan (Mbps), deskripsi kartu, dan daftar saluran TV (`Stream`, `Stream +`, `Suka Suka`, `Apartment & Mall`, `Add On`).
  * Konten artikel `News`, `Info Cara Bayar`, `Tips & Tutorial`, `FAQ`, dan `Syarat Ketentuan`.
* **API Gateway & Integrasi Eksternal:**
  * **GIS / Coverage Service API:** Pengecekan koordinat pelanggan terhadap polygon jangkauan dan titik distribusi fiber optik.
  * **CRM & Lead Management API:** Sinkronisasi otomatis data pendaftaran `Berlangganan` dan *waiting list* ke tim penjualan.
  * **Billing & Selfcare API:** Autentikasi akun pelanggan, pengambilan data tagihan untuk `Bayar Online`, dan aktivasi paket `Add On` / `Suka Suka`.
  * **Omnichannel Chat & WhatsApp API:** Integrasi widget *Butuh Bantuan?* ke sistem tiket pengaduan (NOC) dan antrean agen WhatsApp.

### 6.2 Skema Entitas Data Utama

```json
{
  "Package": {
    "id": "string",
    "category": "stream | stream_plus | suka_suka | apartment_mall | add_on",
    "name": "string",
    "tagline": "string",
    "speed_mbps": "number",
    "billing_cycle": "monthly | daily | weekly",
    "price_idr": "number",
    "features": ["100% Fiber Optic", "Modem WiFi", "Tanpa Kuota"],
    "tv_channels_count": "number | null",
    "is_featured": "boolean",
    "status": "active | inactive"
  },
  "PromoCampaign": {
    "id": "string",
    "title": "string",
    "slug": "string",
    "banner_desktop_url": "string",
    "banner_mobile_url": "string",
    "start_date": "ISO8601",
    "end_date": "ISO8601",
    "terms_and_conditions_html": "string",
    "cta_target_url": "string"
  },
  "SubscriptionLead": {
    "lead_id": "string",
    "segment": "rumah | apartemen",
    "selected_package_id": "string",
    "full_name": "string",
    "phone_whatsapp": "string",
    "email": "string",
    "installation_address": "string",
    "latitude": "number",
    "longitude": "number",
    "coverage_status": "covered | uncovered",
    "created_at": "ISO8601"
  }
}
```

---

## 7. Persyaratan Non-Fungsional (NFR), SEO & Analitik

### 7.1 Performa & Core Web Vitals
* **Optimasi Video Cover:** Semua video latar di Hero dan 3 kartu produk wajib dikompresi dalam format modern (`.webm` / `.mp4` H.264) dengan *lazy loading* untuk video di bawah layar awal (*below-the-fold*) dan fallback gambar statis ringan pada koneksi lambat.
* **Target Kecepatan:** *Largest Contentful Paint (LCP)* di bawah `2.5 detik`, *Interaction to Next Paint (INP)* di bawah `200 ms`, dan *Cumulative Layout Shift (CLS)* di bawah `0.1`.

### 7.2 SEO Teknis & Struktur Metadata
* **Title Tag Beranda:** `Oxygen.id: Provider Internet Wifi Rumah Unlimited up to 200 Mbps`
* **Meta Description:** `Provider Internet dan Wifi Rumah Cepat Unlimited - Oxygen.id` dengan ringkasan layanan internet fiber optik tanpa kuota, TV hiburan, dan paket fleksibel.
* **Structured Data (JSON-LD):** Implementasi skema `Organization` (mencantumkan nama brand, nomor telepon `0889 8150 0882`, dan alamat `Cervino Village, Jl. KH Abdullah Syafei No.27, Tebet Jakarta Selatan`), `Product/Offer` pada halaman paket, serta `FAQPage` pada halaman FAQ.

### 7.3 Keamanan & Perlindungan Data Pribadi
* **Enkripsi Transportasi & Penyimpanan:** Seluruh lalu lintas wajib menggunakan HTTPS (TLS 1.3); data pribadi pelanggan pada form `Berlangganan` dan `Selfcare` dienkripsi sesuai standar kepatuhan Undang-Undang Perlindungan Data Pribadi (UU PDP).
* **Proteksi Form:** Penerapan validasi nomor ponsel Indonesia, perlindungan CSRF, rate-limiting API pada endpoint `Cek Area` dan `Bayar Online`, serta proteksi anti-bot pada formulir publik.

### 7.4 Pelacakan Event & Analitik Konversi
Setiap interaksi utama dipetakan ke Google Analytics 4 (GA4) dan Meta Pixel melalui Google Tag Manager:
* `click_cek_area`: Klik tombol `Cek Area` di header maupun footer.
* `select_segment_hero`: Pemilihan `Internet Rumah` atau `Internet Apartemen` + klik `Cari Paket Internet`.
* `view_package_detail`: Klik `lihat detail` pada kartu `Stream`, `Stream +`, atau `Suka Suka`.
* `submit_coverage_check`: Pengiriman alamat pada modul `Cek Area` (dengan parameter status `covered` vs `uncovered`).
* `submit_subscription_lead`: Penyelesaian formulir `Berlangganan`.
* `open_chat_widget` & `click_whatsapp`: Interaksi pada widget *Butuh Bantuan?* (`Mau Berlangganan`, `Layanan Pengaduan`, dan `Chat WhatsApp`).

---

## 8. Kriteria Penerimaan & Matriks Pengujian QA

1. **Kelengkapan Navigasi & Tautan:** Seluruh menu pada *Top Utility Bar*, *Main Navigation Bar* (termasuk seluruh sub-menu `Paket & Harga` dan `Bantuan`), serta 4 kolom *Footer* dapat diakses tanpa tautan rusak (404) baik di desktop maupun menu *drawer* mobile.
2. **Kesetiaan Konten & Visual:** Seluruh *Video Cover*, headline (*"Terkoneksi Dengan Internet yang Unlimited & Cepat"*, *"Stream On Up to 200Mbps!"*, *"Total Entertainment"*, *"Paket Fleksibel Bikin Hidup Lebih Simpel"*), dan 6 pilar keunggulan (*100% Fiber Optic*, *Modem WiFi*, *Tanpa Kuota*, *Premium Channel*, *TV Apps*, *Video On Demand*) tampil presisi sesuai spesifikasi.
3. **Fungsionalitas Widget Interaktif:** Widget pencarian paket (`Internet Rumah` / `Internet Apartemen`), modul `Cek Area`, `Chat Widget` (*Butuh Bantuan?* beserta opsi *Mau Berlangganan* dan *Layanan Pengaduan*), serta tombol `To Top` berjalan lancar di Chrome, Safari, Firefox, dan Edge versi terbaru.
4. **Pengelolaan Dinamis CMS:** Admin dapat mengubah banner promo hero, memperbarui harga/kecepatan paket, dan menerbitkan artikel `News` atau `FAQ` tanpa mengganggu tata letak halaman utama.