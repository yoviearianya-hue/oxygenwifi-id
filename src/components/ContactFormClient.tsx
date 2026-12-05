'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { openTawkChat } from '@/lib/tawk';
import { WhatsAppLogo } from './BrandLogos';

export function ContactFormClient() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [topic, setTopic] = useState('Informasi Paket & Berlangganan');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/server/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel: 'hubungi_kami',
          full_name: fullName,
          phone_whatsapp: phone,
          email,
          customer_id: customerId,
          topic,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || 'Gagal mengirim pesan.');
      } else {
        setTicketId(json.ticket.ticket_id);
        setFullName('');
        setPhone('');
        setEmail('');
        setCustomerId('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Koneksi bermasalah. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketId) {
    return (
      <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
        <h3 className="mt-3 text-xl font-extrabold text-emerald-950">
          Pesan Anda Berhasil Terkirim!
        </h3>
        <p className="mt-1 text-sm text-emerald-800">
          Nomor Referensi Tiket: <strong className="font-mono">{ticketId}</strong>
        </p>
        <p className="mt-2 text-xs text-emerald-700">
          Tim Customer Care OxygenWiFi.id akan menghubungi Anda. Anda juga dapat langsung chat via
          WhatsApp Yovi Oxygen (0817 9088 885).
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              openTawkChat('contact_form_ticket', 'open_chat_widget', {
                ticket_id: ticketId,
              })
            }
            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Lanjut via Live Chat</span>
          </button>
          <a
            href={buildWhatsAppUrl(
              `Halo Yovi Oxygen, saya sudah mengirim pesan dengan Nomor Tiket ${ticketId}. Mohon dibantu prosesnya.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('click_whatsapp', {
                source: 'contact_form_ticket_ctwa',
                channel: 'ctwa',
                ticket_id: ticketId,
              })
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
          >
            <WhatsAppLogo framed className="h-4 w-4" />
            <span>Lanjut via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setTicketId(null)}
            className="rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-extrabold text-white"
          >
            Kirim Pesan Lainnya
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4"
    >
      <h2 className="text-xl font-extrabold text-[#1A1D20]">Kirim Pesan atau Pertanyaan</h2>
      <p className="text-xs sm:text-sm text-slate-500">
        Lengkapi formulir di bawah ini untuk terhubung langsung dengan tim layanan pelanggan
        OxygenWiFi.id.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap *</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nama lengkap Anda"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Nomor WhatsApp / HP *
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
          <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            ID Pelanggan (jika sudah berlangganan)
          </label>
          <input
            type="text"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            placeholder="Contoh: OXY-2026001"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1.5">Topik Layanan *</label>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
        >
          <option>Informasi Paket &amp; Berlangganan</option>
          <option>Apartemen &amp; Close Area (Prabayar)</option>
          <option>Promo Oxygen Circle (MGM)</option>
          <option>Layanan Pengaduan &amp; Gangguan Teknis</option>
          <option>Tagihan &amp; Pembayaran</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1.5">Pesan Anda *</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tuliskan pertanyaan, lokasi pemasangan, atau detail kendala Anda..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
        />
      </div>

      {errorMsg && <p className="text-xs font-bold text-red-600">{errorMsg}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#E04800] disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Kirim Pesan Sekarang
      </button>
    </form>
  );
}
