'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
  push?: (...args: unknown[]) => number;
};

declare global {
  interface Window {
    _fbq?: FbqFn;
  }
}

/**
 * Memuat Meta Pixel secara lazy saat interaksi pertama pengguna (scroll/tap/klik/keyboard)
 * agar tidak memblokir LCP/TBT, tidak menambah unused JS (~87 KiB), dan tidak memasang
 * third-party cookie sebelum pengguna berinteraksi. Semua event fbq() sebelumnya tetap
 * diantrekan otomatis.
 */
export function MetaPixelTracker() {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);
  const scriptRequested = useRef(false);

  const rawId = String(SITE_CONFIG.analytics.metaPixelId || '').trim();
  const safePixelId = /^[0-9]{5,20}$/.test(rawId) ? rawId : '';

  useEffect(() => {
    if (!safePixelId || typeof window === 'undefined') return;

    // Siapkan stub queue ringan tanpa mengunduh fbevents.js dulu
    if (!window.fbq) {
      const queue: unknown[][] = [];
      const stub: FbqFn = function (...args: unknown[]) {
        if (stub.callMethod) {
          stub.callMethod(...args);
        } else {
          queue.push(args);
        }
      };
      stub.queue = queue;
      stub.push = (...args: unknown[]) => queue.push(args);
      stub.loaded = false;
      stub.version = '2.0';
      window.fbq = stub as unknown as typeof window.fbq;
      window._fbq = stub;
    }

    const loadPixel = () => {
      if (scriptRequested.current) return;
      scriptRequested.current = true;
      window.fbq?.('init', safePixelId);
      window.fbq?.('track', 'PageView');
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    };

    const events: Array<keyof WindowEventMap> = [
      'pointerdown',
      'keydown',
      'scroll',
      'touchstart',
    ];
    const onInteract = () => {
      for (const ev of events) window.removeEventListener(ev, onInteract);
      loadPixel();
    };
    for (const ev of events) {
      window.addEventListener(ev, onInteract, { passive: true, once: true });
    }

    return () => {
      for (const ev of events) window.removeEventListener(ev, onInteract);
    };
  }, [safePixelId]);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    if (scriptRequested.current && typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [pathname]);

  return null;
}
