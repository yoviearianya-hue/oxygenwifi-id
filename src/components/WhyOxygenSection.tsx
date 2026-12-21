import React from 'react';
import Link from 'next/link';
import { ArrowRight, Headset, Infinity as InfinityIcon, Lock, Video } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: InfinityIcon,
    title: 'True Unlimited Tanpa FUP',
    description:
      'Unduh game besar, streaming 4K tiap malam, dan backup cloud tanpa penurunan kecepatan di akhir bulan.',
    accent: 'bg-orange-50 text-[#C23B00] border-orange-200/80',
  },
  {
    icon: Video,
    title: 'Stabil untuk WFH & CCTV Cloud',
    description:
      'Video call tanpa patah-patah, upload file kerja cepat, dan pantau CCTV rumah dari luar kota tetap mulus.',
    accent: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  {
    icon: Lock,
    title: 'Harga Flat All-In Pajak (Promo Nataru 2026)',
    description:
      'Lewat paket Oxylite 10–75 Mbps (khusus Area Pulau Jawa), tarif mulai Rp 116.550/bln sudah termasuk PPN, gratis pasang, & sewa ONT.',
    accent: 'bg-indigo-50 text-[#4C1D95] border-indigo-200/80',
  },
  {
    icon: Headset,
    title: 'Cek Area & Aktivasi Terpandu',
    description:
      'Dibantu langsung tim sales resmi dari cek ODP/FAT alamat hingga teknisi datang ke lokasi.',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
];

export function WhyOxygenSection() {
  return (
    <section
      aria-labelledby="why-oxygen-heading"
      className="py-16 lg:py-20 bg-white border-t border-slate-200/80"
    >
      <div className="oxy-container">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
            Keunggulan Jaringan Fiber Oxygen.id
          </span>
          <h2
            id="why-oxygen-heading"
            className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1A1D20] leading-tight"
          >
            Bukan Sekadar Cepat di Speedtest — Stabil Dipakai Ramai-Ramai Seharian
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Jaringan 100% Fiber Optic Oxygen.id dirancang untuk beban rumah modern yang penuh
            perangkat aktif bersamaan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 45%: 3D Isometric Fiber Ecosystem Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-[#0B172A] shadow-2xl border border-slate-200/90 ring-1 ring-slate-900/5">
              <img
                src="/images/promo-1212/why-fiber-ecosystem.webp"
                alt="Ilustrasi 3D isometrik ekosistem rumah pintar 2 lantai dengan jaringan 100% Fiber Optic Oxygen.id untuk Smart TV, WFH, gaming, dan CCTV"
                width={1024}
                height={576}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
              <div className="bg-gradient-to-r from-[#0F172A] via-[#13223D] to-[#0F172A] px-5 py-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-200">
                <span className="font-bold text-white">1 Jalur FTTH • Semua Ruangan Lancar</span>
                <span className="rounded-full bg-[#C8F526]/15 border border-[#C8F526]/40 px-2.5 py-0.5 text-[11px] font-extrabold text-[#C8F526]">
                  100% Fiber Optic
                </span>
              </div>
            </div>
          </div>

          {/* Right 55%: 2x2 Grid of 4 Advantage Cards + Calculator CTA */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ADVANTAGES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-5 hover:bg-white hover:border-[#C23B00]/60 hover:shadow-md transition-all flex flex-col gap-3"
                  >
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-[#1A1D20] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-orange-50/70 border border-orange-200/80 px-5 py-4">
              <p className="text-xs sm:text-sm font-semibold text-slate-800">
                Belum yakin butuh 75, 100, 300, atau 400 Mbps untuk seluruh anggota keluarga?
              </p>
              <Link
                href="/kalkulator-wifi"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#C23B00] hover:text-[#A63200] hover:underline shrink-0"
              >
                <span>Hitung Kebutuhan Mbps Rumah Anda</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
