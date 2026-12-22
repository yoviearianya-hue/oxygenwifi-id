import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { SubscriptionWizardClient } from '@/components/SubscriptionWizardClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/berlangganan`;

const REGISTRATION_STEPS = [
  {
    step: '01',
    title: 'Pilih Paket & Segmen Hunian',
    desc: 'Tentukan kebutuhan rumah tapak (Promo Nataru 2026 Oxylite 10–75 Mbps atau Stream 75–400 Mbps) maupun unit apartemen prabayar tanpa kontrak 1 tahun.',
  },
  {
    step: '02',
    title: 'Verifikasi Jalur ODP Alamat (5 Menit)',
    desc: 'Tim sales memvalidasi alamat lengkap, RT/RW, atau nama tower apartemen Anda terhadap titik port ODP/FAT terdekat.',
  },
  {
    step: '03',
    title: 'Penjadwalan & Instalasi Teknisi',
    desc: 'Teknisi menarik kabel 100% fiber optik (FTTH), memasang modem ONT dual-band, serta menguji redaman sinyal dan kecepatan di tempat.',
  },
  {
    step: '04',
    title: 'Aktivasi & Pembayaran Kanal Resmi',
    desc: 'Koneksi aktif True Unlimited tanpa FUP dengan pembayaran transparan melalui Virtual Account bank, QRIS, e-wallet, atau gerai ritel resmi.',
  },
];

const REGISTRATION_FAQS = [
  {
    question: 'Dokumen apa saja yang diperlukan untuk mendaftar pasang WiFi Oxygen.id?',
    answer:
      'Calon pelanggan cukup menyiapkan foto KTP/identitas aktif, alamat pemasangan lengkap disertai nomor WhatsApp dan email aktif, serta surat Izin Kerja Teknisi (IKT) dari pengelola gedung khusus untuk pemasangan di unit apartemen tertentu.',
  },
  {
    question: 'Apakah saya harus langsung membayar saat mengisi formulir pendaftaran online?',
    answer:
      'Tidak. Pengisian formulir pendaftaran online digunakan untuk verifikasi ketersediaan jalur ODP alamat Anda terlebih dahulu. Pembayaran dilakukan melalui kanal resmi Oxygen.id setelah alamat dinyatakan ter-cover dan siap pasang.',
  },
  {
    question: 'Bagaimana jika setelah registrasi ternyata jalur kabel di rumah saya tidak bisa dipasang?',
    answer:
      'OxygenWiFi.id menjamin pengembalian dana 100% tanpa potongan (maksimal 14 hari kerja) apabila pemasangan tidak dapat diselesaikan karena keterbatasan slot port ODP, jarak kabel, atau kendala izin jalur lapangan.',
  },
  {
    question: 'Bisakah saya mengganti pilihan kecepatan paket sebelum teknisi datang memasang?',
    answer:
      'Bisa. Sebelum aktivasi dilakukan, Anda dapat berkonsultasi ulang dengan tim sales via Live Chat atau WhatsApp 0817 9088 885 untuk menyesuaikan kecepatan maupun memilih Promo Nataru 2026 Oxylite (10–75 Mbps all-in pajak).',
  },
];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    package?: string;
    category?: string;
    segment?: string;
    address?: string;
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasQuery = Boolean(params.package || params.category || params.segment || params.address);

  return {
    title: 'Berlangganan — Pendaftaran Pelanggan Baru OxygenWiFi.id',
    description:
      'Daftar berlangganan internet rumah dan apartemen 100% Fiber Optic OxygenWiFi.id dalam 4 langkah mudah, bebas FUP, dengan Jaminan Pengembalian Dana 100%.',
    alternates: {
      canonical: PAGE_URL,
    },
    robots: hasQuery ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: 'Daftar Berlangganan WiFi Oxygen.id Online | OxygenWiFi.id',
      description:
        'Formulir pendaftaran resmi pasang baru WiFi rumah Stream 75–400 Mbps & Apartemen Prabayar tanpa FUP dengan garansi uang kembali 100%.',
      url: PAGE_URL,
      siteName: SITE_CONFIG.brandName,
      locale: 'id_ID',
      type: 'website',
    },
  };
}

export default async function BerlanggananPage({
  searchParams,
}: {
  searchParams: Promise<{
    package?: string;
    category?: string;
    segment?: string;
    address?: string;
  }>;
}) {
  const params = await searchParams;
  const cms = await readCmsStore();
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Berlangganan', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: REGISTRATION_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(schemaGraph) }}
      />
      <PageHeroBanner
        badgeText="Registrasi Daring"
        badgeIcon={<UserPlus className="h-3.5 w-3.5" />}
        title="Berlangganan Internet Unlimited OxygenWiFi.id"
        subtitle="Lengkapi 4 langkah pendaftaran di bawah ini untuk menjadwalkan instalasi internet 100% Fiber Optic di rumah atau apartemen Anda."
        bgImage="/images/banners/hero-main-bg.jpg"
        compact
      />

      <div className="oxy-container mt-8 space-y-12">
        <SubscriptionWizardClient
          packages={cms.packages}
          initialPackageId={params.package}
          initialCategory={params.category}
          initialSegment={params.segment === 'apartemen' ? 'apartemen' : 'rumah'}
          initialAddress={params.address || ''}
        />

        {/* Alur Pemasangan & Jaminan Transparan */}
        <section className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Jaminan Pengembalian Dana 100%
            </span>
            <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              Alur Pemasangan WiFi Oxygen.id dari Registrasi Hingga Aktif
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Seluruh proses pendaftaran hingga aktivasi jaringan 100% fiber optik dipandu transparan
              oleh tim resmi tanpa biaya tersembunyi. Sebelum mendaftar, Anda juga dapat mempelajari{' '}
              <Link
                href="/hot-news/cara-cek-jalur-odp-fiber-optic-sebelum-pasang-wifi"
                className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200]"
              >
                cara cek jalur ODP fiber optic sebelum pasang WiFi
              </Link>{' '}
              atau melihat{' '}
              <Link
                href="/promo-nataru-2026"
                className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200]"
              >
                Promo Nataru 2026 Oxylite (Mulai Rp 116.550/bln)
              </Link>
              .
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REGISTRATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 space-y-2"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#C23B00] text-xs font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="text-sm font-extrabold text-[#1A1D20]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs text-slate-700">
            <li className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>100% Fiber Optic True Unlimited Tanpa FUP</span>
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>Modem WiFi ONT Dipinjamkan Selama Berlangganan</span>
            </li>
            <li className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>Garansi Refund 100% Jika Instalasi Gagal</span>
            </li>
          </ul>
        </section>

        {/* FAQ Pendaftaran */}
        <section
          aria-labelledby="faq-berlangganan"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-5"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              FAQ Pendaftaran
            </span>
            <h2 id="faq-berlangganan" className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              Pertanyaan Umum Seputar Daftar Pasang Baru Oxygen.id
            </h2>
          </div>
          <div className="space-y-3">
            {REGISTRATION_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
              >
                <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#C23B00]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
          <div className="pt-3 flex flex-wrap gap-3">
            <Link
              href="/paket"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 transition-colors"
            >
              <span>Bandingkan Semua Paket</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/kalkulator-wifi"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hitung Kebutuhan Mbps</span>
            </Link>
            <Link
              href="/faq-pemasangan"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
            >
              <span>Syarat &amp; FAQ Pemasangan</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
