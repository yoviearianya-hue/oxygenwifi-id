import React from 'react';
import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan Layanan OxygenWiFi.id',
  description:
    'Syarat ketentuan berlangganan layanan internet OxygenWiFi.id, Jaminan Pengembalian Dana 100%, Program Oxygen Circle (MGM), dan kebijakan privasi UU PDP.',
  alternates: {
    canonical: '/syarat-ketentuan',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Syarat & Ketentuan Layanan OxygenWiFi.id',
    description:
      'Syarat ketentuan berlangganan layanan internet OxygenWiFi.id, Jaminan Pengembalian Dana 100%, Program Oxygen Circle (MGM), dan kebijakan privasi UU PDP.',
    url: '/syarat-ketentuan',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/banners/hero-main-bg.webp', width: 1280, height: 714, alt: 'Syarat & Ketentuan OxygenWiFi.id' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Syarat & Ketentuan OxygenWiFi.id',
    description:
      'Syarat ketentuan layanan, Jaminan Pengembalian Dana 100%, dan kebijakan privasi UU PDP OxygenWiFi.id.',
    images: ['/images/banners/hero-main-bg.webp'],
  },
};

const SECTIONS = [
  {
    title: '1. Ruang Lingkup Layanan',
    body: 'OxygenWiFi.id (PT Ekamas Mora Republik Tbk / MoraRepublic) menyediakan layanan internet Unlimited Bebas FUP berbasis jaringan 100% Fiber Optic (FTTH) untuk segmen Perumahan (Stream 75–400 Mbps) serta segmen Apartemen & Close Area dengan Sistem Prabayar (Bulanan 75–200 Mbps & Yearly 75–200 Mbps).',
  },
  {
    title: '2. Alur Registrasi & Jaminan Pengembalian Dana 100%',
    body: 'Alur registrasi resmi terdiri dari: Registrasi → ID Pelanggan Diterbitkan → Pembayaran Resmi → Pemasangan & Aktivasi. Apabila pemasangan tidak dapat dilakukan, dana akan dikembalikan 100% tanpa potongan, maksimal 14 hari kerja.',
  },
  {
    title: '3. Paket Apartemen & Close Area (Sistem Prabayar) & Perangkat ONT',
    body: 'Untuk seluruh paket Perumahan maupun Apartemen & Close Area (Bulanan dan Yearly), perangkat Modem ONT WiFi disertakan dalam layanan (pinjam/sewa ONT). Khusus paket Apartemen & Close Area Sistem Prabayar, harga sudah termasuk gratis Biaya Instalasi (normal Rp 400.000), Sewa ONT, PPN 11%, dengan harga tetap tidak berubah dan Bebas FUP.',
  },
  {
    title: '4. Promo Ajak Tetangga – Oxygen Circle (Program MGM)',
    body: 'Pelanggan aktif berhak mengikuti program Oxygen Circle untuk memperoleh potongan tagihan Rp 100.000 atas setiap referral tetangga atau teman yang berhasil terpasang dan aktif berlangganan.',
  },
  {
    title: '5. Keamanan & Perlindungan Data Pribadi (UU PDP)',
    body: 'Seluruh data pribadi pelanggan yang dikumpulkan melalui formulir Berlangganan maupun layanan pelanggan resmi dienkripsi dan dikelola secara bertanggung jawab sesuai Undang-Undang Perlindungan Data Pribadi (UU PDP) yang berlaku di Republik Indonesia.',
  },
  {
    title: '6. Kontak Person Resmi & Live Chat',
    body: `Segala pertanyaan, pendaftaran paket, pengajuan referral Oxygen Circle, atau pengaduan teknis dapat diajukan langsung melalui Live Chat OxygenWiFi.id, nomor WhatsApp ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}), atau kantor pusat kami di ${SITE_CONFIG.address}.`,
  },
];

export default function SyaratKetentuanPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Dokumen Resmi"
        badgeIcon={<FileText className="h-3.5 w-3.5" />}
        title="Syarat & Ketentuan Layanan"
        subtitle={`Terakhir diperbarui: Desember 2026 • ${SITE_CONFIG.entityName}`}
        bgImage="/images/banners/hero-main-bg.jpg"
      />

      <div className="oxy-container mt-10 max-w-4xl">
        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-200 shadow-xs space-y-7">
          {SECTIONS.map((sec) => (
            <section key={sec.title} className="space-y-2">
              <h2 className="text-lg font-extrabold text-[#1A1D20]">{sec.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
