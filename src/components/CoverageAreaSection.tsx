import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Compass,
  Globe2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppLogo } from '@/components/BrandLogos';

interface CoverageRegion {
  id: string;
  badge: string;
  title: string;
  areas: string;
  note: string;
  accent: string;
  icon: 'pin' | 'building' | 'compass' | 'globe';
}

const COVERAGE_REGIONS: CoverageRegion[] = [
  {
    id: 'jaksel',
    badge: 'Prioritas Utama',
    title: 'Jakarta Selatan',
    areas:
      'Koridor Mampang Prapatan, Tendean, Tebet, Pancoran, Kuningan, Kemang, Kalibata, Pasar Minggu, dan area residensial sekitarnya.',
    note: 'Tersedia jaringan FTTH perumahan maupun in-building apartemen & perkantoran.',
    accent: 'text-[#C23B00] bg-orange-50 border-orange-200/80',
    icon: 'pin',
  },
  {
    id: 'dki-lainnya',
    badge: 'DKI Jakarta',
    title: 'Jakarta Timur, Pusat, Barat & Utara',
    areas:
      'Mencakup kawasan perumahan, cluster, serta gedung apartemen di Jakarta Timur, Jakarta Pusat, Jakarta Barat, dan Jakarta Utara.',
    note: 'Dukungan paket Stream perumahan & Apartemen Prabayar tanpa kontrak 1 tahun.',
    accent: 'text-sky-700 bg-sky-50 border-sky-200/80',
    icon: 'building',
  },
  {
    id: 'bandung-cimahi',
    badge: 'Jawa Barat',
    title: 'Bandung & Cimahi',
    areas:
      'Jangkauan jaringan fiber optik untuk perumahan, komplek residensial, dan hunian aktif di wilayah Kota Bandung, Kabupaten Bandung, serta Cimahi.',
    note: 'Koneksi 100% fiber optik unlimited tanpa FUP untuk WFH, keluarga, & gaming.',
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
    icon: 'compass',
  },
  {
    id: 'bodetabek-nasional',
    badge: 'Ekspansi Fiber',
    title: 'Bodetabek & Kota Besar Lainnya',
    areas:
      'Bogor, Depok, Tangerang, Tangerang Selatan (BSD City & Gading Serpong), Bekasi, serta perluasan jaringan di kota besar lainnya di Indonesia.',
    note: 'Verifikasi ketersediaan port ODP terdekat dilakukan secara real-time oleh tim sales.',
    accent: 'text-indigo-700 bg-indigo-50 border-indigo-200/80',
    icon: 'globe',
  },
];

function RegionIcon({ icon }: { icon: CoverageRegion['icon'] }) {
  switch (icon) {
    case 'building':
      return <Building2 className="h-5 w-5" aria-hidden="true" />;
    case 'compass':
      return <Compass className="h-5 w-5" aria-hidden="true" />;
    case 'globe':
      return <Globe2 className="h-5 w-5" aria-hidden="true" />;
    default:
      return <MapPin className="h-5 w-5" aria-hidden="true" />;
  }
}

interface CoverageAreaSectionProps {
  variant?: 'full' | 'compact';
  trackingPrefix?: string;
}

export function CoverageAreaSection({
  variant = 'full',
  trackingPrefix = 'paket',
}: CoverageAreaSectionProps) {
  const isCompact = variant === 'compact';

  return (
    <section
      id="cakupan-area"
      aria-labelledby={`${trackingPrefix}-coverage-heading`}
      className={
        isCompact
          ? 'py-12 bg-white border-t border-slate-200/80 scroll-mt-24'
          : 'rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs space-y-6 scroll-mt-24'
      }
    >
      <div className={isCompact ? 'oxy-container space-y-6' : 'space-y-6'}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Jaringan 100% Fiber Optik
            </span>
            <h2
              id={`${trackingPrefix}-coverage-heading`}
              className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#1A1D20] tracking-tight"
            >
              Cakupan Area Jaringan Oxygen WiFi
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Layanan internet rumah &amp; apartemen Oxygen.id hadir di berbagai koridor utama
              Jabodetabek, <strong>Tendean &amp; Jakarta Selatan</strong>,{' '}
              <strong>Bandung &amp; Cimahi</strong>, hingga kota besar lainnya. Pengecekan titik
              tiang ODP dilakukan secara real-time agar akurasi jaringan selalu up-to-date.
            </p>
          </div>

          {isCompact && (
            <Link
              href="/paket#cakupan-area"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#C23B00] hover:underline shrink-0"
            >
              <span>Lihat tarif Oxygen internet &amp; detail area</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COVERAGE_REGIONS.map((region) => (
            <article
              key={region.id}
              className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 flex flex-col justify-between gap-3 hover:border-[#C23B00]/60 hover:bg-white hover:shadow-md transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${region.accent}`}
                  >
                    <RegionIcon icon={region.icon} />
                  </div>
                  <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-700">
                    {region.badge}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#1A1D20] leading-snug">
                  {region.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">{region.areas}</p>
              </div>
              {!isCompact && (
                <p className="pt-2.5 border-t border-slate-200/80 text-[11px] font-medium text-slate-500 leading-relaxed">
                  {region.note}
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Direct Live Chat ODP Verification CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#0F172A] p-5 sm:p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-lg border border-slate-800">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Verifikasi Slot ODP Real-Time • Tanpa Database Statis</span>
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
              Ingin Pastikan Alamat Rumah atau Apartemen Anda Sudah Ter-Cover?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Kirim nama jalan, RT/RW, atau nama gedung (misalnya area Tendean, Mampang, Tebet,
              Bandung, atau Bodetabek) untuk pengecekan langsung port ODP bersama tim sales resmi{' '}
              {SITE_CONFIG.contactPersonName}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <TawkChatButton
              trackingSource={`${trackingPrefix}_coverage_cek_odp`}
              trackingEvent="click_cek_area"
              packageName="Cek Ketersediaan ODP Alamat"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Cek Ketersediaan ODP Alamat Anda</span>
            </TawkChatButton>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#12783C] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
            >
              <WhatsAppLogo framed className="h-3.5 w-3.5" />
              <span>WA {SITE_CONFIG.contactPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
