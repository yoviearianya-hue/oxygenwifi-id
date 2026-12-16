import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  ChevronDown,
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { ContactFormClient } from '@/components/ContactFormClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppLogo } from '@/components/BrandLogos';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const PAGE_URL = `${BASE_URL}/bantuan/hubungi-kami`;

export const metadata: Metadata = {
  title: 'Hubungi Kami — Live Chat & WhatsApp Resmi Yovi Oxygen (OxygenWiFi.id)',
  description: `Hubungi sales resmi ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}) via Live Chat atau WhatsApp untuk cek ODP alamat, daftar WiFi Oxygen.id, Promo 12.12, dan bantuan pelanggan.`,
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Hubungi Kami — Live Chat & WhatsApp Resmi OxygenWiFi.id',
    description: `Layanan resmi cek ODP alamat, pendaftaran WiFi rumah & apartemen prabayar, serta klaim Promo 12.12 bersama ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}).`,
    url: PAGE_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
  },
};

const CONTACT_SERVICES = [
  {
    icon: MapPin,
    title: 'Cek Jalur ODP & Jangkauan Alamat (5 Menit)',
    desc: 'Kirim nama jalan, RT/RW, atau pin sharelock Google Maps rumah Anda untuk mengecek slot port fiber optik ODP/FAT secara real-time sebelum mendaftar.',
  },
  {
    icon: Sparkles,
    title: 'Klaim Promo 12.12 & Oxygen Circle (MGM)',
    desc: 'Konsultasi simulasi paket Stream 300–400 Mbps skema Advance Payment 3 Get 1 / 12 Get 12, Add-On Vidio Platinum, hingga referral potongan Rp 100.000.',
  },
  {
    icon: Building2,
    title: 'Pemasangan Apartemen & Izin Building Management',
    desc: 'Bantuan pengecekan tower apartemen/close area prabayar mulai Rp 297rb/bln tanpa kontrak 1 tahun serta panduan dokumen Izin Kerja Teknisi (IKT).',
  },
  {
    icon: Wrench,
    title: 'Bantuan Teknis, Pembayaran & Tiket Dukungan',
    desc: 'Panduan pengaturan modem ONT dual-band 2.4/5 GHz, informasi kanal pembayaran Virtual Account/QRIS, hingga pelaporan tiket bantuan pelanggan.',
  },
];

const CONTACT_FAQS = [
  {
    question: 'Data apa saja yang sebaiknya disiapkan saat menghubungi sales untuk cek area pemasangan?',
    answer:
      'Siapkan alamat lengkap (nama jalan, nomor rumah/blok, RT/RW, kelurahan, kecamatan), pin sharelock Google Maps di depan rumah atau nama tower apartemen, serta perkiraan jumlah perangkat di rumah agar tim sales dapat mengecek port ODP sekaligus merekomendasikan kecepatan Mbps yang tepat.',
  },
  {
    question: 'Apakah pengecekan jangkauan jaringan dan konsultasi paket di OxygenWiFi.id dikenai biaya?',
    answer:
      'Tidak. Pengecekan ketersediaan jaringan fiber optik ODP maupun konsultasi pemilihan paket melalui Live Chat, WhatsApp resmi 0817 9088 885, dan formulir tiket online sepenuhnya gratis tanpa komitmen awal.',
  },
  {
    question: 'Kapan jam operasional layanan Live Chat, WhatsApp, dan kantor pusat Oxygen.id?',
    answer:
      'Layanan konsultasi pendaftaran via Live Chat & WhatsApp serta dukungan NOC siap melayani setiap hari (24 jam / 7 hari untuk pelaporan gangguan), sedangkan jam operasional kantor pusat PT Ekamas Mora Republik Tbk di Tebet, Jakarta Selatan adalah Senin–Jumat pukul 08:30–17:30 WIB.',
  },
  {
    question: 'Bagaimana jaminan keamanan transaksi bila lokasi ternyata belum dapat dipasang?',
    answer:
      'Setiap pendaftaran resmi melalui kanal OxygenWiFi.id dilindungi Jaminan Pengembalian Dana 100% tanpa potongan apabila setelah survei lapangan instalasi kabel fiber tidak dapat dilakukan.',
  },
];

