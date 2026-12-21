import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Wifi } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { toJsonLd } from '@/lib/structured-data';
import { PackageCard, buildPackageJsonLd } from '@/components/PackageCard';
import { OxygenPoweredLogo, SubBrandBadge } from '@/components/BrandLogos';
import { PromoNataruSection } from '@/components/PromoNataruSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Stream — WiFi Rumah Super Cepat Up to 400 Mbps',
  description:
    'Paket Stream OxygenWiFi.id: Stream 75 (Rp 185rb), Stream 100 (Rp 199rb), Stream 200 (Rp 242rb), Stream 300 (Rp 306rb), dan Stream 400 (Rp 356rb) Unlimited tanpa FUP.',
  alternates: {
    canonical: '/paket/stream',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Stream — WiFi Rumah Super Cepat Up to 400 Mbps',
    description:
      'Paket Stream OxygenWiFi.id: Stream 75 (Rp 185rb), Stream 100 (Rp 199rb), Stream 200 (Rp 242rb), Stream 300 (Rp 306rb), dan Stream 400 (Rp 356rb) Unlimited tanpa FUP.',
    url: '/paket/stream',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/banners/banner-stream-400.webp', width: 1280, height: 714, alt: 'Paket Stream OxygenWiFi.id Up to 400 Mbps' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stream — WiFi Rumah Super Cepat Up to 400 Mbps',
    description:
      'Paket Stream 75–400 Mbps Unlimited Tanpa FUP mulai Rp 185.000/bulan + Promo Nataru 2026 Oxylite khusus Pulau Jawa.',
    images: ['/images/banners/banner-stream-400.webp'],
  },
};

export default async function StreamPage() {
  const cms = await readCmsStore();
  const packages = cms.packages.filter(
    (p) => p.category === 'stream' && p.status === 'active'
  );
  const jsonLd = buildPackageJsonLd(packages, 'Stream Internet Unlimited');

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
      />

      {/* Category Hero */}
      <section className="relative bg-[#0B1120] text-white py-14 lg:py-16 overflow-hidden border-b border-white/10">
        <img
          src="/images/banners/banner-stream-400.webp"
          alt="Stream Internet Unlimited"
          width={1280}
          height={714}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#0F172A]/85 to-[#0F172A]/50" />
        <div className="relative z-10 oxy-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <SubBrandBadge brand="stream" />
              <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                WiFi Rumah Super Cepat • Tanpa FUP, Tanpa Ribet
              </span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl">
              Stream On Up to 400Mbps!
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
              Internet Unlimited Tanpa FUP, Tanpa Ribet mulai Rp 185.000/bulan. Dilengkapi Modem
              WiFi ONT dan Jaminan Pengembalian Dana 100% maksimal 14 hari kerja.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold text-slate-200">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FF6B24]" /> 100% Fiber Optic
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FF6B24]" /> Tanpa Kuota (No FUP)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                <Wifi className="h-4 w-4 text-[#FF6B24]" /> Modem WiFi Included
              </span>
            </div>
          </div>
          <div className="hidden lg:block shrink-0">
            <OxygenPoweredLogo surface="dark" />
          </div>
        </div>
      </section>

      <div className="oxy-container mt-12 space-y-12">
        <PromoNataruSection variant="full" trackingPrefix="stream" />

        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-[#1A1D20]">
              Daftar Harga Bulanan Reguler Stream 75 – 400 Mbps
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Pilihan pembayaran bulanan fleksibel untuk rumah tapak / perumahan tanpa batasan FUP.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#1A1D20]">
              Tinggal di Apartemen atau Kawasan Close Area?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Lihat paket Sistem Prabayar khusus Apartemen &amp; Close Area (75–200 Mbps Bulanan &amp;
              Yearly) lengkap dengan gratis biaya instalasi, sewa ONT, dan PPN 11%.
            </p>
          </div>
          <Link
            href="/paket/apartment-mall"
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-extrabold text-white hover:bg-[#FF5500] transition-colors shrink-0"
          >
            Lihat Paket Apartemen / Close Area
          </Link>
        </div>
      </div>
    </div>
  );
}
