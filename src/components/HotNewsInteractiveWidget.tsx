'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

export type HotNewsWidgetId = 'ping-jitter-checker' | 'technician-checklist';

const TECHNICIAN_CHECKLIST_ITEMS = [
  {
    id: 'ont-spot',
    title: 'Hindari "Penjara Sinyal" saat tentukan titik ONT',
    detail: 'Area terbuka, tinggi ~1,2–1,5 m, jauh dari lemari besi, microwave, dan dinding lembap.',
  },
  {
    id: 'indoor-cable',
    title: 'Sepakati jalur kabel indoor sebelum pengeboran',
    detail: 'Ikuti sudut plafon/conduit rapi agar kabel fiber tidak terinjak atau tertekuk tajam.',
  },
  {
    id: 'split-ssid',
    title: 'Pisahkan nama SSID 2,4 GHz dan 5 GHz',
    detail: 'Kunci HP & laptop kerja di 5 GHz; perangkat smart home di 2,4 GHz.',
  },
  {
    id: 'two-point-test',
    title: 'Uji kecepatan di dua titik berbeda',
    detail: 'Tes tepat di dekat router (atau kabel LAN) dan di kamar kerja terjauh pintu tertutup.',
  },
  {
    id: 'connector-neat',
    title: 'Cek kerapian konektor & ventilasi adaptor',
    detail: 'Pastikan patch cord tidak tegang dan adaptor tidak tertutup tumpukan barang.',
  },
  {
    id: 'photo-label',
    title: 'Foto label belakang router & nomor layanan',
    detail: 'Simpan Serial Number (SN), IP admin, dan ID pelanggan di galeri ponsel.',
  },
  {
    id: 'verify-active',
    title: 'Simpan bukti konfirmasi & cek koneksi aktif stabil',
    detail: 'Buka beberapa situs dan streaming video singkat sebelum tanda tangan berita acara.',
  },
];

