import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { sanitizeBasicHtml, toSafeUrl } from '@/lib/security';
import { toWebpSrc, SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { ShareButtonClient } from '@/components/ShareButtonClient';
import { OxygenPoweredLogo } from '@/components/BrandLogos';
import { TawkChatButton } from '@/components/TawkChatButton';

export const dynamic = 'force-dynamic';

interface PromoExtraContent {
  summaryHeading: string;
  summaryParagraphs: string[];
  highlights: Array<{ label: string; value: string; note: string }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ href: string; label: string; desc: string }>;
}

const PROMO_EXTRAS: Record<string, PromoExtraContent> = {
  'apartemen-close-area-prabayar': {
    summaryHeading: 'Kenapa Promo Apartemen & Close Area Prabayar Lebih Aman untuk Penyewa?',
    summaryParagraphs: [
      'Penghuni apartemen, studio, maupun kawasan hunian terpadu (close area) kerap terhambat aturan kontrak pascabayar 12 bulan dengan denda putus dini. Program Apartemen & Close Area Prabayar Oxygen.id menghadirkan akses 100% fiber optik mulai Rp 297.000/bulan dengan sistem bayar di muka yang fleksibel, sudah termasuk gratis biaya instalasi (normal Rp 400.000), peminjaman modem ONT WiFi, dan PPN 11%.',
      'Tersedia pilihan kecepatan 75 Mbps (Rp 297.000/bln), 100 Mbps (Rp 350.000/bln), 150 Mbps (Rp 450.000/bln), hingga 200 Mbps (Rp 540.000/bln), seluruhnya True Unlimited tanpa FUP. Bagi penghuni yang menetap penuh selama satu tahun, tersedia opsi Prabayar Yearly (bayar setara 10 bulan untuk 12 bulan aktif) yang menghemat hingga Rp 1.080.000 per tahun.',
    ],
    highlights: [
      { label: 'Tarif Mulai', value: 'Rp 297.000 / bln', note: 'Sudah termasuk PPN 11% & sewa ONT' },
      { label: 'Biaya Instalasi', value: 'GRATIS', note: 'Hemat biaya pasang normal Rp 400.000' },
      { label: 'Ikatan Kontrak', value: 'Tanpa Kontrak 1 Thn', note: 'Bebas berhenti saat selesai masa sewa' },
    ],
    faqs: [
      {
        question: 'Apakah promo Apartemen & Close Area Prabayar benar-benar gratis instalasi dan sewa modem?',
        answer:
          'Ya. Untuk paket Apartemen & Close Area Prabayar Oxygen.id, biaya instalasi standar (normal Rp 400.000) digratiskan dan perangkat modem ONT WiFi dipinjamkan tanpa biaya sewa tambahan selama berlangganan aktif.',
      },
      {
        question: 'Apakah saya dikenai denda jika pindah apartemen sebelum 12 bulan?',
        answer:
          'Tidak. Skema prabayar bulanan tidak mengikat Anda dalam kontrak minimum 12 bulan. Jika masa sewa unit selesai, Anda cukup tidak memperpanjang masa aktif bulan berikutnya dan mengembalikan perangkat ONT sesuai prosedur.',
      },
      {
        question: 'Bagaimana cara mengecek apakah gedung apartemen saya sudah ter-cover promo ini?',
        answer:
          'Hubungi tim sales melalui Live Chat atau WhatsApp resmi dengan menyebutkan nama gedung apartemen dan nomor tower Anda. Tim kami memverifikasi jalur fiber gedung secara real-time dalam 3–5 menit.',
      },
    ],
    relatedLinks: [
      {
        href: '/apartemen-prabayar',
        label: 'Halaman Lengkap WiFi Apartemen Prabayar',
        desc: 'Cek direktori area & cluster apartemen terjangkau beserta perbandingan bulanan vs yearly.',
      },
      {
        href: '/faq-pemasangan',
        label: 'Syarat Izin Gedung (BM) & Ketentuan ONT',
        desc: 'Pelajari alur izin kerja teknisi apartemen dan jaminan pengembalian dana 100%.',
      },
      {
        href: '/kalkulator-wifi',
        label: 'Kalkulator Kecepatan WiFi Unit',
        desc: 'Hitung apakah unit Anda cocok memakai 75, 100, 150, atau 200 Mbps.',
      },
    ],
  },
  'wifi-rumah-super-cepat-stream': {
    summaryHeading: 'Keunggulan Paket Perumahan Stream 75–400 Mbps 100% Fiber Tanpa FUP',
    summaryParagraphs: [
      'Promo WiFi Rumah Super Cepat Stream dirancang untuk rumah tapak dan keluarga modern yang menjalankan banyak aktivitas online secara bersamaan—mulai dari rapat WFH, kelas daring, streaming Smart TV 4K, gaming kompetitif, hingga kamera CCTV cloud 24 jam. Seluruh jajaran paket Stream (75 Mbps Rp 185.000/bln, 100 Mbps Rp 199.000/bln, 200 Mbps Rp 242.000/bln, 300 Mbps Rp 306.000/bln, hingga 400 Mbps Rp 356.000/bln sebelum PPN) berjalan di infrastruktur 100% Fiber to the Home (FTTH).',
      'Berbeda dengan paket konvensional yang menurunkan kecepatan secara drastis di minggu ketiga saat ambang kuota terlewati, jaringan Stream menerapkan kebijakan True Unlimited tanpa FUP. Untuk pilihan paket ekonomis all-in pajak (Area Jawa & Non-Jawa), tersedia juga Oxylite 10–75 Mbps mulai Rp 116.550/bln serta Promo Desember Stream 200/300/400 bulan kedua hanya Rp 134.561.',
    ],
    highlights: [
      { label: 'Harga Mulai', value: 'Rp 185.000 / bln', note: 'Stream 75 Mbps (Bln ke-2 Rp 134.561 u/ 200–400)' },
      { label: 'Kebijakan Kuota', value: 'True Unlimited', note: 'Tanpa FUP & tanpa throttling akhir bulan' },
      { label: 'Jaminan Pasang', value: 'Refund 100%', note: 'Dana kembali penuh bila lokasi belum ter-cover' },
    ],
    faqs: [
      {
        question: 'Paket Stream berapa Mbps yang paling cocok untuk keluarga dengan 8–12 perangkat?',
        answer:
          'Untuk 8–12 perangkat aktif (smartphone, laptop WFH, Smart TV 4K, dan 2 kamera CCTV cloud), paket Stream 100 Promo (Rp 199.000/bln) hingga Stream 200 Mbps (Rp 242.000/bln, bulan kedua Rp 134.561 s.d. 31 Des 2026) memberikan kenyamanan stabil. Bila menginginkan tarif all-in pajak di Area Jawa, tersedia juga Oxylite 75 Mbps (Upgrade) Rp 152.070/bln.',
      },
      {
        question: 'Apakah kecepatan paket Stream akan turun di akhir bulan jika pemakaian melewati 1 TB?',
        answer:
          'Tidak. Seluruh paket perumahan Stream Oxygen.id adalah 100% Fiber Optic True Unlimited tanpa FUP sehingga tidak ada pemotongan kecepatan otomatis berdasarkan total akumulasi data bulanan.',
      },
      {
        question: 'Bagaimana alur pendaftaran promo WiFi Rumah Stream agar teknisi cepat datang?',
        answer:
          'Klik tombol Live Chat atau WhatsApp resmi, kirimkan alamat lengkap beserta pin sharelock Google Maps rumah Anda untuk pengecekan titik ODP dalam 5 menit, lalu pilih paket Stream dan jadwal kunjungan teknisi.',
      },
    ],
    relatedLinks: [
      {
        href: '/paket/stream',
        label: 'Katalog Lengkap Paket Stream 75–400 Mbps',
        desc: 'Bandingkan seluruh kecepatan dan fitur paket perumahan fiber optik tanpa FUP.',
      },
      {
        href: '/promo-nataru-2026',
        label: 'Promo Nataru 2026 Oxylite (Mulai Rp 116.550/Bln)',
        desc: 'Paket Oxylite 10–75 Mbps harga flat all-in pajak, gratis pasang & sewa ONT khusus Pulau Jawa.',
      },
      {
        href: '/kalkulator-wifi',
        label: 'Kalkulator Kebutuhan Kecepatan WiFi',
        desc: 'Ukur kebutuhan Mbps ideal berdasarkan jumlah perangkat dan lantai rumah Anda.',
      },
    ],
  },
  'home-base': {
    summaryHeading: 'Mengenal Promo Home Base: Jaringan Fiber Prioritas di Kawasan Residensial',
    summaryParagraphs: [
      'Program Promo Home Base Oxygen.id merupakan penawaran khusus untuk kawasan hunian dan lingkungan residensial tertentu yang telah terhubung langsung dengan titik distribusi jaringan fiber optik (ODP/FAT) Oxygen.id. Karena infrastruktur lokal sudah siap di ruas jalan lingkungan tersebut, proses verifikasi alamat hingga penjadwalan teknisi berlangsung lebih ringkas dan efisien.',
      'Pelanggan di area Home Base tetap menikmati kualitas standar penuh Oxygen.id: koneksi 100% fiber optik True Unlimited tanpa FUP, peminjaman perangkat modem WiFi ONT selama masa berlangganan aktif, dukungan teknis 24 jam, serta jaminan pengembalian dana 100% apabila kondisi teknis lapangan tidak memungkinkan penarikan kabel.',
    ],
    highlights: [
      { label: 'Fokus Area', value: 'Cluster & Residensial', note: 'Jalur ODP fiber siap tarik di lingkungan' },
      { label: 'Stabilitas Koneksi', value: '100% Fiber FTTH', note: 'True Unlimited tanpa batasan kuota FUP' },
      { label: 'Cek Jangkauan', value: 'Real-Time 5 Menit', note: 'Verifikasi pin lokasi langsung via Live Chat' },
    ],
    faqs: [
      {
        question: 'Bagaimana cara mengetahui apakah rumah saya masuk dalam zona Promo Home Base?',
        answer:
          'Cukup kirimkan nama perumahan, RT/RW, nomor rumah, dan sharelock Google Maps melalui tombol Live Chat di halaman ini. Tim sales kami akan memeriksa peta ODP Home Base untuk lokasi Anda secara langsung.',
      },
      {
        question: 'Apa perbedaan layanan di zona Home Base dengan paket Stream reguler?',
        answer:
          'Kualitas jaringan fiber optik tanpa FUP dan dukungan teknisnya sama persis. Zona Home Base memperoleh penawaran promo wilayah tertentu atau percepatan penjadwalan pemasangan karena jalur ODP sudah tersedia di area sekitar.',
      },
      {
        question: 'Berapa lama proses pemasangan setelah alamat Home Base dinyatakan ter-cover?',
        answer:
          'Setelah data registrasi lengkap dan slot port ODP terkonfirmasi tersedia, jadwal kunjungan teknisi umumnya dapat diatur dalam 1–3 hari kerja sesuai ketersediaan waktu Anda di rumah.',
      },
    ],
    relatedLinks: [
      {
        href: '/paket',
        label: 'Daftar Lengkap Tarif & Paket Oxygen WiFi',
        desc: 'Tinjau seluruh pilihan paket rumah dan apartemen beserta cakupan area layanan.',
      },
      {
        href: '/hot-news/cara-cek-jalur-odp-fiber-optic-sebelum-pasang-wifi',
        label: 'Panduan Cek Jalur ODP Fiber Optic',
        desc: 'Pahami cara kerja kotak ODP, jarak kabel ideal, dan checklist sebelum teknisi datang.',
      },
      {
        href: '/faq-pemasangan',
        label: 'Syarat Pemasangan & Jaminan Refund 100%',
        desc: 'Cek syarat instalasi, peminjaman perangkat ONT, dan kanal pembayaran resmi.',
      },
    ],
  },
  'oxygen-circle-mgm': {
    summaryHeading: 'Cara Kerja Program Referral Oxygen Circle (Member Get Member) Hemat Rp 100.000',
    summaryParagraphs: [
      'Oxygen Circle adalah program apresiasi Member Get Member (MGM) resmi bagi pelanggan aktif Oxygen.id yang merekomendasikan pemasangan internet fiber ke tetangga, kerabat, atau rekan kerja di area ter-cover. Untuk setiap referensi yang berhasil terpasang dan aktif, pelanggan perekomendasi berhak memperoleh potongan tagihan sebesar Rp 100.000.',
      'Semakin banyak tetangga di satu kompleks atau lantai apartemen yang mendaftar menggunakan data referensi Anda, semakin besar penghematan tagihan bulanan yang bisa dikumpulkan. Seluruh pengajuan dan pengecekan status pemasangan tetangga dibantu langsung oleh tim sales resmi agar proses pencatatan referral berjalan transparan.',
    ],
    highlights: [
      { label: 'Reward Referral', value: 'Potongan Rp 100.000', note: 'Per tetangga/rekan yang berhasil aktif' },
      { label: 'Syarat Pengaju', value: 'Pelanggan Aktif', note: 'Cukup sertakan ID pelanggan saat mendaftarkan rekan' },
      { label: 'Cek Area Rekan', value: 'Gratis via Live Chat', note: 'Bantu pastikan alamat tetangga ter-cover ODP' },
    ],
    faqs: [
      {
        question: 'Kapan potongan tagihan Rp 100.000 Oxygen Circle diberikan kepada pelanggan?',
        answer:
          'Potongan tagihan Rp 100.000 diproses setelah calon pelanggan yang Anda rekomendasikan selesai terpasang, status layanan aktif, dan memenuhi verifikasi pembayaran periode awal sesuai syarat program Oxygen Circle.',
      },
      {
        question: 'Apakah saya bisa merekomendasikan lebih dari satu tetangga dalam bulan yang sama?',
        answer:
          'Bisa. Anda dapat mereferensikan beberapa tetangga, saudara, maupun penghuni apartemen lain selama alamat mereka berada di wilayah jangkauan jaringan Oxygen.id.',
      },
      {
        question: 'Bagaimana cara mendaftarkan tetangga melalui program Oxygen Circle?',
        answer:
          'Hubungi tim sales kami via Live Chat atau WhatsApp 0817 9088 885 sambil menyertakan nomor ID pelanggan Oxygen.id Anda serta alamat lengkap calon pelanggan yang direkomendasikan.',
      },
    ],
    relatedLinks: [
      {
        href: '/paket',
        label: 'Lihat Semua Paket WiFi Oxygen.id',
        desc: 'Bagikan daftar harga resmi Stream 75–400 Mbps & Apartemen Prabayar ke tetangga Anda.',
      },
      {
        href: '/bantuan/hubungi-kami',
        label: 'Hubungi Tim Sales Resmi Yovi Oxygen',
        desc: 'Daftarkan referral Oxygen Circle dan cek jangkauan lokasi rekan Anda.',
      },
      {
        href: '/promo-nataru-2026',
        label: 'Promo Nataru 2026 Oxylite',
        desc: 'Tarif flat all-in PPN 10–75 Mbps mulai Rp 116.550/bln tanpa FUP khusus Area Pulau Jawa.',
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = slug === 'mgm-july-2026' ? 'oxygen-circle-mgm' : slug;
  const cms = await readCmsStore();
  const promo = cms.promos.find((p) => p.slug === normalizedSlug || p.slug === slug);
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  if (!promo) {
    return {
      title: 'Promo Tidak Ditemukan',
      alternates: { canonical: `${baseUrl}/promo/${slug}` },
      robots: { index: false, follow: true },
    };
  }
  if (promo.slug === 'promo-12-12-oxygen') {
    return {
      title: promo.title,
      description: promo.excerpt,
      alternates: {
        canonical: `${baseUrl}/promo-nataru-2026`,
      },
      robots: {
        index: false,
        follow: true,
      },
    };
  }
  const canonicalUrl = `${baseUrl}/promo/${promo.slug}`;
  return {
    title: promo.title,
    description: promo.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: promo.title,
      description: promo.excerpt,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: 'id_ID',
      type: 'website',
      images: [
        {
          url: `${baseUrl}${toWebpSrc(promo.banner_desktop_url)}`,
          width: 1200,
          height: 675,
          alt: promo.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: promo.title,
      description: promo.excerpt,
      images: [`${baseUrl}${toWebpSrc(promo.banner_desktop_url)}`],
    },
  };
}

export default async function PromoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug === 'mgm-july-2026' ? 'oxygen-circle-mgm' : slug;
  const cms = await readCmsStore();
  const promo = cms.promos.find((p) => p.slug === normalizedSlug || p.slug === slug);

  if (!promo) {
    notFound();
  }

  if (promo.slug === 'promo-12-12-oxygen') {
    permanentRedirect('/promo-nataru-2026');
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}/promo/${promo.slug}`;
  const extra = PROMO_EXTRAS[promo.slug];
  const promoSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Promo', item: `${baseUrl}/promo` },
          { '@type': 'ListItem', position: 3, name: promo.title, item: canonicalUrl },
        ],
      },
      ...(extra
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonicalUrl}#faq`,
              mainEntity: extra.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const safeCtaUrl = toSafeUrl(promo.cta_target_url, '/berlangganan');
  const safeTermsHtml = sanitizeBasicHtml(promo.terms_and_conditions_html);
  const isWhatsAppCta = /(?:^|\/\/)(?:www\.|api\.)?(?:wa\.me|whatsapp\.com)(?:\/|\?|$)/i.test(
    safeCtaUrl
  );
  const isExternalCta =
    !isWhatsAppCta &&
    (safeCtaUrl.startsWith('http://') || safeCtaUrl.startsWith('https://'));
  const isSquareFlyer =
    promo.banner_desktop_url.includes('promo-oxygen-circle-mgm') ||
    promo.banner_desktop_url.includes('promo-apartemen-prabayar');

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(promoSchemaGraph) }}
      />
      <div className="relative bg-[#0B1120] text-white py-11 overflow-hidden border-b border-white/10">
        <img
          src="/images/banners/banner-oxygen-circle.webp"
          alt=""
          width={1280}
          height={714}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090E1A]/95 via-[#0F172A]/88 to-[#0F172A]/60" />
        <div className="relative z-10 oxy-container flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <Link
              href="/promo"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-[#FF6B24]"
            >
              <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Promo
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-3 py-1 text-xs font-extrabold text-white">
                <Sparkles className="h-3.5 w-3.5" /> {promo.highlight_badge}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-orange-300" />
                Periode:{' '}
                {new Date(promo.start_date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                –{' '}
                {new Date(promo.end_date).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold max-w-3xl">{promo.title}</h1>
          </div>
          <div className="hidden lg:block shrink-0">
            <OxygenPoweredLogo surface="dark" />
          </div>
        </div>
      </div>

      <div className="oxy-container mt-8 max-w-4xl">
        <article className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
          <div
            className={`overflow-hidden ${
              isSquareFlyer
                ? 'bg-gradient-to-br from-orange-50 via-white to-emerald-50 p-4 sm:p-6 flex justify-center'
                : 'h-64 sm:h-80 bg-slate-900'
            }`}
          >
            <img
              src={toWebpSrc(promo.banner_desktop_url)}
              alt={promo.title}
              width={680}
              height={680}
              loading="lazy"
              decoding="async"
              className={
                isSquareFlyer
                  ? 'w-full max-w-[540px] rounded-2xl object-contain shadow-lg ring-1 ring-slate-200'
                  : 'h-full w-full object-cover'
              }
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <p className="text-base text-slate-700 leading-relaxed">{promo.excerpt}</p>

            <div>
              <h2 className="text-lg font-extrabold text-[#1A1D20] mb-4">
                Mekanisme Klaim Promo
              </h2>
              <ol className="space-y-3">
                {promo.claim_steps.map((stepText, idx) => (
                  <li key={stepText} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C23B00] text-xs font-extrabold text-white mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200">
              <h2 className="text-base font-extrabold text-[#1A1D20] mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-[#FF5500]" />
                Syarat &amp; Ketentuan Promo
              </h2>
              <div
                className="prose-oxy text-sm"
                dangerouslySetInnerHTML={{ __html: safeTermsHtml }}
              />
            </div>

            {extra && (
              <div className="space-y-8 pt-2 border-t border-slate-100">
                <section className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Ringkasan Keuntungan Promo
                  </div>
                  <h2 className="text-xl font-extrabold text-[#1A1D20]">{extra.summaryHeading}</h2>
                  {extra.summaryParagraphs.map((para) => (
                    <p key={para.slice(0, 32)} className="text-sm text-slate-700 leading-relaxed">
                      {para}
                    </p>
                  ))}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    {extra.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          {item.label}
                        </div>
                        <div className="mt-1 text-base font-extrabold text-[#C23B00]">
                          {item.value}
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-snug">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section aria-label="Pertanyaan umum promo" className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    FAQ Promo
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#1A1D20]">
                    Pertanyaan Umum Seputar {promo.title}
                  </h2>
                  <div className="space-y-2.5">
                    {extra.faqs.map((faq, idx) => (
                      <details
                        key={faq.question}
                        open={idx === 0}
                        className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
                      >
                        <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 text-sm font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                          <span>{faq.question}</span>
                          <ChevronDown
                            className="h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#C23B00]"
                            aria-hidden="true"
                          />
                        </summary>
                        <p className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>

                <section aria-label="Tautan terkait promo" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {extra.relatedLinks.map((rl) => (
                    <Link
                      key={rl.href}
                      href={rl.href}
                      className="group rounded-2xl bg-slate-50 border border-slate-200 p-4 hover:border-[#C23B00] hover:bg-white transition-all flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                          {rl.label}
                        </div>
                        <p className="mt-1 text-[11px] text-slate-600 leading-snug">{rl.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#C23B00]">
                        <span>Lihat Detail</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </section>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <ShareButtonClient title={promo.title} />
              <div className="flex flex-wrap gap-3">
                <TawkChatButton
                  trackingSource="promo_detail_cek_area"
                  trackingEvent="click_cek_area"
                  trackingParams={{ promo_slug: promo.slug }}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Cek Area (Live Chat)</span>
                </TawkChatButton>
                {isExternalCta ? (
                  <a
                    href={safeCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-7 py-2.5 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
                  >
                    <span>Klaim Promo Sekarang</span>
                  </a>
                ) : (
                  <TawkChatButton
                    trackingSource="promo_detail_klaim_daftar"
                    trackingParams={{ promo_slug: promo.slug }}
                    packageName={`Promo: ${promo.title}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Klaim via Live Chat</span>
                  </TawkChatButton>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
