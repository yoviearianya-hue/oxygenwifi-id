'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  ChevronDown,
  Flame,
  HelpCircle,
  Home,
  Menu,
  MessageCircle,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react';
import { OxygenLogo, OxygenPoweredLogo, WhatsAppLogo } from './BrandLogos';
import { SITE_CONFIG } from '@/lib/site-config';
import { openTawkChat } from '@/lib/tawk';
import { trackEvent } from '@/lib/analytics';

interface PaketNavItem {
  href: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  openChat?: boolean;
}

const PAKET_ITEMS: PaketNavItem[] = [
  {
    href: '/promo-nataru-2026',
    title: 'Promo Nataru 2026 Oxylite (Mulai Rp 116rb)',
    subtitle: '10–75 Mbps all-in PPN, harga flat, gratis pasang & ONT (Pulau Jawa)',
    icon: Flame,
    accent: 'text-[#C23B00] bg-amber-50',
  },
  {
    href: '/promo-1212',
    title: 'Promo 12.12 — 300 Mbps Rp 137rb/bln',
    subtitle: 'Skema 3 Get 1 & 12 Get 12 + Add-On Vidio Platinum',
    icon: Sparkles,
    accent: 'text-[#C23B00] bg-orange-50',
  },
  {
    href: '/promo-wifi-oxygen-185-ribu',
    title: 'Promo Stream 75 Mbps (Rp 185rb/bln)',
    subtitle: 'WiFi rumah tanpa FUP, gratis instalasi* & perbandingan paket',
    icon: Sparkles,
    accent: 'text-[#C23B00] bg-orange-50',
  },
  {
    href: '/apartemen-prabayar',
    title: 'WiFi Apartemen Prabayar (Rp 297rb/bln)',
    subtitle: 'Tanpa kontrak 1 tahun • Gratis instalasi, ONT & PPN 11%',
    icon: Building2,
    accent: 'text-sky-600 bg-sky-50',
  },
  {
    href: '/paket/stream',
    title: 'Paket Perumahan (Stream 75–400 Mbps)',
    subtitle: 'Katalog lengkap WiFi rumah fiber optik simetris',
    icon: Home,
    accent: 'text-[#FF5500] bg-orange-50',
  },
  {
    href: '/paket',
    title: 'Semua Paket & Perbandingan Harga',
    subtitle: 'Lihat lengkap daftar harga Perumahan & Apartemen',
    icon: Wifi,
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    href: '#live-chat',
    title: 'Tanya Area & Daftar (Live Chat)',
    subtitle: 'Chat langsung dengan tim sales — Online',
    icon: MessageCircle,
    accent: 'text-[#C23B00] bg-orange-50',
    openChat: true,
  },
];

interface BantuanNavItem {
  href: string;
  title: string;
  subtitle: string;
  openChat?: boolean;
}

