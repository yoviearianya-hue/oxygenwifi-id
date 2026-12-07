'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDownUp,
  ArrowRight,
  Building2,
  Cctv,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Flame,
  Gamepad2,
  Home,
  Laptop,
  Link2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Router,
  Share2,
  Smartphone,
  Tv,
  Upload,
  Wifi,
  X,
} from 'lucide-react';
import type { BillingCycle, PackageCategory } from '@/types/cms';
import { formatIdr } from '@/lib/site-config';
import { openTawkChat } from '@/lib/tawk';

export interface CalculatorPackageOption {
  id: string;
  category: PackageCategory;
  name: string;
  speed_mbps: number;
  billing_cycle: BillingCycle;
  price_idr: number;
  normal_price_idr?: number | null;
  device_info?: string;
  badge?: string;
}

interface WifiCalculatorClientProps {
  packages: CalculatorPackageOption[];
}

type DeviceKey = 'smartphone' | 'laptop' | 'smartTv' | 'cctv' | 'gaming';
type BuildingFloors = 1 | 2;
type SegmentChoice = 'rumah' | 'apartemen';

interface DeviceSpec {
  key: DeviceKey;
  paramKey: string;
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
    paramKey: 'hp',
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
    paramKey: 'pc',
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
    paramKey: 'tv',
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
    paramKey: 'cctv',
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
    paramKey: 'game',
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
  segment?: SegmentChoice;
}

