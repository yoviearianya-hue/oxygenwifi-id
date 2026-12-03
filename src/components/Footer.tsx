'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { MoraRepublicLogo, OxygenLogo, WhatsAppLogo } from './BrandLogos';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Halo Yovi Oxygen, saya ingin daftar / tanya paket WiFi OxygenWiFi.id.'
  );

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
      <div className="oxy-container py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Kolom 1 — Kontak Person Langsung WhatsApp & Identitas Perusahaan */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                WhatsApp Langsung • {SITE_CONFIG.contactPersonName}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'footer' })}
                className="mt-2.5 inline-flex items-center gap-3.5 text-2xl sm:text-3xl font-extrabold text-white hover:text-[#25D366] transition-colors"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1.5 shadow-lg shadow-emerald-500/20">
                  <WhatsAppLogo className="h-9 w-9" />
                </span>
                <span>{SITE_CONFIG.contactPhoneDisplay}</span>
              </a>
              <p className="mt-2 text-xs text-slate-400">
                Klik nomor di atas untuk langsung terhubung ke WhatsApp{' '}
                <strong className="text-white">{SITE_CONFIG.contactPersonName}</strong> (Pasang
                Baru, Promo Oxygen Circle MGM &amp; Bantuan).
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
                <Link href="/berlangganan" className="hover:text-[#FF6B24] transition-colors">
                  Pasang Sekarang
                </Link>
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
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  <WhatsAppLogo className="h-4 w-4" />
                  <span>WhatsApp Yovi Oxygen</span>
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
            <Link href="/bantuan/hubungi-kami" className="hover:text-white transition-colors">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
