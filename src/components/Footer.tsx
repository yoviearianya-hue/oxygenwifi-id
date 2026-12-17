'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, MessageCircle } from 'lucide-react';
import { MoraRepublicLogo, OxygenLogo, WhatsAppLogo } from './BrandLogos';
import { SITE_CONFIG } from '@/lib/site-config';
import { openTawkChat } from '@/lib/tawk';
import { trackEvent } from '@/lib/analytics';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
      <div className="oxy-container py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Kolom 1 — Live Chat Sales & Identitas Perusahaan */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                Live Chat Sales &amp; Cek Area • {SITE_CONFIG.contactPersonName}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openTawkChat('footer_primary_chat')}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-orange-700/30 hover:bg-[#A63200] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat / Cek Area</span>
                </button>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      source: 'footer_primary_whatsapp',
                      channel: 'whatsapp',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-emerald-900/30 hover:bg-[#0E6030] transition-colors"
                >
                  <WhatsAppLogo framed className="h-4 w-4" />
                  <span>{SITE_CONFIG.contactPhoneDisplay}</span>
                </a>
              </div>
              <p className="mt-2.5 text-xs text-slate-300">
                Konsultasi paket, cek titik ODP di alamat Anda, dan daftar pasang baru via{' '}
                <strong className="text-white">Live Chat</strong> atau kontak resmi WhatsApp{' '}
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      source: 'footer_text_backlink',
                      channel: 'whatsapp',
                    })
                  }
                  className="font-bold text-emerald-300 hover:underline"
                >
                  {SITE_CONFIG.contactPhoneDisplay}
                </a>{' '}
                ({SITE_CONFIG.contactPersonName}).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <OxygenLogo surface="dark" size="sm" />
              <MoraRepublicLogo surface="dark" />
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed max-w-md">
              <MapPin className="h-4 w-4 text-[#FF6B24] shrink-0 mt-1" />
              <p>
                <strong className="text-slate-200">{SITE_CONFIG.legalCorporateName}</strong> —{' '}
                {SITE_CONFIG.address}
              </p>
            </div>
          </div>

          {/* Kolom 2 — Paket & Harga */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Paket &amp; Harga
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/promo-nataru-2026"
                  className="text-amber-300 font-semibold hover:text-[#FF6B24] transition-colors"
                >
                  Promo Nataru Oxylite (Rp 116rb)
                </Link>
              </li>
              <li>
                <Link
                  href="/promo-1212"
                  className="text-orange-300 font-semibold hover:text-[#FF6B24] transition-colors"
                >
                  Promo 12.12 (300 Mbps Rp 137rb)
                </Link>
              </li>
              <li>
                <Link
                  href="/promo-wifi-oxygen-185-ribu"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Promo Stream 75 (Rp 185rb)
                </Link>
              </li>
              <li>
                <Link
                  href="/apartemen-prabayar"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Apartemen Prabayar (Rp 297rb)
                </Link>
              </li>
              <li>
                <Link href="/paket/stream" className="hover:text-[#FF6B24] transition-colors">
                  Perumahan (Stream 75–400)
                </Link>
              </li>
              <li>
                <Link
                  href="/paket/apartment-mall"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Apartemen &amp; Close Area (Bulanan)
                </Link>
              </li>
              <li>
                <Link
                  href="/paket/apartment-mall#yearly"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Apartemen &amp; Close Area (Yearly)
                </Link>
              </li>
              <li>
                <Link href="/paket" className="hover:text-[#FF6B24] transition-colors">
                  Semua Paket &amp; Harga
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3 — Pelanggan */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Pelanggan
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => openTawkChat('footer_pasang_sekarang')}
                  className="cursor-pointer hover:text-[#FF6B24] transition-colors text-left"
                >
                  Pasang Sekarang
                </button>
              </li>
              <li>
                <Link
                  href="/promo/oxygen-circle-mgm"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Promo Oxygen Circle
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator-wifi"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Kalkulator WiFi
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openTawkChat('footer_chat_link')}
                  className="cursor-pointer inline-flex items-center gap-1.5 text-orange-300 hover:text-orange-200 font-semibold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat Sales</span>
                </button>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      source: 'footer_column_whatsapp',
                      channel: 'whatsapp',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  <WhatsAppLogo className="h-4 w-4" />
                  <span>HP/WA: {SITE_CONFIG.contactPhoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4 — Information */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/tentang-kami" className="hover:text-[#FF6B24] transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/promo" className="hover:text-[#FF6B24] transition-colors">
                  Promo &amp; Program MGM
                </Link>
              </li>
              <li>
                <Link
                  href="/hot-news"
                  className="text-orange-300 hover:text-[#FF6B24] font-semibold transition-colors"
                >
                  Hot News &amp; Panduan WiFi
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#FF6B24] transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link
                  href="/bantuan/cara-bayar"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Info Cara Bayar
                </Link>
              </li>
              <li>
                <Link
                  href="/bantuan/tips-tutorial"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Tips &amp; Tutorial
                </Link>
              </li>
              <li>
                <Link
                  href="/faq-pemasangan"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  FAQ Pemasangan &amp; ONT
                </Link>
              </li>
              <li>
                <Link href="/berlangganan" className="hover:text-[#FF6B24] transition-colors">
                  Formulir Daftar Online
                </Link>
              </li>
              <li>
                <Link
                  href="/syarat-ketentuan"
                  className="hover:text-[#FF6B24] transition-colors"
                >
                  Syarat Ketentuan
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0A101E]">
        <div className="oxy-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/tentang-kami" className="hover:text-white transition-colors">
              Tentang Kami
            </Link>
            <Link href="/business" className="hover:text-white transition-colors">
              Bisnis &amp; Enterprise
            </Link>
            <Link href="/bantuan/hubungi-kami" className="hover:text-white transition-colors">
              Kontak Resmi
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/syarat-ketentuan" className="hover:text-white transition-colors">
              Syarat &amp; Ketentuan
            </Link>
            <button
              type="button"
              onClick={() => openTawkChat('footer_hubungi_kami')}
              className="cursor-pointer hover:text-white transition-colors"
            >
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
