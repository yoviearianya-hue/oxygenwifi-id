import React from 'react';

export function OxygenLogo({
  variant = 'color',
  surface,
  size = 'md',
  className = '',
}: {
  variant?: 'color' | 'white';
  surface?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const heightClass =
    size === 'sm'
      ? 'h-8 w-auto'
      : size === 'lg'
        ? 'h-11 sm:h-12 w-auto'
        : 'h-9 sm:h-10 w-auto';

  const resolvedSurface = surface ?? (variant === 'white' ? 'dark' : 'light');

  if (resolvedSurface === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white/95 px-3.5 py-2 shadow-md ring-1 ring-white/30 select-none ${className}`}
      >
        <img
          src="/images/logo-oxygen.png"
          alt="Oxygen.id — Net for life.."
          className={`${heightClass} object-contain`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/logo-oxygen.png"
        alt="Oxygen.id — Net for life.."
        className={`${heightClass} object-contain`}
      />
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
  if (surface === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white/95 px-3.5 py-2 shadow-md ring-1 ring-white/30 select-none ${className}`}
      >
        <img
          src="/images/logo-morarepublic.png"
          alt="MoraRepublic"
          className="h-7 sm:h-8 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/logo-morarepublic.png"
        alt="MoraRepublic"
        className="h-7 sm:h-8 w-auto object-contain"
      />
    </span>
  );
}

export function OxygenPoweredLogo({
  surface = 'dark',
  className = '',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  if (surface === 'dark') {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-lg ring-1 ring-white/40 select-none ${className}`}
      >
        <img
          src="/images/logo-oxygen-powered.png"
          alt="Oxygen.id — Powered by MoraRepublic"
          className="h-9 sm:h-10 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/images/logo-oxygen-powered.png"
        alt="Oxygen.id — Powered by MoraRepublic"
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
      src="/images/logo-whatsapp-3d.png"
      alt={alt}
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
        <span className="h-2 w-2 rounded-full bg-[#FF5500] animate-pulse shrink-0" />
        <span className="text-xs sm:text-sm font-extrabold tracking-tight text-[#0F172A]">
          Oxygen <span className="text-[#FF5500]">Circle</span>
        </span>
      </span>
    );
  }

  const heightClass = size === 'sm' ? 'h-3.5 w-auto' : 'h-4 sm:h-[18px] w-auto';

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 shadow-lg border border-white/80 select-none">
      <span
        className={`h-2 w-2 rounded-full ${
          brand === 'apartment' ? 'bg-sky-600' : 'bg-[#22C55E]'
        } animate-pulse shrink-0`}
      />
      <img
        src="/images/oxygen/logo-stream.png"
        alt="Stream"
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
