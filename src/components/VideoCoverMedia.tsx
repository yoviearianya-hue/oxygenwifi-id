'use client';

import React, { useState } from 'react';
import { toWebpSrc } from '@/lib/site-config';

interface VideoCoverMediaProps {
  posterSrc: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  videoSrc?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function VideoCoverMedia({
  posterSrc,
  srcSet,
  sizes,
  width = 1280,
  height = 714,
  videoSrc,
  alt,
  className = '',
  priority = false,
}: VideoCoverMediaProps) {
  const [videoReady, setVideoReady] = useState(false);
  const [imgError, setImgError] = useState(false);
  const resolvedSrc = toWebpSrc(posterSrc);

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
      {/* Poster Fallback Layer (fast LCP + animated subtle motion) */}
      {!imgError ? (
        <img
          src={resolvedSrc}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover animate-ken-burns transition-opacity duration-700 ${
            videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#C23B00]/60 animate-fiber-flow" />
      )}

      {/* Optional HTML5 Video Cover Element (renders only when videoSrc exists) */}
      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? 'metadata' : 'none'}
          poster={resolvedSrc}
          aria-label={alt}
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Subtle glowing fiber-optic shimmer line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FF5500]/15 via-transparent to-cyan-400/10 mix-blend-screen"
      />
    </div>
  );
}
