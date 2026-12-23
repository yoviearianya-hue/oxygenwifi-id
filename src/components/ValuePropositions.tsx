import React from 'react';
import {
  BadgeCheck,
  Infinity as InfinityIcon,
  Receipt,
  Router,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const LUXURY_FEATURES = [
  {
    icon: InfinityIcon,
    title: '100% Fiber Optic',
    subtitle: 'Jaringan full serat optik stabil dari ODP hingga ke dalam rumah atau apartemen.',
  },
  {
    icon: Router,
    title: 'Modem WiFi Dual Band',
    subtitle: 'Peminjaman / sewa ONT 2.4 GHz & 5 GHz siap dipakai ramai perangkat bersamaan.',
  },
  {
    icon: BadgeCheck,
    title: 'Unlimited Tanpa FUP',
    subtitle: 'Pemakaian bebas kuota harian maupun bulanan tanpa penurunan kecepatan akhir bulan.',
  },
  {
    icon: Receipt,
    title: 'Sudah Termasuk Pajak*',
    subtitle: 'Tarif paket Oxylite Jawa/Non-Jawa & Apartemen Prabayar tampil transparan all-in.',
  },
  {
    icon: Wrench,
    title: 'Gratis Pemasangan*',
    subtitle: 'Bebas biaya instalasi awal di lokasi tercover sesuai syarat & ketentuan promo.',
  },
  {
    icon: ShieldCheck,
    title: 'Garansi Refund 100%',
    subtitle: 'Pengembalian dana penuh tanpa potongan maks. 14 hari kerja jika batal teknis.',
  },
];

export function ValuePropositions() {
  return (
    <section
      id="features"
      aria-labelledby="luxury-features-heading"
      className="py-16 lg:py-20 bg-[#F3F5F8] border-y border-slate-200/80"
    >
      <div className="oxy-container">
        <div className="text-center max-w-2xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-amber-100 border border-amber-300/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-900">
            Keunggulan Standar OxygenWiFi.id
          </span>
          <h2
            id="luxury-features-heading"
            className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#1E293B]"
          >
            6 Jaminan Koneksi Fiber Premium
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Dirancang agar pengalaman internet rumah, apartemen, hingga WFH akhir tahun tetap
            nyaman tanpa kejutan tagihan.
          </p>
        </div>

        {/* 6 Dark Luxury Obsidian-Navy Cards with Radiant Amber-Gold Icons */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {LUXURY_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group rounded-2xl bg-gradient-to-b from-[#1F2937] to-[#0F172A] border border-slate-700/90 p-5 sm:p-7 text-center shadow-lg hover:border-amber-400 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col items-center justify-center"
              >
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-400 group-hover:scale-110 group-hover:bg-amber-400/20 transition-all">
                  <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-sm sm:text-lg font-extrabold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-[11px] sm:text-xs text-slate-300 leading-relaxed max-w-xs">
                  {item.subtitle}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
