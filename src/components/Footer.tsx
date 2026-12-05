'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, MessageCircle } from 'lucide-react';
import { MoraRepublicLogo, OxygenLogo } from './BrandLogos';
import { SITE_CONFIG } from '@/lib/site-config';
import { openTawkChat } from '@/lib/tawk';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
      <div className="oxy-container py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Kolom 1 — Live Chat, Info WhatsApp (Teks) & Identitas Perusahaan */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-300">
                Layanan Pelanggan &amp; Sales • {SITE_CONFIG.contactPersonName}
              </p>
              <button
                type="button"
                onClick={() => openTawkChat('footer_primary_chat')}
                className="cursor-pointer mt-3 inline-flex items-center gap-2.5 rounded-full bg-[#C23B00] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-700/30 hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Chat Sales / Cek Area (Live Chat)</span>
              </button>
              <p className="mt-3 text-xs text-slate-300">
                WhatsApp resmi:{' '}
                <span className="font-bold text-white select-all">
                  {SITE_CONFIG.contactPhoneDisplay}
                </span>{' '}
                ({SITE_CONFIG.contactPersonName} — info pasang baru, Promo Oxygen Circle MGM &amp;
                bantuan).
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
                <button
                  type="button"
                  onClick={() => openTawkChat('footer_chat_link')}
                  className="cursor-pointer inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat Sales</span>
                </button>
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
                <Link href="/bantuan/faq" className="hover:text-[#FF6B24] transition-colors">
                  FAQ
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
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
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
              Hubungi Kami
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
