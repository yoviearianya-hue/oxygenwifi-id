'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownUp,
  ArrowRight,
  Building2,
  Cctv,
  CheckCircle2,
  Gamepad2,
  Home,
  Laptop,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Router,
  Smartphone,
  Tv,
  Wifi,
} from 'lucide-react';
import { openTawkChat } from '@/lib/tawk';

type DeviceKey = 'smartphone' | 'laptop' | 'smartTv' | 'cctv' | 'gaming';
type BuildingFloors = 1 | 2;

interface DeviceSpec {
  key: DeviceKey;
  label: string;
  helper: string;
  downMbps: number;
  upMbps: number;
  max: number;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const DEVICE_SPECS: DeviceSpec[] = [
  {
    key: 'smartphone',
    label: 'Smartphone',
    helper: 'Video pendek 1080p, medsos, video call, backup foto cloud',
    downMbps: 6,
    upMbps: 2,
    max: 20,
    icon: Smartphone,
    accent: 'bg-orange-50 text-[#C23B00] border-orange-200/70',
  },
  {
    key: 'laptop',
    label: 'Laptop / PC Kerja (WFH)',
    helper: 'Zoom / Google Meet HD, screen sharing, VPN, unggah file kerja',
    downMbps: 12,
    upMbps: 6,
    max: 15,
    icon: Laptop,
    accent: 'bg-sky-50 text-sky-700 border-sky-200/70',
  },
  {
    key: 'smartTv',
    label: 'Smart TV / Streaming 4K',
    helper: 'Netflix, YouTube, atau Disney+ resolusi 4K UHD HDR',
    downMbps: 25,
    upMbps: 1,
    max: 8,
    icon: Tv,
    accent: 'bg-violet-50 text-violet-700 border-violet-200/70',
  },
  {
    key: 'cctv',
    label: 'CCTV Online',
    helper: 'Pantauan & rekaman cloud 1080p/2K terus-menerus (dominan upload)',
    downMbps: 2,
    upMbps: 4,
    max: 16,
    icon: Cctv,
    accent: 'bg-amber-50 text-amber-800 border-amber-200/70',
  },
  {
    key: 'gaming',
    label: 'Konsol / PC Gaming',
    helper: 'Game online ping stabil, voice chat, unduh patch & update besar',
    downMbps: 18,
    upMbps: 5,
    max: 8,
    icon: Gamepad2,
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  },
];

interface DeviceCounts {
  smartphone: number;
  laptop: number;
  smartTv: number;
  cctv: number;
  gaming: number;
}

interface PresetScenario {
  id: string;
  label: string;
  counts: DeviceCounts;
  floors: BuildingFloors;
}

const PRESETS: PresetScenario[] = [
  {
    id: 'minimalis',
    label: '1–2 Orang / Apartemen',
    counts: { smartphone: 2, laptop: 1, smartTv: 0, cctv: 1, gaming: 0 },
    floors: 1,
  },
  {
    id: 'keluarga-wfh',
    label: 'Keluarga WFH',
    counts: { smartphone: 3, laptop: 2, smartTv: 1, cctv: 2, gaming: 0 },
    floors: 1,
  },
  {
    id: 'rumah-ramai',
    label: '2 Lantai & Gaming',
    counts: { smartphone: 4, laptop: 2, smartTv: 2, cctv: 3, gaming: 1 },
    floors: 2,
  },
];

const ZERO_COUNTS: DeviceCounts = {
  smartphone: 0,
  laptop: 0,
  smartTv: 0,
  cctv: 0,
  gaming: 0,
};

const DEFAULT_COUNTS: DeviceCounts = {
  smartphone: 3,
  laptop: 2,
  smartTv: 1,
  cctv: 2,
  gaming: 0,
};

interface Recommendation {
  tierMbps: 50 | 100 | 200;
  packageTitle: string;
  badge: string;
  catalogNote: string;
  tawkPackageName: string;
  headlineReason: string;
  reasons: string[];
  routerTitle: string;
  routerTips: string[];
  exceeds200: boolean;
}

export function WifiCalculatorClient() {
  const [counts, setCounts] = useState<DeviceCounts>(DEFAULT_COUNTS);
  const [floors, setFloors] = useState<BuildingFloors>(1);

  const updateCount = (key: DeviceKey, nextValue: number) => {
    const spec = DEVICE_SPECS.find((d) => d.key === key);
    if (!spec) return;
    const clamped = Math.max(0, Math.min(spec.max, Number.isFinite(nextValue) ? Math.floor(nextValue) : 0));
    setCounts((prev) => ({ ...prev, [key]: clamped }));
  };

  const applyPreset = (preset: PresetScenario) => {
    setCounts({ ...preset.counts });
    setFloors(preset.floors);
  };

  const calculation = useMemo(() => {
    const totalDevices =
      counts.smartphone + counts.laptop + counts.smartTv + counts.cctv + counts.gaming;

    const downloadBaseMbps = DEVICE_SPECS.reduce(
      (sum, spec) => sum + counts[spec.key] * spec.downMbps,
      0
    );
    const uploadBaseMbps = DEVICE_SPECS.reduce(
      (sum, spec) => sum + counts[spec.key] * spec.upMbps,
      0
    );

    // Ambil nilai puncak antara beban download & upload (penting bila banyak CCTV / meeting)
    const peakBaseMbps = Math.max(downloadBaseMbps, uploadBaseMbps);
    const bufferRate = floors === 2 ? 0.35 : 0.2;
    const bufferMbps = totalDevices > 0 ? Math.ceil(peakBaseMbps * bufferRate) : 0;
    const totalRequiredMbps = peakBaseMbps + bufferMbps;

    let tierMbps: 50 | 100 | 200 = 50;
    if (totalRequiredMbps > 100) {
      tierMbps = 200;
    } else if (totalRequiredMbps > 50) {
      tierMbps = 100;
    }

    const utilizationPct =
      totalDevices > 0 ? Math.min(100, Math.round((totalRequiredMbps / tierMbps) * 100)) : 0;

    const reasons: string[] = [];

    if (totalDevices === 0) {
      reasons.push(
        'Belum ada perangkat yang dipilih. Tambahkan minimal 1 perangkat aktif untuk melihat perhitungan beban jaringan yang akurat.'
      );
    } else {
      reasons.push(
        `Total ${totalDevices} perangkat aktif bersamaan membutuhkan beban dasar sekitar ${downloadBaseMbps} Mbps download dan ${uploadBaseMbps} Mbps upload.`
      );
      reasons.push(
        floors === 2
          ? `Ditambahkan margin cadangan +35% (${bufferMbps} Mbps) untuk mengimbangi overhead protokol WiFi serta redaman sinyal pada dak beton dan dinding bata/hebel 2 lantai.`
          : `Ditambahkan margin cadangan +20% (${bufferMbps} Mbps) agar kecepatan tetap stabil saat ada lonjakan trafik singkat atau update aplikasi di latar belakang.`
      );

      if (counts.smartTv >= 1) {
        reasons.push(
          `${counts.smartTv} Smart TV / streaming 4K menyedot porsi besar sekitar ${counts.smartTv * 25} Mbps agar tayangan UHD HDR tidak turun resolusi saat perangkat lain aktif.`
        );
      }
      if (counts.cctv >= 1) {
        reasons.push(
          `${counts.cctv} kamera CCTV online mengonsumsi ±${counts.cctv * 4} Mbps jalur upload secara konstan; koneksi fiber optik simetris menjaga rapat video tetap lancar tanpa tersendat.`
        );
      }
      if (counts.laptop >= 1) {
        reasons.push(
          `${counts.laptop} laptop/PC WFH memerlukan kestabilan upload ±${counts.laptop * 6} Mbps untuk Zoom/Google Meet HD dan berbagi layar tanpa suara patah-patah.`
        );
      }
      if (counts.gaming >= 1) {
        reasons.push(
          `${counts.gaming} perangkat gaming butuh ruang headroom agar ping tetap rendah ketika ada unduhan patch atau aktivitas streaming lain di rumah.`
        );
      }
    }

    const exceeds200 = totalRequiredMbps > 200;

    let recommendation: Recommendation;
    if (tierMbps === 50) {
      recommendation = {
        tierMbps: 50,
        packageTitle: 'Paket Oxygen.id 50 Mbps',
        badge: 'Efisien & Ringan',
        catalogNote:
          'Catatan katalog: Pada area layanan Stream terbaru, paket pembuka saat ini tersedia mulai Stream 75 Mbps (Rp 185.000/bln untuk perumahan) yang otomatis memberi ruang cadangan lebih lega di atas kebutuhan 50 Mbps.',
        tawkPackageName: 'Rekomendasi Kalkulator: 50 Mbps (Opsi Stream 75)',
        headlineReason:
          totalDevices === 0
            ? 'Tier 50 Mbps cocok untuk pemakaian harian ringan 1–4 perangkat.'
            : `Beban puncak ${totalRequiredMbps} Mbps masih masuk batas nyaman 50 Mbps (estimasi utilisasi ${utilizationPct}%).`,
        reasons,
        routerTitle:
          floors === 2
            ? 'Saran Penempatan Router & Repeater (Rumah 2 Lantai — Bata/Hebel)'
            : 'Tips Penempatan Router (Rumah 1 Lantai)',
        routerTips:
          floors === 2
            ? [
                'Letakkan modem ONT utama di lantai 1 dekat area tangga atau void terbuka setinggi 1,2–1,5 meter—hindari sudut ruangan tertutup tembok bata/hebel tebal.',
                'Dak beton dan dinding hebel meredam sinyal 5 GHz sangat drastis. Untuk lantai 2, sambungkan Access Point atau node Mesh WiFi menggunakan kabel LAN Cat6 agar kecepatan penuh tanpa terpotong.',
                'Jika terpaksa memakai repeater nirkabel tanpa kabel, tempatkan di titik tengah (bordes tangga) di mana sinyal dari lantai 1 masih minimal 2–3 bar; perhatikan bahwa repeater standar memangkas throughput efektif hingga ~40–50%.',
              ]
            : [
                'Pasang modem ONT di ruang tengah yang terbuka (ketinggian ~1,2–1,5 m), jauhkan dari kulkas, microwave, akuarium, dan balik lemari kayu/metal.',
                'Gunakan pita 5 GHz untuk laptop kerja, HP dekat router, dan Smart TV; arahkan perangkat CCTV atau sudut kamar terjauh ke pita 2,4 GHz.',
              ],
        exceeds200: false,
      };
    } else if (tierMbps === 100) {
      recommendation = {
        tierMbps: 100,
        packageTitle: 'Paket Oxygen.id 100 Mbps',
        badge: 'Paling Seimbang',
        catalogNote:
          'Tersedia di katalog aktif: Stream 100 Mbps (Rp 199.000/bln untuk perumahan, atau Rp 350.000/bln prabayar apartemen/close area — bebas FUP).',
        tawkPackageName: 'Stream 100 (Rekomendasi Kalkulator WiFi)',
        headlineReason: `Total kebutuhan ${totalRequiredMbps} Mbps sudah melampaui batas aman 50 Mbps. Tier 100 Mbps memberi ruang kerja optimal (utilisasi ~${utilizationPct}%).`,
        reasons,
        routerTitle:
          floors === 2
            ? 'Saran Penempatan Router & Repeater (Rumah 2 Lantai — Bata/Hebel)'
            : 'Tips Penempatan Router (Rumah 1 Lantai)',
        routerTips:
          floors === 2
            ? [
                'Tempatkan modem ONT dual-band di area tengah lantai 1 menghadap bukaan tangga, bukan di dalam rak TV tertutup atau dekat tembok luar.',
                'Untuk menjaga kecepatan mendekati 100 Mbps di lantai 2 yang tersekat dinding bata/hebel, tarik 1 kabel LAN Cat6 ke Access Point WiFi 5/6 di koridor lantai 2 atau gunakan paket Mesh WiFi 2-node (backhaul kabel lebih ideal).',
                'Pisahkan perangkat statis seperti PC kerja/Smart TV dekat router memakai kabel LAN langsung agar beban kanal WiFi untuk HP di lantai atas jauh lebih ringan.',
              ]
            : [
                'Hubungkan Smart TV 4K atau PC kerja dengan kabel LAN jika jaraknya dekat dari ONT supaya trafik berat tidak membebani airtime WiFi.',
                'Posisikan ONT di area tengah rumah pada posisi tinggi dan terbuka; hindari sudut rumah agar kamar terjauh tetap mendapat sinyal 5 GHz yang layak.',
              ],
        exceeds200: false,
      };
    } else {
      recommendation = {
        tierMbps: 200,
        packageTitle: 'Paket Oxygen.id 200 Mbps',
        badge: exceeds200 ? 'Beban Sangat Tinggi' : 'Performa Tinggi',
        catalogNote: exceeds200
          ? `Estimasi kebutuhan Anda (${totalRequiredMbps} Mbps) bahkan melampaui 200 Mbps. Mulai dari Stream 200 Mbps (Rp 242.000/bln) atau pertimbangkan Stream 300 Mbps (Rp 306.000/bln) / Stream 400 Mbps (Rp 356.000/bln) bila semua perangkat benar-benar aktif serentak.`
          : 'Tersedia di katalog aktif: Stream 200 Mbps (Rp 242.000/bln untuk perumahan — bebas FUP dengan modem ONT Gigabit Dual Band).',
        tawkPackageName: exceeds200
          ? `Stream 200 / 300 (Kalkulator: ${totalRequiredMbps} Mbps)`
          : 'Stream 200 (Rekomendasi Kalkulator WiFi)',
        headlineReason: exceeds200
          ? `Estimasi ${totalRequiredMbps} Mbps sangat padat untuk banyak perangkat serentak—wajib minimal 200 Mbps (opsi 300–400 Mbps untuk cadangan ekstra).`
          : `Dengan kebutuhan puncak ${totalRequiredMbps} Mbps, paket 100 Mbps berisiko penuh saat jam sibuk malam hari. Tier 200 Mbps menjaga koneksi tetap lapang (utilisasi ~${utilizationPct}%).`,
        reasons,
        routerTitle:
          floors === 2
            ? 'Saran Penempatan Router & Mesh/AP (Rumah 2 Lantai — Bata/Hebel)'
            : 'Tips Penempatan Router Gigabit (Rumah 1 Lantai)',
        routerTips:
          floors === 2
            ? [
                'Hindari repeater murah single-band pada paket 200 Mbps—repeater jenis ini memotong kecepatan hingga di bawah 50 Mbps di lantai 2 dan menaikkan latensi (ping) gaming.',
                'Gunakan topologi ONT utama (lantai 1) + minimal 1 Access Point Gigabit / Mesh WiFi 6 (lantai 2) yang terhubung via kabel LAN Cat6 menembus jalur pipa/shaft tangga. Jika dinding kamar berbahan bata merah tebal, 1 node tambahan di sayap belakang sangat disarankan.',
                'Colokkan konsol/PC gaming dan Smart TV 4K utama langsung ke port Gigabit LAN agar kecepatan 200 Mbps terserap penuh tanpa interferensi WiFi tetangga.',
              ]
            : [
                'Pastikan perangkat menggunakan pita 5 GHz (atau kabel LAN Gigabit Cat5e/Cat6) karena pita 2,4 GHz secara fisik umumnya mentok di 40–70 Mbps pada lingkungan perumahan padat.',
                'Jika luas rumah di atas 120 m² dengan banyak sekat bata/hebel, tambahkan 1 Access Point / Mesh node di area kamar belakang agar throughput 200 Mbps merata.',
              ],
        exceeds200,
      };
    }

    const meterPercent = Math.min(100, Math.round((totalRequiredMbps / 220) * 100));

    return {
      totalDevices,
      downloadBaseMbps,
      uploadBaseMbps,
      peakBaseMbps,
      bufferRate,
      bufferMbps,
      totalRequiredMbps,
      utilizationPct,
      meterPercent,
      recommendation,
    };
  }, [counts, floors]);

  const handleOpenLiveChat = () => {
    const rec = calculation.recommendation;
    const summaryLabel = `${rec.tawkPackageName} — ${calculation.totalRequiredMbps} Mbps (${floors} lantai)`;
    openTawkChat(
      'kalkulator_wifi_tanya_admin',
      'open_chat_widget',
      {
        recommended_tier: rec.tierMbps,
        total_mbps: calculation.totalRequiredMbps,
        total_devices: calculation.totalDevices,
        floors,
      },
      summaryLabel
    );
  };

  const { recommendation } = calculation;

  return (
    <section
      aria-labelledby="kalkulator-wifi-heading"
      className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden"
    >
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] px-6 py-5 sm:px-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-300">
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulasi Real-Time • Tanpa Daftar</span>
          </div>
          <h2
            id="kalkulator-wifi-heading"
            className="mt-1 text-xl sm:text-2xl font-extrabold text-white tracking-tight"
          >
            Kalkulator Kebutuhan Kecepatan WiFi Rumah
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className="cursor-pointer rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-100 hover:bg-[#C23B00] hover:border-[#C23B00] transition-colors"
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setCounts({ ...ZERO_COUNTS });
              setFloors(1);
            }}
            aria-label="Reset semua input perangkat"
            className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-slate-800 border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Body Grid */}
      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
        {/* Left: Inputs */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                1. Jumlah Perangkat Aktif Bersamaan
              </h3>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                Total: {calculation.totalDevices} perangkat
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Isi jumlah perangkat yang biasanya menyala dan memakai internet <strong>di jam yang sama</strong>{' '}
              (misalnya jam kerja siang atau malam hari pukul 19.00–22.00), bukan total perangkat yang tersimpan di laci.
            </p>

            <div className="space-y-3">
              {DEVICE_SPECS.map((spec) => {
                const Icon = spec.icon;
                const val = counts[spec.key];
                const subDown = val * spec.downMbps;
                const subUp = val * spec.upMbps;

                return (
                  <div
                    key={spec.key}
                    className={`rounded-2xl border p-4 transition-all ${
                      val > 0
                        ? 'border-slate-300 bg-white shadow-2xs'
                        : 'border-slate-200/80 bg-slate-50/70'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${spec.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <label
                            htmlFor={`calc-input-${spec.key}`}
                            className="block text-sm font-extrabold text-[#1A1D20]"
                          >
                            {spec.label}
                          </label>
                          <p className="text-xs text-slate-600 leading-snug mt-0.5">
                            {spec.helper}
                          </p>
                          <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                            ±{spec.downMbps} Mbps down / ±{spec.upMbps} Mbps up per unit
                            {val > 0 && (
                              <span className="ml-2 text-[#C23B00] font-bold">
                                • Subtotal: {subDown}↓ / {subUp}↑ Mbps
                              </span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCount(spec.key, val - 1)}
                          disabled={val <= 0}
                          aria-label={`Kurangi jumlah ${spec.label}`}
                          className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <input
                          id={`calc-input-${spec.key}`}
                          type="number"
                          inputMode="numeric"
                          min={0}
                          max={spec.max}
                          value={val}
                          onChange={(e) => updateCount(spec.key, Number(e.target.value))}
                          className="h-9 w-14 rounded-xl border border-slate-300 bg-slate-50 text-center text-sm font-extrabold text-[#1A1D20] focus:border-[#C23B00] focus:bg-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => updateCount(spec.key, val + 1)}
                          disabled={val >= spec.max}
                          aria-label={`Tambah jumlah ${spec.label}`}
                          className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Building Floor Selector */}
          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-3">
              2. Kondisi Bangunan
            </h3>
            <div
              role="radiogroup"
              aria-label="Pilih kondisi lantai bangunan"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <button
                type="button"
                role="radio"
                aria-checked={floors === 1}
                onClick={() => setFloors(1)}
                className={`cursor-pointer flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all ${
                  floors === 1
                    ? 'border-[#C23B00] bg-orange-50/70 shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    floors === 1 ? 'bg-[#C23B00] text-white' : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  <Home className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#1A1D20]">1 Lantai</div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                    Rumah tapak 1 lantai atau unit apartemen standar. Margin overhead +20%.
                  </p>
                </div>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={floors === 2}
                onClick={() => setFloors(2)}
                className={`cursor-pointer flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all ${
                  floors === 2
                    ? 'border-[#C23B00] bg-orange-50/70 shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    floors === 2 ? 'bg-[#C23B00] text-white' : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#1A1D20]">
                    2 Lantai (Dinding Bata / Hebel)
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                    Ada dak beton &amp; sekat bata/hebel yang meredam sinyal WiFi. Margin +35%.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Result Card */}
        <div
          aria-live="polite"
          className="lg:col-span-5 lg:sticky lg:top-28 space-y-4"
        >
          <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#0F172A] p-6 text-white shadow-xl border border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                Estimasi Kebutuhan Anda
              </span>
              <span className="rounded-full bg-[#C23B00] px-3 py-0.5 text-[11px] font-extrabold text-white">
                {recommendation.badge}
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-white">
                {calculation.totalRequiredMbps}
              </span>
              <span className="text-lg font-bold text-orange-300">Mbps</span>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              Termasuk margin cadangan +{Math.round(calculation.bufferRate * 100)}% ({calculation.bufferMbps} Mbps) untuk bangunan {floors === 2 ? '2 lantai (bata/hebel)' : '1 lantai'}.
            </p>

            {/* Download / Upload breakdown */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/10 p-3">
                <div className="text-slate-300 text-[11px] font-semibold">Beban Download Aktif</div>
                <div className="mt-0.5 text-base font-extrabold text-white">
                  {calculation.downloadBaseMbps} Mbps
                </div>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/10 p-3">
                <div className="text-slate-300 text-[11px] font-semibold flex items-center gap-1">
                  <ArrowDownUp className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                  Beban Upload Aktif
                </div>
                <div className="mt-0.5 text-base font-extrabold text-emerald-300">
                  {calculation.uploadBaseMbps} Mbps
                </div>
              </div>
            </div>

            {/* 3-Tier Visual Meter */}
            <div className="mt-5">
              <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-[#FF5500] transition-all duration-300"
                  style={{ width: `${Math.max(calculation.totalDevices > 0 ? 6 : 0, calculation.meterPercent)}%` }}
                />
              </div>
              <div className="mt-2 grid grid-cols-3 text-[11px] font-bold">
                {([50, 100, 200] as const).map((tier) => (
                  <div
                    key={tier}
                    className={`text-center rounded-lg py-1 transition-colors ${
                      recommendation.tierMbps === tier
                        ? 'bg-white/15 text-orange-300 ring-1 ring-[#FF6B24]/70'
                        : 'text-slate-400'
                    }`}
                  >
                    {tier} Mbps
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Tier Box */}
            <div className="mt-5 rounded-2xl bg-white/10 border border-white/15 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                Rekomendasi Paling Pas
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white">
                {recommendation.packageTitle}
              </div>
              <p className="mt-1.5 text-xs text-slate-200 leading-relaxed">
                {recommendation.headlineReason}
              </p>
              <p className="mt-2 text-[11px] text-slate-300 leading-relaxed border-t border-white/10 pt-2">
                {recommendation.catalogNote}
              </p>
            </div>

            {/* Required CTAs — ZERO WhatsApp number */}
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/#cek-area"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-950/35 hover:bg-[#A63200] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Cek Jaringan di Alamat Saya</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleOpenLiveChat}
                className="cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-full bg-white text-[#0F172A] px-5 py-3 text-sm font-extrabold hover:bg-orange-50 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
                <span>Tanya Admin Live Chat</span>
              </button>
            </div>
          </div>

          {/* Technical Rationale */}
          <div className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-3">
              Alasan Teknis Rekomendasi
            </h3>
            <ul className="space-y-2.5">
              {recommendation.reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C23B00] mt-0.5" aria-hidden="true" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Router / Repeater Placement Advice */}
          <div
            className={`rounded-2xl border p-5 ${
              floors === 2
                ? 'bg-orange-50/70 border-orange-200'
                : 'bg-sky-50/60 border-sky-200'
            }`}
          >
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A1D20] flex items-center gap-2 mb-3">
              <Router
                className={`h-4 w-4 shrink-0 ${floors === 2 ? 'text-[#C23B00]' : 'text-sky-700'}`}
                aria-hidden="true"
              />
              <span>{recommendation.routerTitle}</span>
            </h3>
            <ul className="space-y-2">
              {recommendation.routerTips.map((tip) => (
                <li
                  key={tip}
                  className="text-xs text-slate-700 leading-relaxed pl-3 border-l-2 border-slate-300"
                >
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
