'use client';

import React, { useState } from 'react';
import { Building, CreditCard, MessageCircle, Smartphone, Store } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { WhatsAppLogo } from './BrandLogos';
import { openTawkChat } from '@/lib/tawk';

const PAYMENT_CHANNELS = [
  {
    id: 'va',
    label: 'Virtual Account Bank',
    icon: Building,
    partners: ['BCA Virtual Account', 'Mandiri Virtual Account', 'BNI VA', 'BRI BRIVA', 'Permata VA'],
    steps: [
      'Buka aplikasi Mobile Banking / Internet Banking / ATM bank pilihan Anda.',
      'Pilih menu Transfer > Virtual Account Billing.',
      'Masukkan kode perusahaan OxygenWiFi.id diikuti Nomor ID Pelanggan resmi yang Anda terima saat registrasi.',
      'Lakukan pembayaran tagihan menggunakan Virtual Account bank pilihan Anda.',
      'Jika butuh bantuan atau konfirmasi cepat, kirim bukti transfer langsung ke WhatsApp Yovi Oxygen (0817 9088 885).',
    ],
  },
  {
    id: 'ewallet',
    label: 'E-Wallet & QRIS',
    icon: Smartphone,
    partners: ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'QRIS Semua Bank'],
    steps: [
      'Gunakan detail tagihan atau kode QRIS resmi yang dikirimkan bersama Nomor ID Pelanggan Anda.',
      'Pindai kode QRIS menggunakan aplikasi dompet digital atau Mobile Banking favorit Anda.',
      'Konfirmasi nominal tagihan OxygenWiFi.id lalu masukkan PIN dompet digital.',
      'Simpan bukti transaksi dan hubungi WhatsApp Yovi Oxygen (0817 9088 885) jika perlu konfirmasi instan.',
    ],
  },
  {
    id: 'ritel',
    label: 'Gerai Ritel Modern',
    icon: Store,
    partners: ['Alfamart', 'Alfamidi', 'Indomaret'],
    steps: [
      'Datangi kasir gerai Alfamart / Alfamidi / Indomaret terdekat.',
      'Informasikan ingin melakukan pembayaran tagihan internet "OxygenWiFi.id".',
      'Sebutkan Nomor ID Pelanggan Anda kepada kasir.',
      'Lakukan pembayaran tunai/non-tunai sesuai nominal yang tertera dan simpan struk pembayaran.',
    ],
  },
  {
    id: 'transfer',
    label: 'Transfer & Auto-Debit Kartu',
    icon: CreditCard,
    partners: ['Visa', 'Mastercard', 'JCB', 'Auto-Debit Bulanan'],
    steps: [
      'Hubungi WhatsApp resmi Yovi Oxygen (0817 9088 885) untuk panduan pendaftaran auto-debit kartu.',
      'Daftarkan Kartu Kredit / Debit berlogo Visa atau Mastercard untuk pembayaran otomatis tiap bulan.',
      'Tagihan akan terbayar tepat waktu sebelum jatuh tempo tanpa risiko isolir layanan.',
    ],
  },
];

export function CaraBayarClient() {
  const [activeId, setActiveId] = useState('va');
  const active =
    PAYMENT_CHANNELS.find((c) => c.id === activeId) || PAYMENT_CHANNELS[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {PAYMENT_CHANNELS.map((ch) => {
          const Icon = ch.icon;
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveId(ch.id)}
              className={`rounded-2xl border-2 p-4 text-left transition-all ${
                isActive
                  ? 'border-[#FF5500] bg-orange-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <Icon
                className={`h-6 w-6 ${
                  isActive ? 'text-[#FF5500]' : 'text-slate-500'
                }`}
              />
              <div className="mt-2.5 text-xs sm:text-sm font-extrabold text-[#1A1D20]">
                {ch.label}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1A1D20]">{active.label}</h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {active.partners.map((p) => (
                <span
                  key={p}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                openTawkChat('cara_bayar', 'open_chat_widget', { channel: active.id })
              }
              className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] text-center shadow-sm transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Live Chat Pembayaran</span>
            </button>
            <a
              href={buildWhatsAppUrl(
                `Halo ${SITE_CONFIG.contactPersonName}, saya butuh panduan atau konfirmasi pembayaran tagihan OxygenWiFi.id via ${active.label}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  source: 'cara_bayar_ctwa',
                  channel: 'ctwa',
                  payment_channel: active.id,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12783C] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] text-center shadow-sm transition-colors"
            >
              <WhatsAppLogo framed className="h-4 w-4" />
              <span>WhatsApp {SITE_CONFIG.contactPersonName}</span>
            </a>
          </div>
        </div>

        <ol className="space-y-4">
          {active.steps.map((st, idx) => (
            <li key={st} className="flex items-start gap-3.5 text-sm text-slate-700">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF5500] text-xs font-extrabold text-white">
                {idx + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{st}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
