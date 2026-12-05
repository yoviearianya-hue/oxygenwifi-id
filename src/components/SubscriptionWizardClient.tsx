'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import type { PackageItem, SubscriptionLead } from '@/types/cms';
import { buildWhatsAppUrl, formatBillingCycle, formatIdr } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { openTawkChat } from '@/lib/tawk';
import { WhatsAppLogo } from './BrandLogos';

interface Props {
  packages: PackageItem[];
  initialPackageId?: string;
  initialCategory?: string;
  initialSegment?: 'rumah' | 'apartemen';
  initialAddress?: string;
}

const STEPS = [
  { num: 1, title: 'Lokasi & Paket' },
  { num: 2, title: 'Identitas Pelanggan' },
  { num: 3, title: 'Jadwal & Ketentuan' },
  { num: 4, title: 'Konfirmasi Order' },
];

export function SubscriptionWizardClient({
  packages,
  initialPackageId,
  initialCategory,
  initialSegment = 'rumah',
  initialAddress = '',
}: Props) {
  const [step, setStep] = useState(1);
  const [segment, setSegment] = useState<'rumah' | 'apartemen'>(
    initialPackageId?.startsWith('apt-') || initialCategory === 'apartment_mall'
      ? 'apartemen'
      : initialSegment
  );

  const filteredMainPackages = useMemo(() => {
    const targetCategory = segment === 'apartemen' ? 'apartment_mall' : 'stream';
    return packages
      .filter((p) => p.status === 'active' && p.category === targetCategory)
      .sort((a, b) => a.speed_mbps - b.speed_mbps);
  }, [packages, segment]);

  const defaultPkg = useMemo(() => {
    if (initialPackageId) {
      const found = packages.find((p) => p.status === 'active' && p.id === initialPackageId);
      if (found) return found.id;
    }
    return filteredMainPackages.find((p) => p.speed_mbps === 100)?.id || filteredMainPackages[0]?.id || '';
  }, [initialPackageId, packages, filteredMainPackages]);

  const [selectedPackageId, setSelectedPackageId] = useState(defaultPkg);
  const [selectedAddons] = useState<string[]>([]);

  const handleSegmentSwitch = (nextSeg: 'rumah' | 'apartemen') => {
    setSegment(nextSeg);
    const nextCat = nextSeg === 'apartemen' ? 'apartment_mall' : 'stream';
    const nextList = packages
      .filter((p) => p.status === 'active' && p.category === nextCat)
      .sort((a, b) => a.speed_mbps - b.speed_mbps);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPackageId)) {
      const preferred = nextList.find((p) => p.speed_mbps === 100) || nextList[0];
      setSelectedPackageId(preferred.id);
    }
  };
  const [address, setAddress] = useState(initialAddress);
  const [buildingUnit, setBuildingUnit] = useState('');

  // Step 2: Identity
  const [fullName, setFullName] = useState('');
  const [nik, setNik] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [ktpFileName, setKtpFileName] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Step 3: Schedule & Consent
  const tomorrow = new Date(Date.now() + 86400_000 * 2).toISOString().slice(0, 10);
  const [installDate, setInstallDate] = useState(tomorrow);
  const [installSlot, setInstallSlot] = useState('Pagi (09:00 – 12:00 WIB)');
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedLead, setConfirmedLead] = useState<SubscriptionLead | null>(null);

  const selectedPackage = packages.find((p) => p.id === selectedPackageId);
  const totalEstimated = selectedPackage?.price_idr || 0;

  const goNext = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!selectedPackageId) {
        setErrorMsg('Silakan pilih paket internet terlebih dahulu.');
        return;
      }
      if (address.trim().length < 8) {
        setErrorMsg('Mohon masukkan alamat lengkap pemasangan (minimal 8 karakter).');
        return;
      }
    }
    if (step === 2) {
      if (fullName.trim().length < 3) {
        setErrorMsg('Nama lengkap sesuai KTP wajib diisi (minimal 3 karakter).');
        return;
      }
      if (!/^(\+?62|0)8[1-9][0-9]{7,11}$/.test(phone.replace(/\s|-/g, ''))) {
        setErrorMsg('Masukkan nomor HP / WhatsApp Indonesia yang valid (contoh: 08179088885).');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg('Format alamat email tidak valid.');
        return;
      }
      if (nik.trim() && !/^[0-9]{16}$/.test(nik.trim())) {
        setErrorMsg('NIK KTP harus terdiri dari 16 digit angka.');
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 4));
  };

  const handleSubmitOrder = async () => {
    if (!agreedTerms) {
      setErrorMsg('Mohon centang persetujuan Syarat & Ketentuan terlebih dahulu.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/server/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          website: honeypot,
          lead_type: 'subscription',
          segment,
          selected_package_id: selectedPackageId,
          addon_ids: selectedAddons,
          full_name: fullName,
          nik,
          phone_whatsapp: phone,
          email,
          installation_address: address,
          building_or_unit: buildingUnit,
          latitude: -6.2248,
          longitude: 106.8492,
          coverage_status: 'covered',
          preferred_install_date: installDate,
          preferred_install_slot: installSlot,
          ktp_file_name: ktpFileName || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || 'Gagal mengirim pendaftaran.');
      } else {
        setConfirmedLead(json.lead as SubscriptionLead);
        trackEvent('submit_subscription_lead', {
          lead_id: json.lead.lead_id,
          package_id: selectedPackageId,
          segment,
          total_idr: totalEstimated,
        });
        setStep(4);
      }
    } catch {
      setErrorMsg('Terjadi kendala jaringan. Silakan coba kembali.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* 4-Step Progress Stepper */}
      <div className="rounded-2xl bg-white p-4 sm:p-5 border border-slate-200 shadow-xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STEPS.map((item) => {
            const active = step === item.num;
            const done = step > item.num;
            return (
              <div
                key={item.num}
                className={`flex items-center gap-3 rounded-xl p-2.5 transition-colors ${
                  active
                    ? 'bg-orange-50 border border-[#FF5500]/40'
                    : done
                    ? 'bg-emerald-50/70 border border-emerald-200'
                    : 'bg-slate-50 border border-slate-100'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                    active
                      ? 'bg-[#FF5500] text-white'
                      : done
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {done ? '✓' : item.num}
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Langkah {item.num}
                  </div>
                  <div className="text-xs font-extrabold text-slate-900">{item.title}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Wizard Card */}
        <div className="lg:col-span-8 rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-xs">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#1A1D20]">
                  Langkah 1 — Verifikasi Lokasi &amp; Pilihan Paket
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Konfirmasi alamat pemasangan dan pilih paket resmi OxygenWiFi.id (Perumahan Stream
                  75–400 Mbps atau Apartemen / Close Area Sistem Prabayar).
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSegmentSwitch('rumah')}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-extrabold ${
                    segment === 'rumah'
                      ? 'border-[#FF5500] bg-orange-50 text-[#FF5500]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <Home className="h-4.5 w-4.5" /> Perumahan (Stream)
                </button>
                <button
                  type="button"
                  onClick={() => handleSegmentSwitch('apartemen')}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-extrabold ${
                    segment === 'apartemen'
                      ? 'border-[#FF5500] bg-orange-50 text-[#FF5500]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <Building2 className="h-4.5 w-4.5" /> Apartemen / Close Area
                </button>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  Alamat Lengkap Pemasangan *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Contoh: Jl. Tebet Barat Dalam No. 18, Jakarta Selatan / Cervino Village"
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        openTawkChat(
                          'berlangganan_step1',
                          'click_cek_area',
                          { segment },
                          selectedPackage?.name
                        )
                      }
                      className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C23B00] px-3.5 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors shadow-xs"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Live Chat
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Halo Yovi Oxygen, saya ingin cek area & daftar paket ${
                          selectedPackage?.name ||
                          (segment === 'apartemen' ? 'Apartemen / Close Area' : 'Perumahan Stream')
                        } di alamat: ${address.trim() || '(akan diinformasikan)'}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('click_whatsapp', {
                          source: 'berlangganan_step1_ctwa',
                          channel: 'ctwa',
                          segment,
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#12783C] px-3.5 py-3 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors shadow-xs"
                    >
                      <WhatsAppLogo framed className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Ingin konfirmasi cepat? Chat langsung ke WhatsApp resmi Yovi Oxygen (0817 9088 885).
                </p>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                  Nomor Rumah / Blok / Tower &amp; Unit (Opsional)
                </label>
                <input
                  type="text"
                  value={buildingUnit}
                  onChange={(e) => setBuildingUnit(e.target.value)}
                  placeholder="Contoh: Blok C No. 12 atau Tower A Lt. 10 Unit 08"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2.5">
                  Pilih Paket Utama ({segment === 'apartemen' ? 'Apartemen / Close Area' : 'Perumahan Stream'}) *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
                  {filteredMainPackages.map((pkg) => {
                    const selected = pkg.id === selectedPackageId;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`text-left rounded-2xl border-2 p-4 transition-all ${
                          selected
                            ? 'border-[#FF5500] bg-orange-50/70 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-[#FF5500]">
                            {pkg.speed_mbps > 0 ? `Up to ${pkg.speed_mbps} Mbps` : pkg.category}
                          </span>
                          {pkg.badge && (
                            <span className="rounded bg-[#FF5500] px-2 py-0.5 text-[10px] font-bold text-white">
                              {pkg.badge}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 text-sm font-extrabold text-slate-900">{pkg.name}</div>
                        <div className="mt-1.5 text-base font-extrabold text-slate-900">
                          {formatIdr(pkg.price_idr)}
                          <span className="text-xs font-medium text-slate-500">
                            {formatBillingCycle(pkg.billing_cycle)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-[#1A1D20]">
                  Langkah 2 — Data Identitas Pelanggan
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Data pribadi Anda dilindungi dengan enkripsi sesuai Undang-Undang Perlindungan
                  Data Pribadi (UU PDP).
                </p>
              </div>

              {/* Anti-bot honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nama Lengkap sesuai KTP *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    NIK KTP (16 Digit — Opsional pada Tahap Awal)
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    value={nik}
                    onChange={(e) => setNik(e.target.value.replace(/\D/g, ''))}
                    placeholder="3174xxxxxxxxxxxx"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nomor HP Aktif (Terhubung WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0817xxxxxxxx"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Alamat Email Aktif *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Unggah Foto KTP (Opsional — Mempercepat Verifikasi)
                </label>
                <label className="flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 cursor-pointer hover:border-[#FF5500] hover:bg-orange-50/40 transition-colors">
                  <Upload className="h-5 w-5 text-[#FF5500]" />
                  <span className="text-xs font-bold text-slate-700">
                    {ktpFileName
                      ? `File terpilih: ${ktpFileName}`
                      : 'Klik untuk memilih foto KTP (JPG / PNG / PDF, maks. 5MB)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => setKtpFileName(e.target.files?.[0]?.name || '')}
                  />
                </label>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-[#1A1D20]">
                  Langkah 3 — Jadwal Instalasi &amp; Syarat Ketentuan
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Pilih preferensi waktu kunjungan teknisi bersertifikat OxygenWiFi.id ke lokasi Anda.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Preferensi Tanggal Instalasi *
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      value={installDate}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setInstallDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Sesi Kunjungan Teknisi *
                  </label>
                  <select
                    value={installSlot}
                    onChange={(e) => setInstallSlot(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  >
                    <option value="Pagi (09:00 – 12:00 WIB)">Pagi (09:00 – 12:00 WIB)</option>
                    <option value="Siang (13:00 – 16:00 WIB)">Siang (13:00 – 16:00 WIB)</option>
                    <option value="Sore (16:00 – 18:00 WIB)">Sore (16:00 – 18:00 WIB)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2 font-extrabold text-slate-900">
                  <ShieldCheck className="h-4.5 w-4.5 text-[#FF5500]" />
                  Alur Registrasi &amp; Jaminan Pengembalian Dana 100%
                </div>
                <p>
                  • Alur Registrasi Resmi: Registrasi → ID Pelanggan Diterbitkan → Pembayaran Resmi
                  → Pemasangan &amp; Aktivasi.
                </p>
                <p>
                  • Koneksi internet 100% Fiber Optic Unlimited Tanpa FUP, Tanpa Ribet dengan
                  kecepatan up to sesuai paket terpilih.
                </p>
                <p>
                  • <strong>Jaminan Pengembalian Dana 100%:</strong> Jika pemasangan tidak dapat
                  dilakukan, dana akan dikembalikan 100% tanpa potongan, maksimal 14 hari kerja.
                </p>
                <p>
                  • Pengelolaan data identitas mematuhi standar keamanan dan Undang-Undang
                  Perlindungan Data Pribadi (UU PDP).
                </p>
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 cursor-pointer hover:bg-orange-50/40">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-1 h-4.5 w-4.5 accent-[#FF5500]"
                />
                <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Saya menyatakan data yang dimasukkan benar dan menyetujui{' '}
                  <Link
                    href="/syarat-ketentuan"
                    target="_blank"
                    className="font-extrabold text-[#FF5500] underline"
                  >
                    Syarat &amp; Ketentuan Layanan OxygenWiFi.id
                  </Link>
                  .
                </span>
              </label>
            </div>
          )}

          {/* STEP 4 — CONFIRMATION */}
          {step === 4 && confirmedLead && (
            <div className="text-center py-4 space-y-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 uppercase">
                  Pendaftaran Berhasil Diterima
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-[#1A1D20]">
                  Terima Kasih, {confirmedLead.full_name}!
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Data pendaftaran Anda telah diteruskan ke sistem CRM &amp; Telesales OxygenWiFi.id.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 text-white p-6 max-w-md mx-auto">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Nomor Registrasi / ID Prospek
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[#FF6B24]">
                  {confirmedLead.lead_id}
                </p>
                <div className="mt-4 pt-4 border-t border-white/10 text-left text-xs space-y-1.5 text-slate-300">
                  <div>
                    <strong className="text-white">Paket:</strong>{' '}
                    {confirmedLead.selected_package_name}
                  </div>
                  <div>
                    <strong className="text-white">Alamat:</strong>{' '}
                    {confirmedLead.installation_address}
                  </div>
                  <div>
                    <strong className="text-white">Preferensi Instalasi:</strong>{' '}
                    {confirmedLead.preferred_install_date} ({confirmedLead.preferred_install_slot})
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openTawkChat(
                      'subscription_confirmation',
                      'open_chat_widget',
                      { lead_id: confirmedLead.lead_id },
                      confirmedLead.selected_package_name
                    )
                  }
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#A63200] transition-colors"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Konfirmasi via Live Chat</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Halo Yovi Oxygen, saya baru mendaftar dengan Nomor Registrasi ${confirmedLead.lead_id} (${confirmedLead.selected_package_name}). Mohon dibantu verifikasi & jadwal instalasi.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      source: 'subscription_confirmation_ctwa',
                      channel: 'ctwa',
                      lead_id: confirmedLead.lead_id,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#0E6030] transition-colors"
                >
                  <WhatsAppLogo framed className="h-4.5 w-4.5" />
                  <span>Konfirmasi via WhatsApp</span>
                </a>
                <Link
                  href="/"
                  className="rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </div>
          )}

          {/* Error Notice & Navigation Buttons */}
          {step < 4 && (
            <div className="mt-8 pt-6 border-t border-slate-100">
              {errorMsg && (
                <p className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-bold text-red-700">
                  {errorMsg}
                </p>
              )}
              <div className="flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <ChevronLeft className="h-4 w-4" /> Sebelumnya
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#E04800]"
                  >
                    Lanjutkan <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmitOrder}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF5500] px-7 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 hover:bg-[#E04800] disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Kirim Pendaftaran Sekarang
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Order Summary Sidebar */}
        <aside className="lg:col-span-4 rounded-3xl bg-white p-6 border border-slate-200 shadow-xs sticky top-28">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
            Ringkasan Pesanan
          </h3>

          {selectedPackage ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-slate-900 p-4 text-white">
                <span className="text-[11px] font-bold uppercase text-orange-300">
                  {segment === 'apartemen'
                    ? 'Apartemen / Close Area (Prabayar)'
                    : 'Internet Perumahan (Stream)'}
                </span>
                <div className="mt-1 text-lg font-extrabold">{selectedPackage.name}</div>
                {selectedPackage.speed_mbps > 0 && (
                  <div className="text-xs text-slate-300">
                    Kecepatan Up to {selectedPackage.speed_mbps} Mbps • Unlimited
                  </div>
                )}
                <div className="mt-3 text-xl font-extrabold text-[#FF6B24]">
                  {formatIdr(selectedPackage.price_idr)}
                  <span className="text-xs font-normal text-slate-300">
                    {formatBillingCycle(selectedPackage.billing_cycle)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-bold text-slate-600">Estimasi Total</span>
                <span className="text-xl font-extrabold text-[#1A1D20]">
                  {formatIdr(totalEstimated)}
                </span>
              </div>

              <ul className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  100% Fiber Optic Tanpa Kuota
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Bebas biaya tersembunyi &amp; dukungan 24/7
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Konfirmasi instalasi via WhatsApp resmi
                </li>
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
