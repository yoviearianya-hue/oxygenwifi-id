'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Home,
  MessageCircle,
  Search,
  Sparkles,
  Wifi,
} from 'lucide-react';
import type { HeroSlide } from '@/types/cms';
import { VideoCoverMedia } from './VideoCoverMedia';
import { trackEvent } from '@/lib/analytics';
import { OxygenPoweredLogo, WhatsAppLogo } from './BrandLogos';
import { SITE_CONFIG, toWebpSrc } from '@/lib/site-config';
import { isWhatsAppHref, openTawkChat } from '@/lib/tawk';

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const router = useRouter();
  const activeSlides = slides
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [segment, setSegment] = useState<'rumah' | 'apartemen'>('rumah');
  const [quickQuery, setQuickQuery] = useState('');

  useEffect(() => {
    if (paused || activeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, activeSlides.length]);

  const currentSlide = activeSlides[currentIndex] || activeSlides[0];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(activeSlides.length - 1, 0) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(activeSlides.length, 1));
  };

  const handleFindPackage = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('select_segment_hero', {
      segment,
      has_address_query: Boolean(quickQuery.trim()),
    });

    if (quickQuery.trim()) {
      openTawkChat('hero_quick_finder_submit', 'click_cek_area', {
        segment,
        query: quickQuery.trim(),
      });
      return;
    }

    if (segment === 'apartemen') {
      router.push('/paket/apartment-mall');
    } else {
      router.push('/paket/stream');
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-[#0F172A] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0">
        <VideoCoverMedia
          posterSrc="/images/banners/hero-main-bg.webp"
          srcSet="/images/banners/hero-main-bg-mobile.webp 720w, /images/banners/hero-main-bg.webp 1280w"
          sizes="100vw"
          width={1280}
          height={714}
          alt={currentSlide?.title || 'OxygenWiFi.id 100% Fiber Optic'}
          className="h-full w-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A]/95 via-[#0B1222]/80 to-[#0B1222]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-transparent to-[#080D1A]/35" />
      </div>

      <div className="relative z-10 oxy-container pt-9 pb-14 lg:pt-12 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Brand Lockup + Main Copy + Quick Package Finder */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <OxygenPoweredLogo surface="dark" priority className="px-3 py-1.5" />
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-orange-300">
                <Wifi className="h-3.5 w-3.5 text-[#FF6B24]" />
                <span>WiFi Rumah Super Cepat • Up to 400 Mbps</span>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.12] text-white">
                WiFi Rumah Super Cepat{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A18] to-[#FF5500]">
                  Unlimited Tanpa FUP
                </span>
              </h1>
              <p className="text-sm sm:text-base lg:text-[17px] text-slate-200 leading-relaxed max-w-2xl">
                Internet Unlimited Tanpa FUP, Tanpa Ribet! Perumahan Stream 75–400 Mbps mulai Rp
                185.000/bulan &amp; Apartemen / Close Area Prabayar mulai Rp 297.000/bulan plus
                Promo Ajak Tetangga Oxygen Circle Rp 100.000!
              </p>
            </div>

            {/* Quick Package Finder Widget (WebMCP-annotated) */}
            <form
              id="cek-area"
              onSubmit={handleFindPackage}
              {...({
                toolname: 'find_oxygen_wifi_package',
                tooldescription:
                  'Choose Perumahan (Stream) or Apartemen / Close Area and consult Yovi Oxygen via WhatsApp or browse matching OxygenWiFi.id plans.',
              } as Record<string, string>)}
              className="mt-1 scroll-mt-32 rounded-2xl bg-white p-4 sm:p-5 text-slate-900 shadow-2xl border border-white/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Pilih Segmen Lokasi Anda
                </span>
                <button
                  type="button"
                  onClick={() => openTawkChat('hero_widget', 'click_cek_area', { segment })}
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold text-[#C23B00] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Cek Area via Live Chat
                </button>
              </div>

              {/* Segment Selector Toggle: Internet Rumah vs Internet Apartemen */}
              <div className="grid grid-cols-2 gap-2.5 mb-3.5" role="radiogroup" aria-label="Pilih segmen lokasi">
                <button
                  type="button"
                  role="radio"
                  aria-checked={segment === 'rumah'}
                  onClick={() => setSegment('rumah')}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-extrabold transition-all ${
                    segment === 'rumah'
                      ? 'border-[#C23B00] bg-orange-50 text-[#C23B00] shadow-xs'
                      : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Home className="h-4.5 w-4.5 shrink-0" />
                  <span>Internet Perumahan</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={segment === 'apartemen'}
                  onClick={() => setSegment('apartemen')}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-extrabold transition-all ${
                    segment === 'apartemen'
                      ? 'border-[#C23B00] bg-orange-50 text-[#C23B00] shadow-xs'
                      : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Building2 className="h-4.5 w-4.5 shrink-0" />
                  <span>Apartemen / Close Area</span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    aria-label="Cari lokasi pemasangan WiFi"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder={
                      segment === 'rumah'
                        ? 'Ketik kecamatan / kompleks (opsional, misal: Tebet, BSD)...'
                        : 'Ketik nama gedung apartemen (misal: Cervino Village, Kalibata)...'
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#C23B00] focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C23B00] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-700/30 hover:bg-[#A63200] active:scale-[0.98] transition-all shrink-0 cursor-pointer"
                >
                  <span>{quickQuery.trim() ? 'Cek Area di Live Chat' : 'Cari Paket Internet'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => openTawkChat('hero_quick_finder')}
                  className="cursor-pointer inline-flex items-center gap-1.5 font-extrabold text-[#C23B00] hover:text-[#A63200] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Live Chat di Website</span>
                </button>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('click_whatsapp', {
                      source: 'hero_quick_finder_ctwa',
                      channel: 'ctwa',
                    })
                  }
                  className="inline-flex items-center gap-1.5 font-extrabold text-emerald-700 hover:text-[#0E6030] transition-colors"
                >
                  <WhatsAppLogo className="h-4 w-4" />
                  <span>WhatsApp Langsung ({SITE_CONFIG.contactPhoneDisplay})</span>
                </a>
              </div>
            </form>
          </div>

          {/* Right Column: CMS-Driven Campaign Banner Slider */}
          <div className="lg:col-span-5">
            {currentSlide && (
              <div className="rounded-3xl p-[1px] bg-gradient-to-br from-white/30 via-[#FF5500]/45 to-sky-400/30 shadow-2xl">
                <div className="relative rounded-[23px] overflow-hidden bg-[#0F172A]/90 backdrop-blur-xl">
                  {/* Campaign Accent Top Bar */}
                  <div
                    className="h-1.5 w-full"
                    style={{
                      background: `linear-gradient(90deg, ${currentSlide.accent_from}, ${currentSlide.accent_to})`,
                    }}
                  />

                  {/* Slide Visual Preview */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                    <img
                      src={toWebpSrc(currentSlide.image_url, 'sm')}
                      alt={currentSlide.title}
                      width={640}
                      height={360}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent" />
                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md"
                        style={{
                          background: `linear-gradient(135deg, ${currentSlide.accent_from}, ${currentSlide.accent_to})`,
                        }}
                      >
                        <Sparkles className="h-3 w-3" />
                        {currentSlide.badge}
                      </span>
                      <span className="rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-slate-100 border border-white/10">
                        {currentIndex + 1} / {activeSlides.length}
                      </span>
                    </div>
                  </div>

                  {/* Slide Copy & Controls */}
                  <div className="p-5 sm:p-6">
                    <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                      {currentSlide.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {currentSlide.subtitle}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      {isWhatsAppHref(currentSlide.cta_href) ? (
                        <a
                          href={currentSlide.cta_href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('click_whatsapp', {
                              source: 'hero_slide_ctwa',
                              channel: 'ctwa',
                              slide_id: currentSlide.id,
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-700/25 hover:bg-[#0E6030] transition-colors"
                        >
                          <WhatsAppLogo framed className="h-3.5 w-3.5" />
                          <span>{currentSlide.cta_label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      ) : /daftar|cek\s*area|pasang/i.test(currentSlide.cta_label) ? (
                        <button
                          type="button"
                          onClick={() =>
                            openTawkChat('hero_slide_cta', 'open_chat_widget', {
                              slide_id: currentSlide.id,
                            })
                          }
                          className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-orange-700/25 hover:bg-[#A63200] transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{currentSlide.cta_label}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : currentSlide.cta_href.startsWith('http') ? (
                        <a
                          href={currentSlide.cta_href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#12783C] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-700/25 hover:bg-[#0E6030] transition-colors"
                        >
                          {currentSlide.cta_label}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={currentSlide.cta_href}
                          className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-orange-700/25 hover:bg-[#A63200] transition-colors"
                        >
                          {currentSlide.cta_label}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Slide kampanye sebelumnya"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[#FF5500] hover:border-[#FF5500] transition-colors"
                        >
                          <ChevronLeft className="h-4.5 w-4.5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Slide kampanye berikutnya"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[#FF5500] hover:border-[#FF5500] transition-colors"
                        >
                          <ChevronRight className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>

                    {/* Pagination Dots */}
                    <div
                      className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-2"
                      role="tablist"
                      aria-label="Navigasi kampanye promo"
                    >
                      <div className="flex flex-wrap items-center gap-1">
                        {activeSlides.map((slide, idx) => (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={idx === currentIndex}
                            aria-label={slide.title}
                            onClick={() => setCurrentIndex(idx)}
                            className="inline-flex min-h-6 min-w-6 items-center justify-center px-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A18] cursor-pointer"
                          >
                            <span
                              className={`block h-2 rounded-full transition-all ${
                                idx === currentIndex
                                  ? 'w-7 bg-[#FF6B24]'
                                  : 'w-2 bg-white/40 hover:bg-white/70'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {paused ? 'Paused' : 'Auto-Slide'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
