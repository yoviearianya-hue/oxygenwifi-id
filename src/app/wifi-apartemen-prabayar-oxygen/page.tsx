import React from 'react';
import { headers } from 'next/headers';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG, formatIdr } from '@/lib/site-config';
import { toJsonLd } from '@/lib/structured-data';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TawkChatButton } from '@/components/TawkChatButton';
import { ApartmentDirectoryClient } from '@/components/ApartmentDirectoryClient';
import {
  TOTAL_APARTMENT_AREAS,
  TOTAL_APARTMENT_CLUSTERS,
} from '@/data/apartmentAreas';

export const dynamic = 'force-dynamic';

const PAGE_URL = 'https://oxygenwifi.id/apartemen-prabayar';

export const metadata: Metadata = {
  title: 'WiFi Apartemen Prabayar Oxygen Mulai Rp 297rb/Bln — Tanpa Kontrak 1 Tahun',
  description:
    'Paket internet apartemen prabayar Oxygen.id mulai Rp 297.000/bulan tanpa kontrak 1 tahun. Bebas FUP, sudah termasuk gratis instalasi Rp 400rb, sewa ONT, & PPN 11%. Cek daftar apartemen Jakarta.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'WiFi Apartemen Prabayar Oxygen 297rb/Bln Tanpa Kontrak | OxygenWiFi.id',
    description:
      'Solusi WiFi apartemen sistem prabayar fleksibel mulai Rp 297.000/bln (75–200 Mbps), bebas FUP, gratis instalasi, sewa ONT, PPN 11%, dan daftar apartemen di Jakarta.',
    url: PAGE_URL,
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: 'https://oxygenwifi.id/images/promo-apartemen-prabayar.jpg',
        width: 800,
        height: 1222,
        alt: 'Daftar Harga Paket WiFi Apartemen Prabayar OxygenWiFi.id mulai Rp 297.000',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WiFi Apartemen Prabayar Oxygen Mulai Rp 297rb/Bln',
    description:
      'Internet apartemen tanpa kontrak 1 tahun, bebas FUP, gratis instalasi Rp 400rb, sewa ONT & PPN 11%.',
    images: ['https://oxygenwifi.id/images/hero-fiber.jpg'],
  },
};

const APARTMENT_FAQS = [
  {
    question: 'Apa keuntungan WiFi Apartemen Prabayar dibanding paket pascabayar kontrak 1 tahun?',
    answer:
      'Pada skema prabayar bulanan, Anda membayar di awal periode pemakaian tanpa ikatan kontrak pascabayar 12 bulan. Ini sangat ideal untuk penyewa unit apartemen, ekspatriat, mahasiswa, atau pemilik unit yang masa tinggalnya fleksibel sehingga tidak terbebani denda penalti pemutusan kontrak jangka panjang.',
  },
  {
    question: 'Apakah harga mulai Rp 297.000/bulan sudah bersih termasuk PPN dan sewa modem?',
    answer:
      'Ya. Harga resmi paket Apartemen & Close Area Sistem Prabayar Oxygen.id (75 Mbps Rp 297rb, 100 Mbps Rp 350rb, 150 Mbps Rp 450rb, 200 Mbps Rp 540rb per bulan) sudah termasuk gratis biaya instalasi (normal Rp 400.000), sewa perangkat modem ONT WiFi, dan PPN 11% dengan harga tetap tidak berubah.',
  },
  {
    question: 'Area apartemen dan cluster mana saja yang tercakup layanan Oxygen.id?',
    answer:
      'Cakupan mencakup berbagai gedung apartemen, pusat komersial, dan cluster close area seperti jaringan ITC, Capitol Park Residence, Niffaro Park, South Hills Kuningan, Kensington Kelapa Gading, Mansion Pasar Baru, Apartment Cervino, Kemang Village Residence, The Wave Apartment, Ciputra International, Grand Kamala Lagoon, Summarecon Bekasi, Grand Dhika City Jatiwarna, Metland, Sinar Mas Land (BSD City), Symphonia, M Town, Pondok Hijau Golf, Gading Serpong, Aeropolis, hingga Evenciio & Louvin Jatinangor. Konfirmasikan unit/tower Anda melalui Live Chat.',
  },
  {
    question: 'Bagaimana jika saya berencana tinggal penuh setahun, apakah ada opsi lebih hemat?',
    answer:
      'Tersedia opsi Prabayar Yearly (bayar di muka 1 tahun) yang menghemat biaya setara 2 bulan langganan: 75 Mbps Rp 2.970.000/thn, 100 Mbps Rp 3.500.000/thn, 150 Mbps Rp 4.500.000/thn, dan 200 Mbps Rp 5.400.000/thn—juga sudah termasuk instalasi, sewa ONT, dan PPN 11%.',
  },
  {
    question: 'Apakah pemasangan di apartemen memerlukan izin pengelola gedung (BM)?',
    answer:
      'Untuk gedung apartemen yang sudah memiliki infrastruktur in-building fiber Oxygen.id, penarikan kabel ke unit jauh lebih cepat karena jalur shaft sudah tersedia. Tim kami akan memandu dokumen izin kerja (work permit) ke Building Management jika gedung mewajibkannya.',
  },
];

