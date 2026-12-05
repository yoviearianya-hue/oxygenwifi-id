import React from 'react';

export function OxygenLogo({
  variant = 'color',
  surface,
  size = 'md',
  priority = false,
  className = '',
}: {
  variant?: 'color' | 'white';
  surface?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
  className?: string;
}) {
  const heightClass =
    size === 'sm'
      ? 'h-8 w-auto'
      : size === 'lg'
        ? 'h-11 sm:h-12 w-auto'
        : 'h-9 sm:h-10 w-auto';

  const resolvedSurface = surface ?? (variant === 'white' ? 'dark' : 'light');

  const img = (
    <img
      src="/images/logo-oxygen.webp"
      alt="Oxygen.id — Net for life.."
      width={360}
      height={89}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`${heightClass} object-contain`}
    />
  );

  if (resolvedSurface === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white/95 px-3.5 py-2 shadow-md ring-1 ring-white/30 select-none ${className}`}
      >
        {img}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      {img}
    </span>
  );
}

export function MoraRepublicLogo({
  surface = 'dark',
  className = '',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  const img = (
    <img
      src="/images/logo-morarepublic.webp"
      alt="MoraRepublic"
      width={300}
      height={70}
      loading="lazy"
      decoding="async"
      className="h-7 sm:h-8 w-auto object-contain"
    />
  );

  if (surface === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white/95 px-3.5 py-2 shadow-md ring-1 ring-white/30 select-none ${className}`}
      >
        {img}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      {img}
    </span>
  );
}

export function OxygenPoweredLogo({
  surface = 'dark',
  priority = false,
  className = '',
}: {
  surface?: 'light' | 'dark';
  priority?: boolean;
  className?: string;
}) {
  if (surface === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-lg ring-1 ring-white/40 select-none ${className}`}
      >
        <img
          src="/images/logo-oxygen-powered.webp"
          alt="Oxygen.id — Powered by MoraRepublic"
          width={320}
          height={126}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-9 sm:h-10 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/logo-oxygen-powered.webp"
        alt="Oxygen.id — Powered by MoraRepublic"
        width={320}
        height={126}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-10 sm:h-11 w-auto object-contain"
      />
    </span>
  );
}

export function WhatsAppLogo({
  className = 'h-4.5 w-4.5',
  framed = false,
  alt = '',
}: {
  className?: string;
  framed?: boolean;
  alt?: string;
}) {
  const icon = (
    <img
      src="/images/logo-whatsapp-3d.webp"
      alt={alt}
      width={96}
      height={96}
      loading="lazy"
      decoding="async"
      aria-hidden={alt === '' ? true : undefined}
      className={`${className} object-contain shrink-0 drop-shadow-xs`}
    />
  );

  if (!framed) return icon;

  return (
    <span className="inline-flex items-center justify-center rounded-full bg-white p-0.5 shadow-xs shrink-0">
      {icon}
    </span>
  );
}

export function SubBrandBadge({
  brand,
  size = 'md',
}: {
  brand: 'stream' | 'apartment' | 'circle';
  size?: 'sm' | 'md';
}) {
  if (brand === 'circle') {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 shadow-lg border border-white/80 select-none">
        <span className="h-2 w-2 rounded-full bg-[#C23B00] animate-pulse shrink-0" />
        <span className="text-xs sm:text-sm font-extrabold tracking-tight text-[#0F172A]">
          Oxygen <span className="text-[#C23B00]">Circle</span>
        </span>
      </span>
    );
  }

  const heightClass = size === 'sm' ? 'h-3.5 w-auto' : 'h-4 sm:h-[18px] w-auto';

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 shadow-lg border border-white/80 select-none">
      <span
        className={`h-2 w-2 rounded-full ${
          brand === 'apartment' ? 'bg-sky-600' : 'bg-[#12783C]'
        } animate-pulse shrink-0`}
      />
      <img
        src="/images/oxygen/logo-stream.webp"
        alt="Stream"
        width={240}
        height={51}
        loading="lazy"
        decoding="async"
        className={`${heightClass} object-contain`}
      />
      {brand === 'apartment' && (
        <span className="rounded-full bg-[#0F172A] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
          Prabayar
        </span>
      )}
    </span>
  );
}
