'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react';
import type { HeroSlide } from '@/types/cms';
import { toWebpSrc } from '@/lib/site-config';
import { isWhatsAppHref, openTawkChat } from '@/lib/tawk';

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const activeSlides = slides
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || activeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, activeSlides.length]);

  const currentSlide = activeSlides[currentIndex] || activeSlides[0];
  if (!currentSlide) return null;

  const isPrimarySlide = currentIndex === 0;
  const desktopImg = toWebpSrc(currentSlide.image_url);
  const mobileImg = toWebpSrc(currentSlide.image_url, 'sm');
  const isChatAction =
    isWhatsAppHref(currentSlide.cta_href) ||
    /daftar|cek\s*area|pasang|whatsapp|chat/i.test(currentSlide.cta_label);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(activeSlides.length - 1, 0) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(activeSlides.length, 1));
  };

  return (
    <section
      aria-label="Sorotan Promo Akhir Tahun Oxygen WiFi"
      className="relative overflow-hidden bg-[#0A1628] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Edge-to-edge Hero Image */}
      <div className="relative min-h-[450px] sm:min-h-[490px] lg:min-h-[530px] flex items-center">
        <picture className="pointer-events-none absolute inset-0 h-full w-full">
          <source media="(max-width: 767px)" srcSet={mobileImg} />
          <img
            src={desktopImg}
            alt={currentSlide.title}
            width={1600}
            height={720}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-center transition-opacity duration-500"
          />
        </picture>

        {/* Left vignette + festive warm radial tint for readable copy on every slide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091221]/95 via-[#0B1F22]/78 via-50% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091221]/85 via-transparent to-[#091221]/30"
        />

        {/* Prev / Next Floating Glass Arrows (Desktop) */}
        {activeSlides.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Slide promo sebelumnya"
              className="hidden md:flex cursor-pointer absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/85 text-slate-900 shadow-lg hover:bg-white hover:scale-105 transition-all"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Slide promo berikutnya"
              className="hidden md:flex cursor-pointer absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/85 text-slate-900 shadow-lg hover:bg-white hover:scale-105 transition-all"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Main Content Container */}
        <div className="relative z-10 oxy-container py-12 sm:py-14 lg:py-16">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-white shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${currentSlide.accent_from}, ${currentSlide.accent_to})`,
                }}
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-200" aria-hidden="true" />
                <span>{currentSlide.badge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-amber-200">
                <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                <span>100% Fiber Optic • Tanpa FUP</span>
              </span>
            </div>

            {isPrimarySlide ? (
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] text-white drop-shadow-sm">
                Oxygen WiFi — Internet Rumah Cepat{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">
                  Meriah Akhir Tahun
                </span>
              </h1>
            ) : (
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.14] text-white drop-shadow-sm">
                {currentSlide.title}
              </h2>
            )}

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-100 leading-relaxed max-w-xl">
              {currentSlide.subtitle}
            </p>

            {/* Key Promo Highlights Strip (Synchronized to Dec 23 Flyer) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-2.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  Oxylite All-In Pajak
                </p>
                <p className="mt-0.5 text-sm font-black text-white">Mulai Rp 116.550/bln</p>
                <p className="text-[11px] text-slate-300">Jawa &amp; Non-Jawa • Gratis Pasang</p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-2.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                  Stream 200 / 300 / 400
                </p>
                <p className="mt-0.5 text-sm font-black text-white">Bln Ke-2 Rp 134.561</p>
                <p className="text-[11px] text-slate-300">Promo Desember s.d. 31 Des</p>
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-2.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                  Promo 12:12 (7–31 Des)
                </p>
                <p className="mt-0.5 text-sm font-black text-white">Bayar 12 Gratis 12</p>
                <p className="text-[11px] text-slate-300">300 Mbps Rp 3.672.000 / 24 Bln</p>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  openTawkChat('hero_banner_primary', 'open_chat_widget', {
                    slide_id: currentSlide.id,
                  })
                }
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5500] to-[#C23B00] px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-orange-900/40 hover:-translate-y-0.5 hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Daftar &amp; Cek Area (Live Chat)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {!isChatAction && currentSlide.cta_href.startsWith('/') ? (
                <Link
                  href={currentSlide.cta_href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 backdrop-blur-md px-5 py-3.5 text-sm font-extrabold text-white hover:bg-white/22 transition-colors"
                >
                  <span>{currentSlide.cta_label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/#promo-nataru-2026"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 backdrop-blur-md px-5 py-3.5 text-sm font-extrabold text-white hover:bg-white/22 transition-colors"
                >
                  <span>Lihat Pricelist Lengkap</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Garansi Refund 100%</span>
              </span>
            </div>
          </div>

          {/* Bottom Slider Dots */}
          {activeSlides.length > 1 && (
            <div
              className="mt-7 flex items-center justify-between gap-4"
              role="tablist"
              aria-label="Navigasi promo hero"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {activeSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentIndex}
                    aria-label={slide.title}
                    onClick={() => setCurrentIndex(idx)}
                    className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        idx === currentIndex
                          ? 'w-7 bg-amber-400'
                          : 'w-2 bg-white/40 hover:bg-white/75'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-bold text-slate-300">
                {currentIndex + 1} / {activeSlides.length}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