const PRESETS: PresetScenario[] = [
  {
    id: 'minimalis',
    label: '1–2 Orang / Apartemen',
    counts: { smartphone: 2, laptop: 1, smartTv: 0, cctv: 1, gaming: 0 },
    floors: 1,
    segment: 'apartemen',
  },
  {
    id: 'keluarga-wfh',
    label: 'Keluarga WFH',
    counts: { smartphone: 3, laptop: 2, smartTv: 1, cctv: 2, gaming: 0 },
    floors: 1,
    segment: 'rumah',
  },
  {
    id: 'rumah-ramai',
    label: '2 Lantai & Gaming',
    counts: { smartphone: 4, laptop: 2, smartTv: 2, cctv: 3, gaming: 1 },
    floors: 2,
    segment: 'rumah',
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

const FILE_SIZE_PRESETS = [
  { gb: 1, label: '1 GB', context: 'Presentasi / foto' },
  { gb: 5, label: '5 GB', context: 'Film 4K / aset kerja' },
  { gb: 10, label: '10 GB', context: 'Backup galeri HP' },
  { gb: 30, label: '30 GB', context: 'Patch game PC/PS5' },
  { gb: 60, label: '60 GB', context: 'Game AAA penuh' },
];

/** Hitung estimasi waktu transfer dengan efisiensi efektif ~90% (overhead TCP/WiFi). */
function formatTransferEta(sizeGb: number, mbps: number): string {
  if (mbps <= 0) return '—';
  const totalSeconds = Math.max(1, Math.round((sizeGb * 8000) / (mbps * 0.9)));
  if (totalSeconds < 60) {
    return `${totalSeconds} dtk`;
  }
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return minutes > 0 ? `${hours} jam ${minutes} mnt` : `${hours} jam`;
  }
  if (minutes >= 15 || seconds === 0) {
    return `${minutes} mnt`;
  }
  return `${minutes} mnt ${seconds} dtk`;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback ke textarea di bawah
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function clampDevice(key: DeviceKey, raw: number): number {
  const spec = DEVICE_SPECS.find((d) => d.key === key);
  const max = spec?.max ?? 20;
  return Math.max(0, Math.min(max, Number.isFinite(raw) ? Math.floor(raw) : 0));
}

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

export function WifiCalculatorClient({ packages }: WifiCalculatorClientProps) {
  const [counts, setCounts] = useState<DeviceCounts>(DEFAULT_COUNTS);
  const [floors, setFloors] = useState<BuildingFloors>(1);
  const [segment, setSegment] = useState<SegmentChoice>('rumah');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [simFileGb, setSimFileGb] = useState<number>(10);
  const [loadedFromShare, setLoadedFromShare] = useState(false);
  const [copiedMode, setCopiedMode] = useState<'link' | 'summary' | null>(null);
  const [canNativeShare, setCanNativeShare] = useState(false);

  // Muat parameter URL shareable setelah hydration agar SSR 100% cocok
  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    if (typeof window === 'undefined' || !window.location.search) return;

    const params = new URLSearchParams(window.location.search);
    const hasAnyDeviceParam = DEVICE_SPECS.some((spec) => params.has(spec.paramKey));
    const hasFloorParam = params.has('lantai');
    const hasSegParam = params.has('seg');

    if (!hasAnyDeviceParam && !hasFloorParam && !hasSegParam) return;

    if (hasAnyDeviceParam) {
      setCounts({
        smartphone: clampDevice('smartphone', Number(params.get('hp') ?? 0)),
        laptop: clampDevice('laptop', Number(params.get('pc') ?? 0)),
        smartTv: clampDevice('smartTv', Number(params.get('tv') ?? 0)),
        cctv: clampDevice('cctv', Number(params.get('cctv') ?? 0)),
        gaming: clampDevice('gaming', Number(params.get('game') ?? 0)),
      });
    }
    if (params.get('lantai') === '2') {
      setFloors(2);
    } else if (params.get('lantai') === '1') {
      setFloors(1);
    }
    if (params.get('seg') === 'apartemen') {
      setSegment('apartemen');
    } else if (params.get('seg') === 'rumah') {
      setSegment('rumah');
    }
    if (params.get('bill') === 'yearly') {
      setBillingCycle('yearly');
    } else if (params.get('bill') === 'monthly') {
      setBillingCycle('monthly');
    }
    setLoadedFromShare(true);
  }, []);

  const updateCount = (key: DeviceKey, nextValue: number) => {
    setCounts((prev) => ({ ...prev, [key]: clampDevice(key, nextValue) }));
  };

  const applyPreset = (preset: PresetScenario) => {
    setCounts({ ...preset.counts });
    setFloors(preset.floors);
    if (preset.segment) {
      setSegment(preset.segment);
    }
    setLoadedFromShare(false);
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

  const activeCatalogPackages = useMemo(() => {
    const targetCategory: PackageCategory = segment === 'apartemen' ? 'apartment_mall' : 'stream';
    const targetCycle: BillingCycle = segment === 'apartemen' ? billingCycle : 'monthly';
    return packages
      .filter((p) => p.category === targetCategory && p.billing_cycle === targetCycle)
      .sort((a, b) => a.speed_mbps - b.speed_mbps);
  }, [packages, segment, billingCycle]);

  const bestFitPackageId = useMemo(() => {
    if (activeCatalogPackages.length === 0) return null;
    const match = activeCatalogPackages.find(
      (p) => p.speed_mbps >= Math.max(calculation.totalRequiredMbps, 1)
    );
    return (match ?? activeCatalogPackages[activeCatalogPackages.length - 1]).id;
  }, [activeCatalogPackages, calculation.totalRequiredMbps]);

  const buildShareUrl = (): string => {
    const params = new URLSearchParams();
    for (const spec of DEVICE_SPECS) {
      params.set(spec.paramKey, String(counts[spec.key]));
    }
    params.set('lantai', String(floors));
    params.set('seg', segment);
    if (segment === 'apartemen') {
      params.set('bill', billingCycle);
    }
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://oxygenwifi.id';
    return `${origin}/kalkulator-wifi?${params.toString()}`;
  };

  const buildShareSummary = (url: string): string => {
    const deviceParts = DEVICE_SPECS.filter((s) => counts[s.key] > 0).map(
      (s) => `• ${s.label}: ${counts[s.key]} unit`
    );
    const bestPkg = activeCatalogPackages.find((p) => p.id === bestFitPackageId);
    const lines = [
      'Hasil Kalkulator Kecepatan WiFi — OxygenWiFi.id',
      `Kondisi bangunan: ${floors === 2 ? '2 Lantai (dinding bata/hebel)' : '1 Lantai'}`,
      `Total perangkat aktif bersamaan: ${calculation.totalDevices} unit`,
      ...(deviceParts.length > 0 ? deviceParts : ['• Belum ada perangkat dipilih']),
      `Estimasi beban aktif: ${calculation.downloadBaseMbps} Mbps down / ${calculation.uploadBaseMbps} Mbps up`,
      `Total kebutuhan (+${Math.round(calculation.bufferRate * 100)}% margin): ${calculation.totalRequiredMbps} Mbps`,
      `Rekomendasi tier: ${calculation.recommendation.packageTitle}`,
      ...(bestPkg
        ? [
            `Opsi katalog pas (${segment === 'apartemen' ? 'Apartemen Prabayar' : 'Perumahan'}): ${bestPkg.name} — ${formatIdr(bestPkg.price_idr)}${bestPkg.billing_cycle === 'yearly' ? '/tahun' : '/bulan'}`,
          ]
        : []),
      `Lihat & ubah simulasi: ${url}`,
    ];
    return lines.join('\n');
  };

  const triggerCopiedBadge = (mode: 'link' | 'summary') => {
    setCopiedMode(mode);
    window.setTimeout(() => {
      setCopiedMode((current) => (current === mode ? null : current));
    }, 2200);
  };

  const handleCopyLink = async () => {
    const url = buildShareUrl();
    const ok = await copyTextToClipboard(url);
    if (ok) triggerCopiedBadge('link');
  };

  const handleCopySummary = async () => {
    const url = buildShareUrl();
    const ok = await copyTextToClipboard(buildShareSummary(url));
    if (ok) triggerCopiedBadge('summary');
  };

  const handleNativeShare = async () => {
    const url = buildShareUrl();
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      await handleCopyLink();
      return;
    }
    try {
      await navigator.share({
        title: `Kebutuhan WiFi Rumah: ${calculation.totalRequiredMbps} Mbps (${calculation.recommendation.tierMbps} Mbps)`,
        text: `Estimasi kebutuhan WiFi rumah saya ${calculation.totalRequiredMbps} Mbps (${calculation.totalDevices} perangkat, ${floors} lantai) — rekomendasi ${calculation.recommendation.packageTitle}.`,
        url,
      });
    } catch {
      // Pengguna membatalkan dialog share
    }
  };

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
    <div className="space-y-8">
      {/* Main Interactive Calculator */}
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
                setLoadedFromShare(false);
              }}
              aria-label="Reset semua input perangkat"
              className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-slate-800 border border-white/15 px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Shared link banner */}
        {loadedFromShare && (
          <div className="bg-orange-50 border-b border-orange-200 px-6 py-2.5 flex items-center justify-between gap-3 text-xs font-semibold text-[#8A2900]">
            <span>
              Simulasi ini dimuat dari tautan hasil yang dibagikan. Anda bebas mengubah jumlah
              perangkat atau lantai di bawah.
            </span>
            <button
              type="button"
              onClick={() => setLoadedFromShare(false)}
              aria-label="Tutup pemberitahuan tautan"
              className="cursor-pointer rounded-md p-1 hover:bg-orange-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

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
                Isi jumlah perangkat yang biasanya menyala dan memakai internet{' '}
                <strong>di jam yang sama</strong> (misalnya jam kerja siang atau malam hari pukul
                19.00–22.00), bukan total perangkat yang tersimpan di laci.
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
                      floors === 1
                        ? 'bg-[#C23B00] text-white'
                        : 'bg-white text-slate-600 border border-slate-200'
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
                      floors === 2
                        ? 'bg-[#C23B00] text-white'
                        : 'bg-white text-slate-600 border border-slate-200'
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
          <div aria-live="polite" className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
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
                Termasuk margin cadangan +{Math.round(calculation.bufferRate * 100)}% (
                {calculation.bufferMbps} Mbps) untuk bangunan{' '}
                {floors === 2 ? '2 lantai (bata/hebel)' : '1 lantai'}.
              </p>

              {/* Download / Upload breakdown */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-white/10 border border-white/10 p-3">
                  <div className="text-slate-300 text-[11px] font-semibold">
                    Beban Download Aktif
                  </div>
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
                    style={{
                      width: `${Math.max(
                        calculation.totalDevices > 0 ? 6 : 0,
                        calculation.meterPercent
                      )}%`,
                    }}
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

              {/* Shareable Result Actions */}
              <div className="mt-4 pt-3.5 border-t border-white/15">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Simpan / Bagikan Hasil Simulasi
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyLink()}
                    className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-[11px] font-bold text-slate-100 hover:bg-white/20 transition-colors"
                  >
                    {copiedMode === 'link' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        <span className="text-emerald-200">Link Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopySummary()}
                    className="cursor-pointer flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-[11px] font-bold text-slate-100 hover:bg-white/20 transition-colors"
                  >
                    {copiedMode === 'summary' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        <span className="text-emerald-200">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Ringkasan</span>
                      </>
                    )}
                  </button>
                  {canNativeShare && (
                    <button
                      type="button"
                      onClick={() => void handleNativeShare()}
                      aria-label="Bagikan hasil simulasi"
                      className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-[11px] font-bold text-slate-100 hover:bg-white/20 transition-colors"
                    >
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Bagikan</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Contextual Internal Links based on live calculation */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A1D20]">
                  Pilihan Paket &amp; Cek Area Terkait
                </h3>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-extrabold text-[#C23B00]">
                  {recommendation.tierMbps} Mbps
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Berdasarkan estimasi <strong className="text-slate-900">{calculation.totalRequiredMbps} Mbps</strong>{' '}
                ({floors === 2 ? '2 lantai' : '1 lantai'}), lanjutkan ke halaman yang paling sesuai:
              </p>
              <div className="space-y-2">
                <Link
                  href="/paket"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-[#C23B00]/50 bg-orange-50/80 p-3 hover:border-[#C23B00] hover:bg-orange-50 transition-all"
                >
                  <div className="flex items-start gap-2.5">
                    <Wifi className="h-4 w-4 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] transition-colors">
                        Lihat detail paket Oxygen yang sesuai
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        Bandingkan seluruh pilihan kecepatan Stream 75–400 Mbps &amp; Apartemen Prabayar tanpa FUP.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#C23B00] mt-0.5" aria-hidden="true" />
                </Link>

                <Link
                  href="/promo-wifi-oxygen-185-ribu"
                  className={`group flex items-start justify-between gap-3 rounded-xl border p-3 transition-all ${
                    segment === 'rumah' && recommendation.tierMbps === 50
                      ? 'border-[#C23B00] bg-orange-50/70'
                      : 'border-slate-200 bg-slate-50/70 hover:border-[#C23B00] hover:bg-orange-50/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Home className="h-4 w-4 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-extrabold text-[#1A1D20] group-hover:text-[#C23B00] transition-colors">
                        Promo Stream 75 Mbps — Mulai Rp 185.000/bln
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        {recommendation.tierMbps === 50
                          ? 'Pas untuk kebutuhan ≤50 Mbps dengan ruang cadangan lega, bebas FUP & gratis instalasi*.'
                          : 'Lihat rincian promo perumahan tanpa FUP dan tabel upgrade ke Stream 100–400 Mbps.'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#C23B00] mt-0.5" aria-hidden="true" />
                </Link>

                <Link
                  href="/wifi-apartemen-prabayar-oxygen"
                  className={`group flex items-start justify-between gap-3 rounded-xl border p-3 transition-all ${
                    segment === 'apartemen'
                      ? 'border-sky-600 bg-sky-50/80'
                      : 'border-slate-200 bg-slate-50/70 hover:border-sky-600 hover:bg-sky-50/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Building2 className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-extrabold text-[#1A1D20] group-hover:text-sky-700 transition-colors">
                        WiFi Apartemen Prabayar — Mulai Rp 297.000/bln
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        Tinggal di apartemen Jakarta? Tanpa kontrak 1 tahun, sudah termasuk ONT, instalasi &amp; PPN 11%.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-700 mt-0.5" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    openTawkChat(
                      'calculator_contextual_cek_area',
                      'click_cek_area',
                      { required_mbps: calculation.totalRequiredMbps, floors, segment },
                      recommendation.tawkPackageName
                    )
                  }
                  className="cursor-pointer w-full text-left group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 hover:border-emerald-600 hover:bg-emerald-50/40 transition-all"
                >
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-extrabold text-[#1A1D20] group-hover:text-emerald-700 transition-colors">
                        Cek Jangkauan ODP Alamat Saya (Live Chat)
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                        Kirim kecamatan/alamat atau nama apartemen langsung ke admin untuk cek slot port fiber terbaru.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-700 mt-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Contextual Hot News Articles matching calculation */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A1D20] flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
                  <span>Panduan Hot News Relevan</span>
                </h3>
                <Link
                  href="/hot-news"
                  className="text-[11px] font-extrabold text-[#C23B00] hover:underline"
                >
                  Semua
                </Link>
              </div>
              <div className="space-y-2">
                {[
                  ...(floors === 2
                    ? [
                        {
                          href: '/hot-news/cara-optimalkan-sinyal-wifi-rumah-2-lantai',
                          tag: 'Prioritas 2 Lantai',
                          title: 'Cara Optimalkan Sinyal WiFi Rumah 2 Lantai (2,4 GHz vs 5 GHz)',
                        },
                        {
                          href: '/hot-news/hitung-kebutuhan-kecepatan-internet-keluarga',
                          tag: 'Panduan Bandwidth',
                          title: 'Cara Menghitung Kebutuhan Kecepatan Internet Keluarga (4K, WFH & Gaming)',
                        },
                      ]
                    : [
                        {
                          href: '/hot-news/hitung-kebutuhan-kecepatan-internet-keluarga',
                          tag: 'Panduan Bandwidth',
                          title: 'Cara Menghitung Kebutuhan Kecepatan Internet Keluarga (4K, WFH & Gaming)',
                        },
                        {
                          href: '/hot-news/cara-optimalkan-sinyal-wifi-rumah-2-lantai',
                          tag: 'Tips Router Dual-Band',
                          title: 'Cara Optimalkan Sinyal WiFi Rumah 2 Lantai (2,4 GHz vs 5 GHz)',
                        },
                      ]),
                  ...(segment === 'apartemen'
                    ? [
                        {
                          href: '/hot-news/solusi-wifi-apartemen-prabayar-tanpa-kontrak',
                          tag: 'Info Apartemen',
                          title: 'Solusi WiFi Apartemen Prabayar Tanpa Kontrak Mulai Rp 297rb',
                        },
                      ]
                    : [
                        {
                          href: '/hot-news/promo-wifi-75-mbps-185-ribu-desember-2026',
                          tag:
                            recommendation.tierMbps === 50
                              ? 'Pas untuk 50–75 Mbps'
                              : 'Promo Desember 2026',
                          title: 'Rincian Promo WiFi 75 Mbps Rp 185 Ribu/Bulan & Gratis Instalasi',
                        },
                      ]),
                  {
                    href: '/hot-news/beda-internet-true-unlimited-dan-fup',
                    tag: 'Panduan WiFi',
                    title: 'Beda Internet True Unlimited vs FUP di Akhir Bulan',
                  },
                ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-start justify-between gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 hover:border-[#C23B00] hover:bg-orange-50/40 transition-colors"
                    >
                      <div>
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#C23B00]">
                          {item.tag}
                        </span>
                        <div className="text-xs font-bold text-[#1A1D20] group-hover:text-[#C23B00] leading-snug mt-0.5">
                          {item.title}
                        </div>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#C23B00] mt-1"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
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
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#C23B00] mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Router / Repeater Placement Advice */}
            <div
              className={`rounded-2xl border p-5 ${
                floors === 2 ? 'bg-orange-50/70 border-orange-200' : 'bg-sky-50/60 border-sky-200'
              }`}
            >
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A1D20] flex items-center gap-2 mb-3">
                <Router
                  className={`h-4 w-4 shrink-0 ${
                    floors === 2 ? 'text-[#C23B00]' : 'text-sky-700'
                  }`}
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

      {/* Feature 1: Live Price & Fit Comparison Matrix */}
      {activeCatalogPackages.length > 0 && (
        <section
          aria-labelledby="perbandingan-paket-heading"
          className="rounded-3xl bg-white border border-slate-200/90 shadow-xs p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#C23B00]">
                Simulasi Harga Otomatis • Data Katalog Aktif
              </span>
              <h2
                id="perbandingan-paket-heading"
                className="mt-2 text-xl sm:text-2xl font-extrabold text-[#1A1D20] tracking-tight"
              >
                Perbandingan Harga Paket Berdasarkan Kebutuhan Anda ({calculation.totalRequiredMbps}{' '}
                Mbps)
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Bandingkan estimasi biaya per perangkat, biaya per Mbps, serta utilisasi beban pada
                setiap paket aktif tanpa FUP.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Pilih segmen hunian"
                className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={segment === 'rumah'}
                  onClick={() => setSegment('rumah')}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-extrabold transition-all ${
                    segment === 'rumah'
                      ? 'bg-[#0F172A] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Perumahan (Stream)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={segment === 'apartemen'}
                  onClick={() => setSegment('apartemen')}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-extrabold transition-all ${
                    segment === 'apartemen'
                      ? 'bg-[#0F172A] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Apartemen (Prabayar)
                </button>
              </div>

              {segment === 'apartemen' && (
                <div
                  role="tablist"
                  aria-label="Pilih siklus pembayaran apartemen"
                  className="inline-flex rounded-xl bg-sky-50 p-1 border border-sky-200"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === 'monthly'}
                    onClick={() => setBillingCycle('monthly')}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-extrabold transition-all ${
                      billingCycle === 'monthly'
                        ? 'bg-sky-700 text-white shadow-2xs'
                        : 'text-sky-900 hover:bg-sky-100'
                    }`}
                  >
                    Bulanan
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === 'yearly'}
                    onClick={() => setBillingCycle('yearly')}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-extrabold transition-all ${
                      billingCycle === 'yearly'
                        ? 'bg-sky-700 text-white shadow-2xs'
                        : 'text-sky-900 hover:bg-sky-100'
                    }`}
                  >
                    Yearly (Hemat 2 Bln)
                  </button>
                </div>
              )}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
              activeCatalogPackages.length >= 5
                ? 'lg:grid-cols-3 xl:grid-cols-5'
                : 'lg:grid-cols-4'
            }`}
          >
            {activeCatalogPackages.map((pkg) => {
              const isBestFit = pkg.id === bestFitPackageId;
              const isUnder =
                calculation.totalRequiredMbps > pkg.speed_mbps && calculation.totalDevices > 0;
              const pkgUtil =
                calculation.totalDevices > 0
                  ? Math.round((calculation.totalRequiredMbps / pkg.speed_mbps) * 100)
                  : 0;
              const monthlyEq =
                pkg.billing_cycle === 'yearly' ? Math.round(pkg.price_idr / 12) : pkg.price_idr;
              const costPerMbps = Math.round(monthlyEq / Math.max(pkg.speed_mbps, 1));
              const costPerDevice =
                calculation.totalDevices > 0
                  ? Math.round(monthlyEq / calculation.totalDevices)
                  : null;
              const yearlySavings =
                pkg.billing_cycle === 'yearly' &&
                pkg.normal_price_idr &&
                pkg.normal_price_idr > pkg.price_idr
                  ? pkg.normal_price_idr - pkg.price_idr
                  : null;

              let fitLabel = 'Lebih Lega';
              let fitClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
              if (isBestFit && !isUnder) {
                fitLabel = 'Rekomendasi Pas';
                fitClass = 'bg-[#C23B00] text-white border-[#C23B00]';
              } else if (isBestFit && isUnder) {
                fitLabel = 'Tertinggi di Segmen';
                fitClass = 'bg-[#C23B00] text-white border-[#C23B00]';
              } else if (isUnder) {
                fitLabel = 'Di Bawah Beban';
                fitClass = 'bg-amber-50 text-amber-900 border-amber-200';
              }

              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition-all ${
                    isBestFit
                      ? 'border-[#C23B00] bg-orange-50/35 ring-2 ring-[#C23B00]/20 shadow-md'
                      : 'border-slate-200 bg-slate-50/40 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="rounded-md bg-[#0F172A] px-2 py-0.5 text-[11px] font-extrabold text-white">
                        {pkg.speed_mbps} Mbps
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${fitClass}`}
                      >
                        {fitLabel}
                      </span>
                    </div>

                    <div className="mt-3 text-sm font-extrabold text-[#1A1D20] leading-snug">
                      {pkg.name}
                    </div>

                    <div className="mt-2.5 pb-3 border-b border-slate-200/80">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-extrabold text-[#C23B00]">
                          {formatIdr(pkg.price_idr)}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {pkg.billing_cycle === 'yearly' ? '/tahun' : '/bln'}
                        </span>
                      </div>
                      {pkg.billing_cycle === 'yearly' && (
                        <div className="mt-0.5 text-[11px] text-slate-600">
                          Setara <strong>{formatIdr(monthlyEq)}/bln</strong>
                          {yearlySavings && (
                            <span className="block text-emerald-700 font-bold">
                              Hemat {formatIdr(yearlySavings)} vs bulanan
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Utilization meter */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-slate-500">Beban Simulasi</span>
                        <span className={isUnder ? 'text-amber-800' : 'text-slate-800'}>
                          {pkgUtil}%
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isUnder
                              ? 'bg-amber-500'
                              : isBestFit
                              ? 'bg-[#C23B00]'
                              : 'bg-emerald-600'
                          }`}
                          style={{ width: `${Math.min(100, pkgUtil)}%` }}
                        />
                      </div>
                    </div>

                    <dl className="mt-3 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-slate-500">Biaya / Mbps</dt>
                        <dd className="font-bold text-slate-800">{formatIdr(costPerMbps)}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-slate-500">Biaya / perangkat</dt>
                        <dd className="font-bold text-slate-800">
                          {costPerDevice ? `${formatIdr(costPerDevice)}/bln` : '—'}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-slate-500">Unduh {simFileGb} GB</dt>
                        <dd className="font-bold text-slate-800">
                          ±{formatTransferEta(simFileGb, pkg.speed_mbps)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openTawkChat(
                        'kalkulator_compare_card',
                        'open_chat_widget',
                        {
                          package_id: pkg.id,
                          total_mbps: calculation.totalRequiredMbps,
                          floors,
                          segment,
                        },
                        `${pkg.name} (Kalkulator: ${calculation.totalRequiredMbps} Mbps)`
                      )
                    }
                    className={`cursor-pointer mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-extrabold transition-colors ${
                      isBestFit
                        ? 'bg-[#C23B00] text-white hover:bg-[#A63200]'
                        : 'bg-[#0F172A] text-white hover:bg-[#C23B00]'
                    }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pilih via Live Chat</span>
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            {segment === 'apartemen'
              ? 'Harga paket Apartemen / Close Area sistem prabayar sudah termasuk gratis biaya instalasi (normal Rp 400.000), sewa modem ONT, dan PPN 11%.'
              : 'Seluruh paket Perumahan Stream bersifat Unlimited tanpa FUP dengan gratis pinjam modem ONT Dual Band. Ketersediaan paket & ketentuan promo dapat dicek langsung lewat Live Chat atau form cek area.'}
          </p>
        </section>
      )}

      {/* Feature 2: Interactive Download & Upload ETA Simulator */}
      <section
        aria-labelledby="simulasi-transfer-heading"
        className="rounded-3xl bg-white border border-slate-200/90 shadow-xs p-5 sm:p-8 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Simulasi Waktu Nyata (~90% Efektif)
            </span>
            <h2
              id="simulasi-transfer-heading"
              className="mt-2 text-lg sm:text-xl font-extrabold text-[#1A1D20]"
            >
              Seberapa Cepat Unduh &amp; Unggah File {simFileGb} GB?
            </h2>
          </div>

          <div
            role="radiogroup"
            aria-label="Pilih ukuran file simulasi"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILE_SIZE_PRESETS.map((preset) => (
              <button
                key={preset.gb}
                type="button"
                role="radio"
                aria-checked={simFileGb === preset.gb}
                onClick={() => setSimFileGb(preset.gb)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                  simFileGb === preset.gb
                    ? 'bg-[#C23B00] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
          {([50, 100, 200] as const).map((tier) => {
            const isRec = recommendation.tierMbps === tier;
            const eta = formatTransferEta(simFileGb, tier);
            const barWidth = Math.max(18, Math.round((50 / tier) * 100));
            return (
              <div
                key={tier}
                className={`rounded-2xl border p-4 ${
                  isRec
                    ? 'border-[#C23B00] bg-orange-50/50 ring-1 ring-[#C23B00]/25'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#1A1D20]">
                    {tier} Mbps (1:1)
                  </span>
                  {isRec && (
                    <span className="rounded bg-[#C23B00] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                      Pas
                    </span>
                  )}
                </div>
                <div className="mt-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-slate-700">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Download className="h-3.5 w-3.5 text-[#C23B00]" aria-hidden="true" />
                      Download
                    </span>
                    <strong className="text-[#1A1D20]">{eta}</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-700">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Upload className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      Upload
                    </span>
                    <strong className="text-emerald-800">{eta}</strong>
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${isRec ? 'bg-[#C23B00]' : 'bg-[#0F172A]'}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[10px] text-slate-500">
                  ±{((tier * 0.9) / 8).toFixed(1)} MB/s efektif
                </p>
              </div>
            );
          })}

          {/* Reference comparison: Asimetris 1:5 */}
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-slate-700">100 Mbps (1:5)</span>
              <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                Pembanding
              </span>
            </div>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-700">
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Download className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  Download
                </span>
                <strong className="text-slate-700">{formatTransferEta(simFileGb, 100)}</strong>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Upload className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                  Upload (20 Mbps)
                </span>
                <strong className="text-rose-700">{formatTransferEta(simFileGb, 20)}</strong>
              </div>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-rose-100 overflow-hidden">
              <div className="h-full w-full rounded-full bg-rose-500" />
            </div>
            <p className="mt-1.5 text-[10px] text-slate-500">
              Upload 5× lebih lama pada koneksi asimetris lama
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