const EXTRA_JAKARTA_AREAS = [
  {
    region: 'Jakarta & Pusat Komersial',
    spots:
      'Capitol Park Residence, South Hills Kuningan, Niffaro Park, Apartment Cervino, Kemang Village Residence, The Wave Apartment, Ciputra International, Kensington Kelapa Gading, Mansion Pasar Baru, Lanud Halim, serta jaringan ITC & Harco.',
  },
  {
    region: 'BSD City, Gading Serpong & Tangerang',
    spots:
      'Sinar Mas Land (D\'Branz, Casa De Parco, Saveria, Marigold, Foresta, Greenwich Park, The Eminent, The Icon, The Avani, Tabebuya, The Mozia, The Zora, Tanakayu, Savasa), Symphonia, M Town Signature/Residence, Pondok Hijau Golf, Springs, Gading Serpong, Scientia, dan Aeropolis.',
  },
  {
    region: 'Bekasi, Depok, Bogor & Sekitarnya',
    spots:
      'Summarecon Bekasi, Grand Kamala Lagoon, Grand Dhika City Jatiwarna, Metland, Griya Timur Indah Tambun Selatan, Apartement Dave, Evenciio Apartemen, Mall Boxies Bogor, Teras Country, dan Apartemen Louvin Jatinangor.',
  },
];