export default function HubungiKamiPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Hubungi Kami', item: PAGE_URL },
        ],
      },
      {
        '@type': 'ContactPage',
        '@id': `${PAGE_URL}#contact-page`,
        url: PAGE_URL,
        name: 'Hubungi Kami — OxygenWiFi.id',
        description: `Kanal kontak resmi Live Chat & WhatsApp ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}) untuk pendaftaran WiFi Oxygen.id dan layanan pelanggan.`,
        mainEntity: { '@id': `${BASE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: CONTACT_FAQS.map((faq) => ({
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
        badgeText="Live Chat Sales Resmi • Online"
        badgeIcon={<MessageCircle className="h-4 w-4" />}
        badgeTone="orange"
        title="Hubungi Kami"
        subtitle={
          <>
            Seluruh pertanyaan pendaftaran baru, program MGM Oxygen Circle, jangkauan lokasi, dan
            layanan pelanggan dilayani langsung oleh tim{' '}
            <strong className="text-white">{SITE_CONFIG.contactPersonName}</strong> via Live Chat.
          </>
        }
        bgImage="/images/banners/banner-oxygen-circle.jpg"
      />

      <div className="oxy-container mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Live Chat Contact Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-xs space-y-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                Live Chat &amp; Kontak Resmi • {SITE_CONFIG.contactPersonName}
              </p>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-3 text-2xl font-extrabold text-[#1A1D20] hover:text-[#12783C] transition-colors"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 p-1.5 border border-emerald-200 shadow-xs">
                  <WhatsAppLogo className="h-8 w-8" />
                </span>
                <span>{SITE_CONFIG.contactPhoneDisplay}</span>
              </a>
              <p className="mt-2 text-xs text-slate-600">
                Respon cepat untuk pasang WiFi baru (Stream 75–400 Mbps), apartemen prabayar tanpa
                kontrak, pengajuan referral Oxygen Circle (Rp 100.000), maupun bantuan teknis —
                via Live Chat atau nomor WhatsApp resmi di atas.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <TawkChatButton
                  trackingSource="hubungi_kami_live_chat"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Live Chat di Website (Online)</span>
                </TawkChatButton>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#12783C] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors shadow-sm"
                >
                  <WhatsAppLogo framed className="h-4 w-4" />
                  <span>Chat WhatsApp • {SITE_CONFIG.contactPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF5500]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  Kantor Pusat ({SITE_CONFIG.parentGroup})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  <strong>{SITE_CONFIG.legalCorporateName}</strong> — {SITE_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">Jam Operasional</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Layanan WhatsApp &amp; NOC 24 Jam / 7 Hari • Kantor Pusat: Senin – Jumat (08:30 –
                  17:30 WIB)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Ticket Form */}
        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>

      {/* Rich Service Routing Guide + FAQ + Cross Links */}
      <div className="oxy-container mt-12 space-y-10">
        <section className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Layanan Pelanggan &amp; Sales Resmi
            </span>
            <h2 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              Apa Saja yang Bisa Dibantu Tim Resmi OxygenWiFi.id?
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Baik Anda calon pelanggan baru yang ingin memastikan titik ODP di rumah maupun
              pelanggan aktif yang membutuhkan panduan administrasi, seluruh permintaan ditangani
              langsung oleh tim resmi tanpa perantara tidak resmi.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONTACT_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 flex items-start gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#C23B00]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#1A1D20]">{svc.title}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="faq-hubungi-kami"
          className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs space-y-5"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-800">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              FAQ Layanan Kontak
            </span>
            <h2 id="faq-hubungi-kami" className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              Pertanyaan Umum Sebelum Menghubungi Tim Sales
            </h2>
          </div>
          <div className="space-y-3">
            {CONTACT_FAQS.map((faq, idx) => (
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
        </section>

        <section aria-label="Pintasan layanan cepat" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/paket"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] transition-colors flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-extrabold text-[#C23B00] uppercase">Katalog Resmi</div>
              <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20] group-hover:text-[#C23B00]">
                Daftar Harga Paket Oxygen WiFi
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-[#C23B00]" aria-hidden="true" />
          </Link>
          <Link
            href="/kalkulator-wifi"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-600 transition-colors flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-extrabold text-emerald-700 uppercase flex items-center gap-1">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Simulasi Mbps
              </div>
              <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20] group-hover:text-emerald-700">
                Hitung di Kalkulator WiFi
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-emerald-700" aria-hidden="true" />
          </Link>
          <Link
            href="/faq-pemasangan"
            className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-sky-600 transition-colors flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-extrabold text-sky-700 uppercase">Panduan Pasang</div>
              <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20] group-hover:text-sky-700">
                Syarat Pemasangan &amp; Ketentuan ONT
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 text-slate-400 group-hover:text-sky-700" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