function PingJitterChecker() {
  const [pingPagi, setPingPagi] = useState<string>('12');
  const [pingMalam, setPingMalam] = useState<string>('48');
  const [jitterMalam, setJitterMalam] = useState<string>('14');
  const [packetLoss, setPacketLoss] = useState<string>('0');

  const evaluation = useMemo(() => {
    const pPagi = Math.max(1, Number(pingPagi) || 1);
    const pMalam = Math.max(0, Number(pingMalam) || 0);
    const jMalam = Math.max(0, Number(jitterMalam) || 0);
    const loss = Math.max(0, Number(packetLoss) || 0);
    const ratio = pMalam / pPagi;
    const diff = pMalam - pPagi;

    if (ratio >= 3 || pMalam > 60 || jMalam > 20 || loss >= 1) {
      return {
        tier: 'congested' as const,
        label: 'Indikasi Kepadatan Node / Pembatasan Jam Sibuk',
        tone: 'border-rose-200 bg-rose-50 text-rose-900',
        badge: 'bg-rose-600 text-white',
        icon: AlertTriangle,
        ratio,
        diff,
        advice:
          'Lonjakan ping/jitter atau adanya packet loss >= 1% menandakan jalur mulai padat saat jam 19.00–22.00 WIB. Coba uji pakai kabel LAN atau Wi-Fi 5 GHz dulu; bila tetap drop, pertimbangkan koneksi fiber tanpa FUP.',
      };
    }

    if (pMalam <= 35 && jMalam <= 10 && loss === 0 && ratio < 2) {
      return {
        tier: 'healthy' as const,
        label: 'Stabil & Sehat di Jam Sibuk',
        tone: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        badge: 'bg-emerald-700 text-white',
        icon: ShieldCheck,
        ratio,
        diff,
        advice:
          'Jalur internet Anda masih sangat sehat untuk Zoom/Meet, game online, dan streaming malam hari. Lanjutkan pencatatan hingga 3 hari berturut-turut sebagai pembanding.',
      };
    }

    return {
      tier: 'moderate' as const,
      label: 'Mulai Padat — Perlu Optimasi Lokal',
      tone: 'border-amber-200 bg-amber-50 text-amber-950',
      badge: 'bg-amber-600 text-white',
      icon: Activity,
      ratio,
      diff,
      advice:
        'Terjadi kenaikan latensi moderat saat malam hari. Pastikan perangkat kerja memakai Wi-Fi 5 GHz atau kabel LAN, pisahkan jaringan tamu, dan pantau lagi selama 2 malam berikutnya.',
    };
  }, [pingPagi, pingMalam, jitterMalam, packetLoss]);

  const StatusIcon = evaluation.icon;

  return (
    <section
      aria-labelledby="ping-jitter-widget-heading"
      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            Mini-Alat Interaktif
          </span>
          <h3
            id="ping-jitter-widget-heading"
            className="mt-2 text-base sm:text-lg font-extrabold text-[#1A1D20]"
          >
            Cek Selisih Ping &amp; Jitter (Log Uji 3 Hari)
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Masukkan hasil Speedtest pagi (09.00 WIB) dan malam (20.00 WIB) untuk membaca status
            stabilitas jalur secara instan.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPingPagi('12');
            setPingMalam('48');
            setJitterMalam('14');
            setPacketLoss('0');
          }}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Contoh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="space-y-1.5">
          <label htmlFor="pj-ping-pagi" className="block text-xs font-extrabold text-slate-700">
            Ping Pagi 09.00 WIB (ms)
          </label>
          <input
            id="pj-ping-pagi"
            type="number"
            min={1}
            max={999}
            value={pingPagi}
            onChange={(e) => setPingPagi(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#C23B00] focus:outline-none focus:ring-2 focus:ring-[#C23B00]/20"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pj-ping-malam" className="block text-xs font-extrabold text-slate-700">
            Ping Malam 20.00 WIB (ms)
          </label>
          <input
            id="pj-ping-malam"
            type="number"
            min={0}
            max={999}
            value={pingMalam}
            onChange={(e) => setPingMalam(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#C23B00] focus:outline-none focus:ring-2 focus:ring-[#C23B00]/20"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pj-jitter-malam" className="block text-xs font-extrabold text-slate-700">
            Jitter Malam (ms)
          </label>
          <input
            id="pj-jitter-malam"
            type="number"
            min={0}
            max={500}
            value={jitterMalam}
            onChange={(e) => setJitterMalam(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#C23B00] focus:outline-none focus:ring-2 focus:ring-[#C23B00]/20"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pj-packet-loss" className="block text-xs font-extrabold text-slate-700">
            Packet Loss (%)
          </label>
          <input
            id="pj-packet-loss"
            type="number"
            min={0}
            max={100}
            step={0.5}
            value={packetLoss}
            onChange={(e) => setPacketLoss(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-[#C23B00] focus:outline-none focus:ring-2 focus:ring-[#C23B00]/20"
          />
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${evaluation.tone}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${evaluation.badge}`}>
            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{evaluation.label}</span>
          </span>
          <span className="text-xs font-extrabold">
            Selisih: {evaluation.diff >= 0 ? `+${evaluation.diff}` : evaluation.diff} ms (
            {evaluation.ratio.toFixed(1)}×)
          </span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed">{evaluation.advice}</p>
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <Link
            href="/paket"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C23B00] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
          >
            <span>Lihat Paket Oxylite Tanpa FUP</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/kalkulator-wifi"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
          >
            <span>Hitung di Kalkulator Wi-Fi</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TechnicianChecklist() {
  const [checked, setChecked] = useState<boolean[]>(
    () => Array(TECHNICIAN_CHECKLIST_ITEMS.length).fill(false)
  );

  const completedCount = checked.filter(Boolean).length;
  const totalCount = TECHNICIAN_CHECKLIST_ITEMS.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const toggleItem = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <section
      aria-labelledby="tech-checklist-widget-heading"
      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Checklist Interaktif
          </span>
          <h3
            id="tech-checklist-widget-heading"
            className="mt-2 text-base sm:text-lg font-extrabold text-[#1A1D20]"
          >
            7 Cek Wajib Sebelum Teknisi Pasang Wi-Fi Pulang
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            role="status"
            aria-live="polite"
            className={`rounded-full px-3.5 py-1 text-xs font-extrabold ${
              completedCount === totalCount
                ? 'bg-emerald-700 text-white'
                : 'bg-[#0F172A] text-white'
            }`}
          >
            {`${completedCount}/${totalCount} Selesai`}
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => setChecked(Array(totalCount).fill(false))}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-bold text-slate-700 hover:border-[#C23B00] hover:text-[#C23B00] transition-colors"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Ulang</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div
        role="progressbar"
        aria-label="Progres checklist pemasangan Wi-Fi"
        aria-valuenow={completedCount}
        aria-valuemin={0}
        aria-valuemax={totalCount}
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className={`h-full transition-all duration-300 ${
            completedCount === totalCount ? 'bg-emerald-600' : 'bg-[#C23B00]'
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ul className="space-y-2.5">
        {TECHNICIAN_CHECKLIST_ITEMS.map((item, idx) => {
          const inputId = `tech-check-${item.id}`;
          const isDone = checked[idx];
          return (
            <li key={item.id}>
              <label
                htmlFor={inputId}
                className={`cursor-pointer flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/80'
                    : 'border-slate-200 bg-white hover:border-[#C23B00]/50'
                }`}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggleItem(idx)}
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-emerald-700 cursor-pointer"
                />
                <span className="flex-1 space-y-0.5">
                  <span
                    className={`block text-xs sm:text-sm font-extrabold ${
                      isDone ? 'text-emerald-900 line-through' : 'text-[#1A1D20]'
                    }`}
                  >
                    {idx + 1}. {item.title}
                  </span>
                  <span className="block text-[11px] sm:text-xs text-slate-600 leading-snug">
                    {item.detail}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {completedCount === totalCount && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300 bg-emerald-100/80 px-4 py-3 text-xs sm:text-sm font-extrabold text-emerald-900 flex items-center gap-2"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>7/7 Selesai — Instalasi rapi &amp; siap menandatangani berita acara!</span>
        </div>
      )}
    </section>
  );
}

export function HotNewsInteractiveWidget({ widgetId }: { widgetId: HotNewsWidgetId }) {
  if (widgetId === 'ping-jitter-checker') {
    return <PingJitterChecker />;
  }
  return <TechnicianChecklist />;
}
