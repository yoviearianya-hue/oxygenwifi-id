'use client';

import { trackEvent, type PrdAnalyticsEvent } from './analytics';

export interface TawkApi {
  maximize?: () => void;
  minimize?: () => void;
  toggle?: () => void;
  popup?: () => void;
  onLoad?: () => void;
  [key: string]: unknown;
}

declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

export function isWhatsAppHref(href?: string | null): boolean {
  if (!href) return false;
  return /(?:^|\/\/)(?:www\.|api\.)?(?:wa\.me|whatsapp\.com)(?:\/|\?|$)/i.test(
    href.trim()
  );
}

let pendingMaximizeOnLoad = false;

export function openTawkChat(
  source?: string,
  eventName: PrdAnalyticsEvent = 'open_chat_widget',
  extraParams: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;

  if (source) {
    trackEvent(eventName, { source, ...extraParams });
  }

  if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
    window.Tawk_API.maximize();
    return;
  }

  // Jika tombol diklik sebelum script async Tawk.to selesai dimuat, buka otomatis saat siap
  if (pendingMaximizeOnLoad) return;
  pendingMaximizeOnLoad = true;
  const api = (window.Tawk_API = window.Tawk_API || {});
  const previousOnLoad = api.onLoad;
  api.onLoad = () => {
    pendingMaximizeOnLoad = false;
    if (typeof previousOnLoad === 'function') {
      previousOnLoad();
    }
    if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
      window.Tawk_API.maximize();
    }
  };
}
