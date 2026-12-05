import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { WhatsAppLogo } from './BrandLogos';

const VALUE_PROPS = [
  {
    title: '100% Fiber Optic',
    description: 'Jaringan kabel serat optik penuh hingga ke rumah, apartemen, dan kawasan close area.',
    type: 'img' as const,
    iconSrc: '/images/oxygen/ico-fiber.webp',
  },
  {
    title: 'Termasuk Modem ONT WiFi',
    description: 'Gratis pinjam atau sewa ONT Dual Band WiFi yang stabil untuk banyak perangkat.',
    type: 'img' as const,
    iconSrc: '/images/oxygen/ico-wifi.webp',
  },
  {
    title: 'Unlimited Bebas FUP',
    description: 'Internet tanpa batasan kuota harian maupun bulanan & harga tetap tidak berubah.',
    type: 'img' as const,
    iconSrc: '/images/oxygen/ico-no-fup.webp',
  },
  {
    title: 'Gratis Instalasi & PPN 11%',
    description: 'Paket Prabayar Apartemen & Close Area sudah termasuk instalasi (Rp 400rb), ONT & PPN 11%.',
    type: 'img' as const,
    iconSrc: '/images/oxygen/ico-apps.webp',
  },
  {
    title: 'Jaminan Dana Kembali 100%',
    description: 'Jika pemasangan tidak dapat dilakukan, dana kembali 100% tanpa potongan maks. 14 hari kerja.',
    type: 'shield' as const,
  },
  {
    title: 'WhatsApp Yovi Oxygen',
    description: 'Konsultasi pasang baru & Promo Oxygen Circle Rp 100rb langsung di 0817 9088 885.',
    type: 'whatsapp' as const,
  },
];

export function ValuePropositions() {
  return (
    <section className="py-16 lg:py-20 bg-[#F5F7FA] border-y border-slate-200/70">
      <div className="oxy-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block rounded-full bg-orange-100/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
            Keunggulan Layanan OxygenWiFi.id
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1A1D20]">
            6 Pilar Koneksi Fiber Cepat &amp; Bergaransi
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Infrastruktur serat optik berstandar tinggi untuk menghadirkan internet stabil tanpa
            kuota di perumahan, apartemen, dan area tertutup.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5">
          {VALUE_PROPS.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs hover:border-[#FF5500] hover:shadow-lg transition-all text-center flex flex-col items-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50/80 group-hover:scale-105 transition-transform shadow-xs p-2">
                {item.type === 'img' && (
                  <img
                    src={item.iconSrc}
                    alt={item.title}
                    width={78}
                    height={78}
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 object-contain"
                  />
                )}
                {item.type === 'shield' && (
                  <ShieldCheck className="h-10 w-10 text-[#C23B00]" />
                )}
                {item.type === 'whatsapp' && <WhatsAppLogo className="h-10 w-10" />}
              </div>
              <h3 className="mt-4 text-sm sm:text-[15px] font-extrabold text-[#1A1D20]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
