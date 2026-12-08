'use client';

import { trackEvent, type PrdAnalyticsEvent } from './analytics';

export interface TawkApi {
  maximize?: () => void;
  minimize?: () => void;
  toggle?: () => void;
  popup?: () => void;
  showWidget?: () => void;
  hideWidget?: () => void;
  setAttributes?: (
    attributes: Record<string, string>,
    callback?: (error?: unknown) => void
  ) => void;
  onLoad?: () => void;
  onChatMinimized?: () => void;
  onPrechatSubmit?: (data: unknown) => void;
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
let pendingPackageName: string | undefined;

function applyTawkOpen(packageName?: string): void {
  const api = window.Tawk_API;
  if (!api) return;

  if (packageName && typeof api.setAttributes === 'function') {
    api.setAttributes({ 'paket-diminati': packageName }, () => {});
  }
  if (typeof api.showWidget === 'function') {
    api.showWidget();
  }
  if (typeof api.maximize === 'function') {
    api.maximize();
  }
}

export function openTawkChat(
  source?: string,
  eventName: PrdAnalyticsEvent = 'open_chat_widget',
  extraParams: Record<string, string | number | boolean | undefined> = {},
  packageName?: string
): void {
  if (typeof window === 'undefined') return;

  const trimmedPackage = packageName?.trim() || undefined;

  if (source) {
    trackEvent(eventName, {
      source,
      ...(trimmedPackage ? { package_name: trimmedPackage } : {}),
      ...extraParams,
    });
  }

  if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
    applyTawkOpen(trimmedPackage);
    return;
  }

  // Fallback: scroll mulus ke tombol/widget chat di pojok bawah bila Tawk.to belum siap
  const chatWidgetEl =
    document.getElementById('live-chat-widget') ||
    document.querySelector<HTMLElement>('[data-live-chat-widget="true"]');
  if (chatWidgetEl) {
    chatWidgetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    chatWidgetEl.focus?.({ preventScroll: true });
  } else {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  }

  // Simpan paket terbaru & buka otomatis saat script async Tawk.to selesai dimuat
  if (trimmedPackage) {
    pendingPackageName = trimmedPackage;
  }
  if (pendingMaximizeOnLoad) return;
  pendingMaximizeOnLoad = true;

  const api = (window.Tawk_API = window.Tawk_API || {});
  const previousOnLoad = api.onLoad;
  api.onLoad = () => {
    pendingMaximizeOnLoad = false;
    const queuedPackage = pendingPackageName;
    pendingPackageName = undefined;
    if (typeof previousOnLoad === 'function') {
      previousOnLoad();
    }
    applyTawkOpen(queuedPackage);
  };
}
