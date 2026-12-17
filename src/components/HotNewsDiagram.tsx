import React from 'react';

export type HotNewsDiagramId =
  | 'ont-led-status'
  | 'fiber-vs-copper-storm'
  | 'oxygen-circle-4-steps';

interface HotNewsDiagramProps {
  diagramId: HotNewsDiagramId;
}

export function HotNewsDiagram({ diagramId }: HotNewsDiagramProps) {
  if (diagramId === 'ont-led-status') {
    return (
      <figure className="rounded-2xl border border-slate-200 bg-[#0B1120] p-4 sm:p-6 text-white shadow-xs overflow-hidden">
        <svg
          viewBox="0 0 760 250"
          role="img"
          aria-label="Diagram panel lampu LED indikator modem fiber ONT: POWER hijau normal, PON hijau stabil atau berkedip registrasi, LOS merah tanda putus optik, LAN, 2.4G/5G, dan INET"
          className="w-full h-auto"
        >
          <rect x="8" y="8" width="744" height="234" rx="18" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <text x="32" y="40" fill="#F8FAFC" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">
            PANEL INDIKATOR LED MODEM FIBER (ONT)
          </text>
          <text x="32" y="59" fill="#94A3B8" fontSize="11.5" fontFamily="system-ui, sans-serif">
            Posisi lampu paling krusial saat mengecek koneksi putus: PON &amp; LOS
          </text>

          {/* Modem Faceplate Strip */}
          <rect x="28" y="78" width="704" height="96" rx="14" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />

          {/* 6 LEDs */}
          {[
            { x: 86, label: 'POWER', color: '#22C55E', glow: '#22C55E', state: 'Hijau Diam', sub: 'Normal' },
            { x: 204, label: 'PON', color: '#F59E0B', glow: '#F59E0B', state: 'Berkedip', sub: 'Sinkron OLT' },
            { x: 322, label: 'LOS', color: '#EF4444', glow: '#EF4444', state: 'Merah!', sub: 'Optik Putus' },
            { x: 440, label: 'LAN', color: '#22C55E', glow: '#22C55E', state: 'Kedip Cepat', sub: 'Kabel Aktif' },
            { x: 558, label: '2.4G / 5G', color: '#38BDF8', glow: '#38BDF8', state: 'Nyala/Kedip', sub: 'WiFi Aktif' },
            { x: 674, label: 'INET', color: '#22C55E', glow: '#22C55E', state: 'Hijau Aktif', sub: 'Online' },
          ].map((led) => (
            <g key={led.label}>
              <circle cx={led.x} cy="108" r="14" fill={led.glow} opacity="0.22" />
              <circle cx={led.x} cy="108" r="7.5" fill={led.color} />
              <text
                x={led.x}
                y="138"
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                {led.label}
              </text>
              <text
                x={led.x}
                y="154"
                textAnchor="middle"
                fill={led.label === 'LOS' ? '#FCA5A5' : led.label === 'PON' ? '#FCD34D' : '#CBD5E1'}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                {led.state}
              </text>
              <text
                x={led.x}
                y="167"
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="9.5"
                fontFamily="system-ui, sans-serif"
              >
                {led.sub}
              </text>
            </g>
          ))}

          {/* Legend */}
          <circle cx="42" cy="206" r="5" fill="#22C55E" />
          <text x="54" y="210" fill="#CBD5E1" fontSize="11.5" fontFamily="system-ui, sans-serif">
            Hijau Stabil = Normal &amp; Terhubung
          </text>
          <circle cx="290" cy="206" r="5" fill="#F59E0B" />
          <text x="302" y="210" fill="#FDE68A" fontSize="11.5" fontFamily="system-ui, sans-serif">
            PON Berkedip Terus = Gagal Registrasi OLT
          </text>
          <circle cx="560" cy="206" r="5" fill="#EF4444" />
          <text x="572" y="210" fill="#FCA5A5" fontSize="11.5" fontFamily="system-ui, sans-serif">
            LOS Merah = Sinyal Optik Hilang
          </text>
        </svg>
        <figcaption className="mt-2.5 text-[11px] text-slate-300 leading-snug">
          Ilustrasi panel lampu indikator modem fiber ONT. Pada kondisi sehat, lampu LOS harus mati
          total sementara POWER, PON, dan INET menyala hijau stabil.
        </figcaption>
      </figure>
    );
  }

  if (diagramId === 'fiber-vs-copper-storm') {
    return (
      <figure className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs overflow-hidden">
        <svg
          viewBox="0 0 760 285"
          role="img"
          aria-label="Diagram perbandingan jalur kaca dielektrik fiber optic yang tahan hujan dan tidak menghantarkan petir versus kabel tembaga konduktor listrik, serta titik perlindungan adaptor listrik ONT memakai surge protector atau mini UPS 12V"
          className="w-full h-auto"
        >
          <rect x="6" y="6" width="748" height="273" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Row 1: Fiber Optic */}
          <rect x="24" y="22" width="712" height="72" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.2" />
          <text x="42" y="45" fill="#065F46" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">
            1. JALUR FIBER OPTIC (FTTH) — SERAT KACA DIELEKTRIK
          </text>
          <rect x="42" y="55" width="160" height="28" rx="7" fill="#059669" />
          <text x="122" y="73" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
            Sinyal Cahaya (Laser)
          </text>
          <line x1="206" y1="69" x2="262" y2="69" stroke="#059669" strokeWidth="3" strokeDasharray="6 4" />
          <rect x="268" y="55" width="236" height="28" rx="7" fill="#FFFFFF" stroke="#10B981" />
          <text x="386" y="73" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
            Non-Konduktor: Tidak Hantarkan Petir
          </text>
          <line x1="508" y1="69" x2="554" y2="69" stroke="#059669" strokeWidth="3" />
          <rect x="560" y="55" width="158" height="28" rx="7" fill="#0F172A" />
          <text x="639" y="73" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
            Port Optik ONT Aman
          </text>

          {/* Row 2: Copper */}
          <rect x="24" y="106" width="712" height="72" rx="12" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.2" />
          <text x="42" y="129" fill="#991B1B" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">
            2. JALUR KABEL TEMBAGA (COAXIAL / DSL) — KONDUKTOR LOGAM
          </text>
          <rect x="42" y="139" width="160" height="28" rx="7" fill="#DC2626" />
          <text x="122" y="157" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
            Sinyal Arus Listrik
          </text>
          <line x1="206" y1="153" x2="262" y2="153" stroke="#DC2626" strokeWidth="3" />
          <rect x="268" y="139" width="236" height="28" rx="7" fill="#FFFFFF" stroke="#EF4444" />
          <text x="386" y="157" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
            Rentan Induksi Petir &amp; Korosi Air
          </text>
          <line x1="508" y1="153" x2="554" y2="153" stroke="#DC2626" strokeWidth="3" />
          <rect x="560" y="139" width="158" height="28" rx="7" fill="#7F1D1D" />
          <text x="639" y="157" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
            Modem &amp; Sinyal Rawan
          </text>

          {/* Row 3: Real Risk Point on Fiber (PLN Power) */}
          <rect x="24" y="190" width="712" height="74" rx="12" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.4" />
          <text x="42" y="213" fill="#9A3412" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">
            3. TITIK YANG WAJIB DIAMANKAN DI RUMAH FIBER: JALUR LISTRIK PLN
          </text>
          <rect x="42" y="224" width="146" height="28" rx="7" fill="#C23B00" />
          <text x="115" y="242" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
            Stopkontak PLN
          </text>
          <line x1="192" y1="238" x2="236" y2="238" stroke="#EA580C" strokeWidth="3" />
          <rect x="242" y="224" width="268" height="28" rx="7" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
          <text x="376" y="242" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
            Surge Protector / Mini UPS DC 12V
          </text>
          <line x1="514" y1="238" x2="554" y2="238" stroke="#EA580C" strokeWidth="3" />
          <rect x="560" y="224" width="158" height="28" rx="7" fill="#0F172A" />
          <text x="639" y="242" textAnchor="middle" fill="#FDBA74" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
            Adaptor ONT Terlindungi
          </text>
        </svg>
        <figcaption className="mt-2.5 text-[11px] text-slate-600 leading-snug">
          Kabel fiber optik berbahan kaca tidak menghantarkan lonjakan listrik petir, namun adaptor
          listrik modem ONT tetap terhubung ke PLN sehingga wajib dilindungi surge protector atau
          Mini UPS DC 12V.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50/70 via-white to-emerald-50/60 p-4 sm:p-6 shadow-xs overflow-hidden">
      <svg
        viewBox="0 0 760 220"
        role="img"
        aria-label="Diagram 4 langkah klaim bonus potongan tagihan Rp 100.000 Program MGM Oxygen Circle melalui WhatsApp resmi 0817 9088 885"
        className="w-full h-auto"
      >
        <rect x="6" y="6" width="748" height="208" rx="16" fill="#FFFFFF" stroke="#FED7AA" strokeWidth="1.5" />
        <text x="28" y="38" fill="#0F172A" fontSize="14.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          ALUR 4 LANGKAH KLAIM BONUS OXYGEN CIRCLE (POTONGAN Rp 100.000)
        </text>
        <rect x="546" y="19" width="190" height="24" rx="12" fill="#C23B00" />
        <text x="641" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="system-ui, sans-serif">
          BERLAKU S.D. 31 DES 2026
        </text>

        {[
          { x: 24, num: '01', title: 'Hubungi WA Resmi', line1: 'Chat 0817 9088 885', line2: 'atau Live Chat web', color: '#C23B00' },
          { x: 204, num: '02', title: 'Isi Data Teman', line1: 'Nama lengkap, WA', line2: 'aktif & email rekan', color: '#0284C7' },
          { x: 384, num: '03', title: 'Lampirkan Bukti', line1: 'Siapkan screenshot', line2: 'chat rekomendasi', color: '#7C3AED' },
          { x: 564, num: '04', title: 'Bonus Rp 100rb', line1: 'Rekan terpasang →', line2: 'potongan tagihan', color: '#15803D' },
        ].map((step, i) => (
          <g key={step.num}>
            <rect x={step.x} y="62" width="164" height="132" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x={step.x + 14} y="76" width="38" height="24" rx="8" fill={step.color} />
            <text
              x={step.x + 33}
              y="92"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11.5"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              {step.num}
            </text>
            <text x={step.x + 14} y="122" fill="#0F172A" fontSize="12.5" fontWeight="800" fontFamily="system-ui, sans-serif">
              {step.title}
            </text>
            <text x={step.x + 14} y="144" fill="#475569" fontSize="11" fontFamily="system-ui, sans-serif">
              {step.line1}
            </text>
            <text x={step.x + 14} y="160" fill="#475569" fontSize="11" fontFamily="system-ui, sans-serif">
              {step.line2}
            </text>
            {i < 3 && (
              <polygon
                points={`${step.x + 168},122 ${step.x + 178},128 ${step.x + 168},134`}
                fill="#EA580C"
              />
            )}
          </g>
        ))}
      </svg>
      <figcaption className="mt-2.5 text-[11px] text-slate-600 leading-snug">
        Alur resmi klaim program referral Oxygen Circle (Member Get Member) melalui WhatsApp Yovi
        Oxygen 0817 9088 885 — potongan tagihan Rp 100.000 per tetangga atau teman yang berhasil
        terpasang.
      </figcaption>
    </figure>
  );
}
