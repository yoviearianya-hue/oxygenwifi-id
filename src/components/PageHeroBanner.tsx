import React from 'react';
import { OxygenPoweredLogo } from './BrandLogos';
import { toWebpSrc } from '@/lib/site-config';

interface PageHeroBannerProps {
  badgeText: string;
  badgeIcon?: React.ReactNode;
  badgeTone?: 'orange' | 'emerald' | 'sky' | 'violet' | 'amber';
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  bgImage?: string;
  overlayGradient?: string;
  compact?: boolean;
  showBrandLockup?: boolean;
  children?: React.ReactNode;
}

const TONE_MAP = {
  orange: 'bg-[#FF5500]/20 border-[#FF5500]/45 text-orange-200',
  emerald: 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200',
  sky: 'bg-sky-500/20 border-sky-400/45 text-sky-200',
  violet: 'bg-violet-500/25 border-violet-400/45 text-violet-200',
  amber: 'bg-amber-500/20 border-amber-400/45 text-amber-200',
};

export function PageHeroBanner({
  badgeText,
  badgeIcon,
  badgeTone = 'orange',
  title,
  subtitle,
  bgImage = '/images/banners/hero-main-bg.jpg',
  overlayGradient = 'from-[#090E1A]/95 via-[#0F172A]/85 to-[#1E293B]/65',
  compact = false,
  showBrandLockup = true,
  children,
}: PageHeroBannerProps) {
  return (
    <section
      className={`relative bg-[#0B1120] text-white overflow-hidden border-b border-white/10 ${
        compact ? 'py-11 sm:py-12' : 'py-13 sm:py-16'
      }`}
    >
      <img
        src={toWebpSrc(bgImage)}
        alt=""
        width={1280}
        height={714}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45 scale-[1.02]"
      />
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayGradient}`} />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#FF5500]/18 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" />

      <div className="relative z-10 oxy-container">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-md px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${TONE_MAP[badgeTone]}`}
            >
              {badgeIcon}
              <span>{badgeText}</span>
            </span>

            <h1 className="mt-3.5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight text-white">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-2.5 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {showBrandLockup && (
            <div className="hidden lg:flex shrink-0 items-center">
              <OxygenPoweredLogo surface="dark" />
            </div>
          )}
        </div>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
