import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { readCmsStore } from '@/lib/cms-store';
import { PackageCard } from '@/components/PackageCard';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Semua Paket & Harga Internet Unlimited',
  description:
    'Daftar lengkap paket resmi OxygenWiFi.id: Perumahan Stream 75–400 Mbps mulai Rp 185rb/bln dan Apartemen / Close Area Prabayar mulai Rp 297rb/bln atau Yearly Rp 2,97jt/thn Bebas FUP.',
  alternates: {
    canonical: '/paket',
  },
};

const TABS = [
  { key: 'all', label: 'Semua Paket', href: '/paket' },
  { key: 'stream', label: 'Perumahan (Stream 75–400)', href: '/paket/stream' },
  { key: 'apartment_mall', label: 'Apartemen & Close Area (Prabayar)', href: '/paket/apartment-mall' },
];

export default async function PaketOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ segment?: string }>;
}) {
  const params = await searchParams;
  const segment = params.segment === 'apartemen' ? 'apartemen' : params.segment === 'rumah' ? 'rumah' : 'all';
  const cms = await readCmsStore();

  const activePackages = cms.packages.filter((p) => {
    if (p.status !== 'active') return false;
    if (segment === 'apartemen') {
      return p.category === 'apartment_mall';
    }
    if (segment === 'rumah') {
      return p.category === 'stream';
    }
    return true;
  });

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Paket & Harga OxygenWiFi.id"
        title={
          segment === 'apartemen'
            ? 'Paket Apartemen & Close Area (Prabayar)'
            : segment === 'rumah'
            ? 'Paket Internet Perumahan (Stream 75–400 Mbps)'
            : 'Katalog Lengkap Paket Perumahan & Apartemen'
        }
        subtitle="Pilih WiFi Rumah Super Cepat (Stream 75–400 Mbps mulai Rp 185rb/bln) atau Paket Prabayar Apartemen & Close Area (Bulanan Rp 297rb & Yearly Rp 2,97jt). Semua 100% Fiber Optic Bebas FUP."
        bgImage="/images/banners/banner-stream-400.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#0F172A]/85 to-[#1E293B]/60"
      >
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <Link
              key={tab.key}
              href={tab.href}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                tab.key === 'all'
                  ? 'bg-[#FF5500] text-white shadow-md shadow-orange-500/25'
                  : 'bg-white/10 border border-white/15 text-slate-100 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </PageHeroBanner>

      <div className="oxy-container mt-10">
        {/* Segment Filter Switch */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Link
              href="/paket"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Semua Segmen
            </Link>
            <Link
              href="/paket?segment=rumah"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'rumah'
                  ? 'bg-[#FF5500] text-white border-[#FF5500]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Perumahan (Stream)
            </Link>
            <Link
              href="/paket?segment=apartemen"
              className={`rounded-xl px-4 py-2 text-xs font-extrabold border ${
                segment === 'apartemen'
                  ? 'bg-[#FF5500] text-white border-[#FF5500]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#FF5500]'
              }`}
            >
              Apartemen / Close Area
            </Link>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            Menampilkan {activePackages.length} paket aktif
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </div>
  );
}