export default async function WifiApartemenPrabayarPage() {
  const cms = await readCmsStore();
  const aptPackages = cms.packages.filter(
    (p) => p.status === 'active' && p.category === 'apartment_mall'
  );
  const monthlyPackages = aptPackages
    .filter((p) => p.billing_cycle === 'monthly')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);
  const yearlyPackages = aptPackages
    .filter((p) => p.billing_cycle === 'yearly')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const headerStore = await headers();
  const reqPath = headerStore.get('x-pathname') || '';
  const activePageUrl =
    reqPath === '/apartemen-prabayar' ? `${baseUrl}/apartemen-prabayar` : PAGE_URL;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Paket', item: `${baseUrl}/paket` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'WiFi Apartemen Prabayar Oxygen',
            item: activePageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${activePageUrl}#service-apartemen-prabayar`,
        name: 'WiFi Apartemen Prabayar Oxygen.id (Mulai Rp 297.000/bulan)',
        serviceType: 'Prepaid In-Building Fiber Optic Internet',
        description:
          'Layanan internet apartemen sistem prabayar tanpa kontrak 1 tahun, kecepatan 75–200 Mbps bebas FUP, sudah termasuk gratis instalasi Rp 400.000, sewa modem ONT, dan PPN 11%.',
        category: 'Internet Apartemen & Close Area Prabayar',
        image: `${baseUrl}/images/logo-oxygen.png`,
        brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
        provider: { '@id': `${baseUrl}/#organization` },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: monthlyPackages[0]?.price_idr ?? 297000,
          highPrice: monthlyPackages[monthlyPackages.length - 1]?.price_idr ?? 540000,
          priceCurrency: 'IDR',
          offerCount: aptPackages.length,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${activePageUrl}#faq`,
        mainEntity: APARTMENT_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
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
        badgeText="Apartemen & Close Area • Sistem Prabayar"
        badgeIcon={<Building2 className="h-3.5 w-3.5" />}
        badgeTone="sky"
        title="WiFi Apartemen Prabayar Oxygen Mulai Rp 297rb/Bulan — Tanpa Kontrak 1 Tahun"
        subtitle="Solusi internet fiber khusus penyewa & penghuni apartemen: bayar fleksibel per bulan tanpa ikatan kontrak 12 bulan, bebas FUP, sudah bersih termasuk gratis instalasi Rp 400.000, sewa ONT, dan PPN 11%."
        bgImage="/images/hero-fiber.jpg"
        overlayGradient="from-[#090E1A]/95 via-[#13223D]/88 to-[#1E3A5F]/65"
      >
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 flex items-center gap-2">
            <Link href="/" className="hover:text-orange-300 transition-colors">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/paket" className="hover:text-orange-300 transition-colors">
              Paket
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">WiFi Apartemen Prabayar</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <TawkChatButton
              trackingSource="apt_prabayar_hero_chat"
              packageName="Apartemen Prabayar 75 Mbps (Rp 297.000/bln)"
              className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Cek Tower &amp; Daftar via Live Chat</span>
            </TawkChatButton>
            <Link
              href="#daftar-apartemen"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/25 transition-colors"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Daftar Apartemen</span>
            </Link>
          </div>
        </div>
      </PageHeroBanner>

      <div className="oxy-container mt-10 space-y-12">
        {/* Highlight Overview + Official Flyer */}
        <section className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 bg-gradient-to-br from-orange-50 via-white to-sky-50 p-6 flex flex-col items-center">
            <img
              src="/images/promo-apartemen-prabayar.webp"
              alt="Daftar Harga Resmi Paket WiFi Apartemen Prabayar Oxygen.id mulai Rp 297.000"
              width={520}
              height={794}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[340px] h-auto rounded-2xl object-contain shadow-lg ring-1 ring-slate-200"
            />
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-800">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Fleksibel untuk Penyewa &amp; Penghuni
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]">
                Kenapa Memilih Internet Apartemen Sistem Prabayar?
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Banyak penghuni apartemen di Jakarta menyewa unit 3, 6, atau 12 bulan dan sering
                direpotkan oleh kontrak pascabayar ISP konvensional beserta denda pemutusan. Dengan{' '}
                <strong>Apartemen Prabayar Oxygen.id</strong>, biaya di depan jelas, all-in tanpa
                tagihan tambahan tersembunyi, dan tetap bebas FUP—bagian dari ekosistem{' '}
                <Link
                  href="/"
                  className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200]"
                >
                  paket oxygen wifi
                </Link>{' '}
                100% fiber optik.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4">
                <div className="text-slate-400 line-through">Instalasi Rp 400.000</div>
                <div className="mt-1 text-sm font-extrabold text-emerald-700">GRATIS / ALL-IN</div>
                <p className="mt-1 text-slate-600">Termasuk penarikan jalur unit standar.</p>
              </div>
              <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4">
                <div className="text-slate-500">Perangkat &amp; Pajak</div>
                <div className="mt-1 text-sm font-extrabold text-[#1A1D20]">Sewa ONT &amp; PPN 11%</div>
                <p className="mt-1 text-slate-600">Harga tertera sudah bersih dibayar.</p>
              </div>
              <div className="rounded-2xl bg-orange-50 border border-orange-200 p-4">
                <div className="text-[#8A2900]">Skema Bulanan</div>
                <div className="mt-1 text-sm font-extrabold text-[#C23B00]">Tanpa Kontrak 1 Thn</div>
                <p className="mt-1 text-slate-700">Harga tetap tidak berubah &amp; bebas FUP.</p>
              </div>
            </div>

            {/* Quick comparison table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                <thead className="bg-slate-100 text-[#1A1D20]">
                  <tr>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold">
                      Aspek
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold text-[#C23B00]">
                      Prabayar Bulanan
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold text-sky-800">
                      Prabayar Yearly
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-extrabold text-slate-500">
                      Pascabayar Biasa
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-bold text-slate-800">
                      Ikatan kontrak 12 bln
                    </th>
                    <td className="px-3.5 py-2.5 font-bold text-emerald-700">Tidak ada</td>
                    <td className="px-3.5 py-2.5 text-slate-700">Lunas 1 tahun di muka</td>
                    <td className="px-3.5 py-2.5 text-slate-500">Umumnya wajib kontrak</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th scope="row" className="px-3.5 py-2.5 font-bold text-slate-800">
                      Biaya instalasi &amp; PPN
                    </th>
                    <td className="px-3.5 py-2.5 text-slate-800">Sudah termasuk</td>
                    <td className="px-3.5 py-2.5 text-slate-800">Sudah termasuk</td>
                    <td className="px-3.5 py-2.5 text-slate-500">Sering terpisah</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-3.5 py-2.5 font-bold text-slate-800">
                      Hemat biaya tahunan
                    </th>
                    <td className="px-3.5 py-2.5 text-slate-700">Bayar fleksibel /bln</td>
                    <td className="px-3.5 py-2.5 font-bold text-sky-800">Hemat 2 bulan</td>
                    <td className="px-3.5 py-2.5 text-slate-500">Tarif promo bisa naik</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Monthly & Yearly Pricing Cards */}
        <section aria-labelledby="harga-apartemen-bulanan" className="space-y-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Opsi 1 • Tanpa Kontrak 1 Tahun
            </span>
            <h2
              id="harga-apartemen-bulanan"
              className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
            >
              Daftar Harga Apartemen Prabayar Bulanan (All-In)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Mulai Rp 297.000/bulan — sudah termasuk gratis instalasi, sewa modem ONT WiFi, dan PPN
              11%. Jika Anda juga mencari paket rumah tapak, bandingkan seluruh{' '}
              <Link
                href="/paket"
                className="font-bold text-[#C23B00] underline decoration-[#C23B00]/45 underline-offset-2 hover:text-[#A63200]"
              >
                promo oxygen internet
              </Link>{' '}
              perumahan Stream 75–400 Mbps tanpa FUP.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {monthlyPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`rounded-3xl bg-white p-6 border flex flex-col justify-between transition-all ${
                    pkg.speed_mbps === 75 || pkg.is_featured
                      ? 'border-[#C23B00] ring-1 ring-[#C23B00]/20 shadow-md'
                      : 'border-slate-200 shadow-xs hover:border-[#C23B00]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#0F172A] px-2.5 py-1 text-xs font-extrabold text-white">
                        {pkg.speed_mbps} Mbps
                      </span>
                      {pkg.speed_mbps === 75 && (
                        <span className="rounded-full bg-[#C23B00] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          Mulai 297rb
                        </span>
                      )}
                      {pkg.speed_mbps === 100 && (
                        <span className="rounded-full bg-sky-700 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          Favorit
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#1A1D20]">{pkg.name}</h3>
                    <div className="mt-3 pb-4 border-b border-slate-100">
                      <span className="text-2xl font-extrabold text-[#C23B00]">
                        {formatIdr(pkg.price_idr)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500"> /bulan</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-xs text-slate-600">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-[#C23B00] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <TawkChatButton
                    trackingSource="apt_prabayar_monthly_card"
                    trackingParams={{ package_id: pkg.id }}
                    packageName={`${pkg.name} (${formatIdr(pkg.price_idr)}/bln)`}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C23B00] py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Pilih via Live Chat</span>
                  </TawkChatButton>
                </article>
              ))}
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-800">
              Opsi 2 • Prabayar Yearly (Hemat Setara 2 Bulan)
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1A1D20]">
              Paket Apartemen Prabayar Tahunan (Bayar 10 Bulan, Pakai 12 Bulan)
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {yearlyPackages.map((pkg) => {
                const monthlyEq = Math.round(pkg.price_idr / 12);
                const savings =
                  pkg.normal_price_idr && pkg.normal_price_idr > pkg.price_idr
                    ? pkg.normal_price_idr - pkg.price_idr
                    : null;
                return (
                  <article
                    key={pkg.id}
                    className="rounded-3xl bg-white p-6 border border-sky-200 flex flex-col justify-between shadow-xs hover:border-[#C23B00] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-sky-800 px-2.5 py-1 text-xs font-extrabold text-white">
                          {pkg.speed_mbps} Mbps Yearly
                        </span>
                        {savings && (
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                            Hemat {formatIdr(savings)}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3.5 text-base font-extrabold text-[#1A1D20]">{pkg.name}</h3>
                      <div className="mt-3 pb-3 border-b border-slate-100">
                        {pkg.normal_price_idr && (
                          <div className="text-xs text-slate-400 line-through">
                            {formatIdr(pkg.normal_price_idr)}
                          </div>
                        )}
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-extrabold text-[#1A1D20]">
                            {formatIdr(pkg.price_idr)}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">/tahun</span>
                        </div>
                        <p className="mt-0.5 text-[11px] font-semibold text-sky-800">
                          Setara {formatIdr(monthlyEq)}/bulan
                        </p>
                      </div>
                    </div>
                    <TawkChatButton
                      trackingSource="apt_prabayar_yearly_card"
                      trackingParams={{ package_id: pkg.id }}
                      packageName={`${pkg.name} (${formatIdr(pkg.price_idr)}/thn)`}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] py-2.5 text-xs font-extrabold text-white hover:bg-[#C23B00] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Pilih Yearly (Live Chat)</span>
                    </TawkChatButton>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Apartment & Close Area Coverage Highlights */}
        <section id="daftar-apartemen" className="scroll-mt-28 space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
              Sebaran Area &amp; Cluster Apartemen ({TOTAL_APARTMENT_AREAS} Area •{' '}
              {TOTAL_APARTMENT_CLUSTERS} Cluster)
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Berikut ringkasan kawasan apartemen, pusat komersial, dan cluster close area yang
              dilayani jaringan fiber Oxygen.id. Gunakan pencarian interaktif di bawah untuk
              memfilter Area maupun Cluster Anda.
            </p>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {EXTRA_JAKARTA_AREAS.map((item) => (
                <div
                  key={item.region}
                  className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-extrabold text-[#C23B00]">{item.region}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.spots}</p>
                </div>
              ))}
            </div>
          </div>

          <ApartmentDirectoryClient />
        </section>

        {/* Cross-linking strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TawkChatButton
            trackingSource="apt_prabayar_cross_cek_area"
            trackingEvent="click_cek_area"
            packageName="Cek Tower Apartemen Prabayar (Rp 297.000/bln)"
            className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] transition-colors flex items-center justify-between gap-3 text-left"
          >
            <div>
              <div className="text-xs font-extrabold text-[#C23B00] uppercase">Cek Jangkauan</div>
              <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20]">
                Verifikasi Tower via Live Chat
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 text-[#C23B00] shrink-0" aria-hidden="true" />
          </TawkChatButton>
          <Link
            href="/kalkulator-wifi"
            className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] transition-colors flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-extrabold text-sky-700 uppercase flex items-center gap-1">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Kalkulator WiFi
              </div>
              <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20]">
                Hitung Kebutuhan Mbps Unit
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 text-sky-700 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="/promo-wifi-oxygen-185-ribu"
            className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C23B00] transition-colors flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-xs font-extrabold text-emerald-700 uppercase">Rumah Tapak?</div>
              <div className="mt-0.5 text-sm font-extrabold text-[#1A1D20]">
                Promo Stream 75 Mbps (185rb)
              </div>
            </div>
            <ArrowRight className="h-4.5 w-4.5 text-emerald-700 shrink-0" aria-hidden="true" />
          </Link>
        </section>

        {/* FAQ matching FAQPage JSON-LD */}
        <section
          aria-labelledby="faq-apartemen-prabayar"
          className="mx-auto max-w-4xl rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-xs"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-800">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            FAQ Apartemen Prabayar
          </span>
          <h2 id="faq-apartemen-prabayar" className="mt-2.5 text-2xl font-extrabold text-[#1A1D20]">
            Pertanyaan Umum WiFi Apartemen Prabayar Oxygen.id
          </h2>

          <div className="mt-6 space-y-3">
            {APARTMENT_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl bg-[#F5F7FA] border border-slate-200 overflow-hidden"
              >
                <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-extrabold text-[#1A1D20] hover:bg-slate-100/80 transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#C23B00]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-4 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
