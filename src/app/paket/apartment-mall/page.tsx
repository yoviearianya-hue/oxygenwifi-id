import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, CheckCircle2, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { toJsonLd } from '@/lib/structured-data';
import { PackageCard, buildPackageJsonLd } from '@/components/PackageCard';
import { ApartmentDirectoryClient } from '@/components/ApartmentDirectoryClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Apartemen & Close Area (Sistem Prabayar) — Bulanan & Yearly Bebas FUP',
  description:
    'Paket Internet Only Apartemen & Close Area Sistem Prabayar OxygenWiFi.id: Bulanan 75–200 Mbps (Rp 297rb–540rb) & Yearly (Rp 2,97jt–5,4jt). Bebas FUP, Gratis Biaya Instalasi Rp 400rb, Sewa ONT & PPN 11%.',
  alternates: {
    canonical: '/paket/apartment-mall',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Apartemen & Close Area (Sistem Prabayar) — Bulanan & Yearly Bebas FUP',
    description:
      'Paket Internet Only Apartemen & Close Area Sistem Prabayar OxygenWiFi.id: Bulanan 75–200 Mbps (Rp 297rb–540rb) & Yearly (Rp 2,97jt–5,4jt). Bebas FUP, Gratis Instalasi Rp 400rb, Sewa ONT & PPN 11%.',
    url: '/paket/apartment-mall',
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/hero-fiber.webp', width: 1280, height: 714, alt: 'Paket Internet Apartemen & Close Area OxygenWiFi.id' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apartemen & Close Area Prabayar OxygenWiFi.id',
    description:
      'Internet Apartemen & Close Area Prabayar 75–200 Mbps mulai Rp 297rb/bln all-in PPN 11%, gratis instalasi & sewa ONT.',
    images: ['/images/hero-fiber.webp'],
  },
};

export default async function ApartmentMallPage() {
  const cms = await readCmsStore();
  const packages = cms.packages.filter(
    (p) => p.category === 'apartment_mall' && p.status === 'active'
  );
  const monthlyPackages = packages
    .filter((p) => p.billing_cycle === 'monthly')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);
  const yearlyPackages = packages
    .filter((p) => p.billing_cycle === 'yearly')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);
  const jsonLd = buildPackageJsonLd(packages, 'Apartemen & Close Area Sistem Prabayar');

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(jsonLd) }}
      />

      <PageHeroBanner
        badgeText="Sistem Prabayar • Apartemen & Close Area"
        badgeIcon={<Building2 className="h-3.5 w-3.5" />}
        badgeTone="sky"
        title="Internet Si Paling Cepat & Stabil — Unlimited Tanpa Kuota"
        subtitle="Paket Internet Only khusus gedung apartemen & kawasan close area (75–200 Mbps Bulanan & Yearly). Sudah termasuk gratis biaya instalasi (Rp 400.000), sewa ONT, dan PPN 11%. Harga Tetap Tidak Berubah!"
        bgImage="/images/hero-fiber.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#13223D]/85 to-[#1E3A5F]/65"
      >
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3.5 py-1.5 text-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5" /> Gratis Instalasi (Rp 400.000)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-white">
            <CheckCircle2 className="h-3.5 w-3.5 text-orange-300" /> Termasuk Sewa ONT &amp; PPN 11%
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 px-3.5 py-1.5 text-amber-200">
            <ShieldCheck className="h-3.5 w-3.5" /> Harga Tetap Tidak Berubah • Bebas FUP
          </span>
        </div>
      </PageHeroBanner>

      <div className="oxy-container mt-10 space-y-14">
        {/* Highlight Flyer & Summary Card */}
        <section className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 bg-gradient-to-br from-orange-50 via-white to-emerald-50 p-5 sm:p-7 flex justify-center">
            <img
              src="/images/promo-apartemen-prabayar.webp"
              alt="Daftar Harga Paket Internet Prabayar Apartemen & Close Area OxygenWiFi.id"
              width={520}
              height={794}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[380px] rounded-2xl object-contain shadow-lg ring-1 ring-slate-200"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-800 uppercase">
              <Zap className="h-3.5 w-3.5 text-[#FF5500]" /> Harga Resmi Apartemen &amp; Close Area
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
              Paket Internet Only (Sistem Prabayar) — Bebas FUP
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pilih pembayaran fleksibel per bulan atau paket Yearly tahunan yang jauh lebih hemat.
              Semua harga di bawah sudah bersih mencakup biaya instalasi, sewa perangkat modem ONT
              WiFi, dan PPN 11%.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5">
                <div className="text-slate-400 line-through">Biaya Instalasi Rp 400.000</div>
                <div className="mt-0.5 font-extrabold text-emerald-700">GRATIS / TERMASUK</div>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5">
                <div className="text-slate-500">Perangkat &amp; Pajak</div>
                <div className="mt-0.5 font-extrabold text-slate-900">Sewa ONT &amp; PPN 11%</div>
              </div>
              <div className="rounded-2xl bg-orange-50 border border-orange-200 p-3.5">
                <div className="text-orange-700">Jaminan Harga</div>
                <div className="mt-0.5 font-extrabold text-[#FF5500]">Harga Tetap Tak Berubah</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <TawkChatButton
                trackingSource="apartment_page_daftar"
                packageName="Paket Apartemen & Close Area (Prabayar)"
                className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Daftar via Live Chat</span>
              </TawkChatButton>
              <Link
                href="/apartemen-prabayar"
                className="inline-flex items-center justify-center rounded-full border border-sky-300 bg-sky-50 px-5 py-3 text-sm font-bold text-sky-800 hover:bg-sky-100 transition-colors"
              >
                Panduan Prabayar Rp 297rb
              </Link>
              <Link
                href="/berlangganan"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
              >
                Formulir Online
              </Link>
            </div>
          </div>
        </section>

        {/* Bulanan */}
        <section>
          <div className="mb-6">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 uppercase">
              Pembayaran Bulanan (/Bulan)
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1A1D20]">
              Stream — Paket Internet Only (Apartemen &amp; Close Area)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {monthlyPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>

        {/* Yearly */}
        <section id="yearly">
          <div className="mb-6">
            <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-800 uppercase">
              Pembayaran Tahunan • Yearly (/Tahun)
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1A1D20]">
              Stream — Paket Internet Only (Yearly) Lebih Hemat
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {yearlyPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>

        <ApartmentDirectoryClient />
      </div>
    </div>
  );
}
