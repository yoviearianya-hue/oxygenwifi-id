import React from 'react';
import type { Metadata } from 'next';
import { CreditCard } from 'lucide-react';
import { CaraBayarClient } from '@/components/CaraBayarClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const metadata: Metadata = {
  title: 'Info Cara Bayar Tagihan OxygenWiFi.id',
  description:
    'Panduan lengkap cara pembayaran resmi tagihan OxygenWiFi.id melalui Virtual Account Bank, Transfer, E-Wallet, QRIS, dan Gerai Ritel Modern.',
  alternates: {
    canonical: '/bantuan/cara-bayar',
  },
};

export default function CaraBayarPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Pusat Bantuan Pembayaran"
        badgeIcon={<CreditCard className="h-3.5 w-3.5" />}
        title="Info Cara Bayar"
        subtitle="Pilih metode pembayaran tagihan OxygenWiFi.id yang paling nyaman untuk Anda. Semua kanal terverifikasi otomatis secara real-time."
        bgImage="/images/promo-banner-bg.jpg"
      />
      <div className="oxy-container mt-10">
        <CaraBayarClient />
      </div>
    </div>
  );
}
