import React from 'react';
import { MessageSquareQuote, Star } from 'lucide-react';

interface TestimonialCase {
  id: string;
  imageSrc: string;
  imageAlt: string;
  packageBadge: string;
  badgeTone: string;
  name: string;
  quote: string;
}

const TESTIMONIALS: TestimonialCase[] = [
  {
    id: 'testi-raka',
    imageSrc: '/images/promo-1212/testimonial-gamer-creator.webp',
    imageAlt: 'Raka gamer dan kreator konten di Jakarta Selatan menggunakan Stream 400 Mbps Oxygen.id',
    packageBadge: 'Stream 400 Mbps • 3 Get 1',
    badgeTone: 'bg-[#4C1D95] text-white',
    name: 'Raka — Gamer & Kreator Konten (Jakarta Selatan)',
    quote:
      'Sebelumnya tiap upload video ke Drive sambil mabar pasti ping loncat. Pindah ke Stream 400 Mbps ambil skema 3 Gratis 1, upload ngebut dan ping tetap anteng di jam sibuk malam.',
  },
  {
    id: 'testi-nadia',
    imageSrc: '/images/promo-1212/card-3get1-wfh.webp',
    imageAlt: 'Nadia pekerja remote WFH di Bekasi bekerja lancar dengan WiFi fiber Stream 300 Mbps',
    packageBadge: 'Stream 300 Mbps • 3 Get 1',
    badgeTone: 'bg-sky-700 text-white',
    name: 'Nadia — Remote Worker WFH (Bekasi)',
    quote:
      'Awalnya mau coba dulu 4 bulan tanpa komitmen panjang. Ternyata meeting 6 jam sehari sambil TV ruang tamu nyala terus tidak pernah putus. Total bayarnya jauh lebih hemat.',
  },
  {
    id: 'testi-hendra',
    imageSrc: '/images/promo-1212/card-12get12-family.webp',
    imageAlt: 'Keluarga Hendra di Tangerang menikmati WiFi Stream 300 Mbps 12 Get 12 dan Vidio Platinum bersama',
    packageBadge: 'Stream 300 Mbps • 12 Get 12 + Vidio',
    badgeTone: 'bg-[#C23B00] text-white',
    name: 'Keluarga Hendra — 15+ Perangkat (Tangerang)',
    quote:
      'Langsung ambil Bayar 12 Gratis 12 biar tidak repot bayar tiap bulan. Hitungannya cuma Rp 153 ribu/bln sudah termasuk PPN buat 300 Mbps, ditambah Vidio Platinum buat nonton bola bareng anak-anak.',
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-16 lg:py-20 bg-[#F5F7FA] border-t border-slate-200/80"
    >
      <div className="oxy-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
              Testimoni &amp; Studi Kasus Pengguna
            </span>
            <h2
              id="testimonials-heading"
              className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1A1D20]"
            >
              Dipakai Nyata untuk WFH, Gaming, &amp; Hiburan Keluarga
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Pengalaman pelanggan perumahan dan keluarga aktif yang beralih ke jaringan fiber optik
            tanpa FUP Oxygen.id dengan skema Promo 12.12.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#FF5500]/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3.5 left-3.5 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold shadow-md ${item.badgeTone}`}
                  >
                    {item.packageBadge}
                  </span>
                </div>

                <div className="p-6">
                  <div
                    className="flex items-center gap-0.5 text-amber-400 mb-3"
                    aria-label="Rating 5 dari 5 bintang"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={`${item.id}-star-${i}`}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                <p className="text-xs sm:text-sm font-extrabold text-[#1A1D20]">{item.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