const BANTUAN_ITEMS: BantuanNavItem[] = [
  {
    href: '/faq-pemasangan',
    title: 'FAQ Pemasangan & ONT',
    subtitle: 'Syarat pasang, biaya instalasi & ketentuan perangkat ONT',
  },
  {
    href: '/tentang-kami',
    title: 'Tentang Kami',
    subtitle: 'Profil OxygenWiFi.id & MoraRepublic (PT Ekamas Mora Republik Tbk)',
  },
  {
    href: '/bantuan/cara-bayar',
    title: 'Info Cara Bayar',
    subtitle: 'VA Bank, QRIS, E-Wallet & Gerai Ritel',
  },
  {
    href: '/bantuan/tips-tutorial',
    title: 'Tips & Tutorial',
    subtitle: 'Pengaturan ONT WiFi, Dual Band & Promo MGM',
  },
  {
    href: '/faq-pemasangan',
    title: 'FAQ Lengkap Layanan',
    subtitle: 'Jawaban cepat seputar paket, registrasi & garansi',
  },
  {
    href: '#live-chat',
    title: 'Hubungi Kami (Live Chat)',
    subtitle: `Chat langsung sales ${SITE_CONFIG.contactPersonName} — Online`,
    openChat: true,
  },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'paket' | 'bantuan' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'paket' | 'bantuan' | null>('paket');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#0F172A] text-slate-200 text-xs border-b border-white/10">
        <div className="oxy-container h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/business"
              className="hover:text-[#FF6B24] transition-colors font-medium"
            >
              Oxygen.id Business
            </Link>
            <span className="hidden sm:inline text-slate-600 select-none">|</span>
            <Link
              href="/apartemen-prabayar"
              className="hidden sm:inline hover:text-[#FF6B24] transition-colors font-medium"
            >
              Apartemen Prabayar
            </Link>
            <span className="hidden md:inline text-slate-600 select-none">|</span>
            <Link
              href="/faq-pemasangan"
              className="hidden md:inline hover:text-[#FF6B24] transition-colors font-medium"
            >
              FAQ Pemasangan
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openTawkChat('header_top_utility_bar')}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#FF5500]/20 border border-[#FF6B24]/45 px-2.5 py-0.5 text-orange-200 hover:bg-[#C23B00] hover:text-white transition-colors font-semibold"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Chat • Online</span>
            </button>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  source: 'header_top_utility_bar',
                  channel: 'whatsapp',
                })
              }
              aria-label={`Hubungi WhatsApp ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 px-2.5 py-0.5 text-emerald-300 hover:bg-[#12783C] hover:text-white transition-colors font-semibold"
            >
              <WhatsAppLogo className="h-3.5 w-3.5" />
              <span>{SITE_CONFIG.contactPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow duration-200 ${
          scrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        <div className="oxy-container h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" aria-label="Beranda OxygenWiFi.id" className="shrink-0">
            <OxygenLogo priority />
          </Link>

          {/* Desktop Center Menu */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi Utama">
            {/* Mega-Dropdown: Paket & Harga */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('paket')}
              onMouseLeave={() => setOpenDropdown(null)}
              onFocus={() => setOpenDropdown('paket')}
            >
              <Link
                href="/paket"
                onClick={() => setOpenDropdown(null)}
                aria-expanded={openDropdown === 'paket'}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith('/paket') ||
                  pathname.startsWith('/apartemen-prabayar') ||
                  openDropdown === 'paket'
                    ? 'text-[#C23B00] bg-orange-50/70'
                    : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
                }`}
              >
                <span>Paket &amp; Harga</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === 'paket' ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <div
                className={`absolute left-0 top-full pt-2 w-[620px] z-50 transition-all duration-150 ${
                  openDropdown === 'paket'
                    ? 'opacity-100 visible pointer-events-auto translate-y-0'
                    : 'opacity-0 invisible pointer-events-none -translate-y-1'
                }`}
              >
                <div className="rounded-2xl bg-white shadow-2xl border border-slate-200/90 p-5 grid grid-cols-12 gap-4">
                  <div className="col-span-7 flex flex-col gap-1.5">
                    <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Pilihan Layanan OxygenWiFi.id
                    </p>
                    {PAKET_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const inner = (
                        <>
                          <div
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.accent}`}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900 group-hover:text-[#FF5500] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-500">{item.subtitle}</div>
                          </div>
                        </>
                      );
                      return item.openChat ? (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            openTawkChat('header_dropdown', 'click_cek_area');
                          }}
                          className="cursor-pointer group flex items-start gap-3 rounded-xl p-2.5 text-left hover:bg-orange-50/70 transition-colors"
                        >
                          {inner}
                        </button>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 hover:bg-orange-50/70 transition-colors"
                        >
                          {inner}
                        </Link>
                      );
                    })}
                  </div>
                  <div className="col-span-5 rounded-xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#FF5500]/90 p-4 text-white flex flex-col justify-between">
                    <div>
                      <div className="mb-3">
                        <OxygenPoweredLogo surface="dark" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase">
                        <Sparkles className="h-3 w-3 text-amber-300" />
                        Promo Oxygen Circle
                      </span>
                      <h4 className="mt-3 text-base font-extrabold leading-snug">
                        Stream 75–400 Mbps Mulai Rp 185rb/bln
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-200 leading-relaxed">
                        Plus potongan tagihan Rp 100.000 ajak tetangga lewat Oxygen Circle &amp;
                        Jaminan Pengembalian Dana 100%!
                      </p>
                    </div>
                    <div className="mt-4 flex flex-col gap-2">
                      <Link
                        href="/promo/oxygen-circle-mgm"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center justify-center rounded-lg bg-[#FF5500] px-3 py-2 text-xs font-bold text-white hover:bg-[#E04800] transition-colors"
                      >
                        Lihat Promo Oxygen Circle
                      </Link>
                      <Link
                        href="/paket"
                        onClick={() => setOpenDropdown(null)}
                        className="inline-flex items-center justify-center rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                      >
                        Bandingkan Semua Paket
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/promo"
              className={`px-3 xl:px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                pathname.startsWith('/promo')
                  ? 'text-[#C23B00] bg-orange-50/70'
                  : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
              }`}
            >
              Promo &amp; MGM
            </Link>

            <Link
              href="/kalkulator-wifi"
              className={`px-3 xl:px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                pathname.startsWith('/kalkulator-wifi')
                  ? 'text-[#C23B00] bg-orange-50/70'
                  : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
              }`}
            >
              Kalkulator WiFi
            </Link>

            <Link
              href="/hot-news"
              className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                pathname.startsWith('/hot-news')
                  ? 'text-[#C23B00] bg-orange-50/70'
                  : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
              <span>Hot News</span>
            </Link>

            <Link
              href="/news"
              className={`px-2.5 xl:px-3.5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                pathname.startsWith('/news')
                  ? 'text-[#C23B00] bg-orange-50/70'
                  : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
              }`}
            >
              News
            </Link>

            <Link
              href="/bantuan/cara-bayar"
              className={`px-3 xl:px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                pathname.startsWith('/bantuan/cara-bayar')
                  ? 'text-[#C23B00] bg-orange-50/70'
                  : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
              }`}
            >
              Cara Bayar
            </Link>

            {/* Dropdown: Bantuan */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('bantuan')}
              onMouseLeave={() => setOpenDropdown(null)}
              onFocus={() => setOpenDropdown('bantuan')}
            >
              <Link
                href="/faq-pemasangan"
                onClick={() => setOpenDropdown(null)}
                aria-expanded={openDropdown === 'bantuan'}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith('/bantuan') ||
                  pathname.startsWith('/faq-pemasangan') ||
                  openDropdown === 'bantuan'
                    ? 'text-[#C23B00] bg-orange-50/70'
                    : 'text-slate-700 hover:text-[#FF5500] hover:bg-slate-50'
                }`}
              >
                <span>Bantuan</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === 'bantuan' ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              <div
                className={`absolute left-0 top-full pt-2 w-[320px] z-50 transition-all duration-150 ${
                  openDropdown === 'bantuan'
                    ? 'opacity-100 visible pointer-events-auto translate-y-0'
                    : 'opacity-0 invisible pointer-events-none -translate-y-1'
                }`}
              >
                <div className="rounded-2xl bg-white shadow-2xl border border-slate-200/90 p-3 flex flex-col gap-1">
                  {BANTUAN_ITEMS.map((item) =>
                    item.openChat ? (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          openTawkChat('header_hubungi_kami');
                        }}
                        className="cursor-pointer group rounded-xl p-3 text-left hover:bg-orange-50/70 transition-colors"
                      >
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#FF5500]">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.subtitle}</div>
                      </button>
                    ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group rounded-xl p-3 hover:bg-orange-50/70 transition-colors"
                      >
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#FF5500]">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.subtitle}</div>
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop Right Action Button: Live Chat (Tawk.to) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openTawkChat('header_pasang_sekarang')}
              className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-orange-700/30 hover:bg-[#A63200] active:scale-[0.98] transition-all"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Live Chat / Cek Area</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => openTawkChat('header_mobile_cta')}
              className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-[#C23B00] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#A63200] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Chat</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open main menu"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col bg-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <OxygenLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 flex-1 flex flex-col gap-2">
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'paket' ? null : 'paket')
                  }
                  className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-bold text-slate-900 bg-slate-50/70"
                >
                  <span>Paket &amp; Harga</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'paket' ? 'rotate-180 text-[#FF5500]' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'paket' && (
                  <div className="divide-y divide-slate-100 bg-white">
                    {PAKET_ITEMS.map((item) =>
                      item.openChat ? (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            openTawkChat('header_mobile_dropdown', 'click_cek_area');
                          }}
                          className="cursor-pointer block w-full text-left px-4 py-3 hover:bg-orange-50/60"
                        >
                          <div className="text-sm font-bold text-[#C23B00]">{item.title}</div>
                          <div className="text-xs text-slate-500">{item.subtitle}</div>
                        </button>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-3 hover:bg-orange-50/60"
                        >
                          <div className="text-sm font-bold text-slate-900">{item.title}</div>
                          <div className="text-xs text-slate-500">{item.subtitle}</div>
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>

              <Link
                href="/promo"
                className="rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-bold text-slate-900 hover:bg-orange-50/50"
              >
                Promo &amp; MGM Oxygen Circle
              </Link>

              <Link
                href="/kalkulator-wifi"
                className={`rounded-xl border px-4 py-3.5 text-sm font-bold transition-colors ${
                  pathname.startsWith('/kalkulator-wifi')
                    ? 'border-[#C23B00]/40 bg-orange-50/70 text-[#C23B00]'
                    : 'border-slate-200 text-slate-900 hover:bg-orange-50/50'
                }`}
              >
                Kalkulator WiFi
              </Link>

              <Link
                href="/hot-news"
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-bold transition-colors ${
                  pathname.startsWith('/hot-news')
                    ? 'border-[#C23B00]/40 bg-orange-50/70 text-[#C23B00]'
                    : 'border-slate-200 text-slate-900 hover:bg-orange-50/50'
                }`}
              >
                <Flame className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />
                <span>Hot News</span>
              </Link>

              <Link
                href="/news"
                className="rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-bold text-slate-900 hover:bg-orange-50/50"
              >
                News
              </Link>

              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'bantuan' ? null : 'bantuan')
                  }
                  className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-bold text-slate-900 bg-slate-50/70"
                >
                  <span className="inline-flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-[#FF5500]" />
                    Bantuan
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'bantuan' ? 'rotate-180 text-[#FF5500]' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'bantuan' && (
                  <div className="divide-y divide-slate-100 bg-white">
                    {BANTUAN_ITEMS.map((item) =>
                      item.openChat ? (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            openTawkChat('header_mobile_hubungi_kami');
                          }}
                          className="cursor-pointer block w-full text-left px-4 py-3 hover:bg-orange-50/60"
                        >
                          <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                          <div className="text-xs text-slate-500">{item.subtitle}</div>
                        </button>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-3 hover:bg-orange-50/60"
                        >
                          <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                          <div className="text-xs text-slate-500">{item.subtitle}</div>
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openTawkChat('header_mobile_drawer_pasang');
                  }}
                  className="cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C23B00] py-3 text-center text-sm font-bold text-white hover:bg-[#A63200] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat / Cek Area</span>
                </button>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setMobileOpen(false);
                    trackEvent('click_whatsapp', {
                      source: 'header_mobile_drawer',
                      channel: 'whatsapp',
                    });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#12783C] py-2.5 text-center text-xs font-extrabold text-white hover:bg-[#0E6030] transition-colors"
                >
                  <WhatsAppLogo framed className="h-4 w-4" />
                  <span>WhatsApp • {SITE_CONFIG.contactPhoneDisplay}</span>
                </a>
              </div>

              <div className="mt-3 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600">
                <Link
                  href="/promo/oxygen-circle-mgm"
                  className="rounded-lg bg-slate-100 px-3 py-2.5 text-center hover:text-[#FF5500]"
                >
                  Oxygen Circle
                </Link>
                <Link
                  href="/bantuan/cara-bayar"
                  className="rounded-lg bg-slate-100 px-3 py-2.5 text-center hover:text-[#FF5500]"
                >
                  Cara Bayar
                </Link>
                <Link
                  href="/faq-pemasangan"
                  className="rounded-lg bg-slate-100 px-3 py-2.5 text-center hover:text-[#FF5500]"
                >
                  FAQ Pemasangan
                </Link>
                <Link
                  href="/apartemen-prabayar"
                  className="rounded-lg bg-slate-100 px-3 py-2.5 text-center hover:text-[#FF5500]"
                >
                  Apartemen Prabayar
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
