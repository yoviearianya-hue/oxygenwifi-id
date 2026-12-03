'use client';

export type PrdAnalyticsEvent =
  | 'click_cek_area'
  | 'select_segment_hero'
  | 'view_package_detail'
  | 'submit_coverage_check'
  | 'submit_subscription_lead'
  | 'open_chat_widget'
  | 'click_whatsapp';

export interface TrackedEventRecord {
  event: PrdAnalyticsEvent;
  params: Record<string, string | number | boolean | undefined>;
  timestamp: string;
}

const STORAGE_KEY = 'oxygen_staging_analytics_log';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  event: PrdAnalyticsEvent,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event,
    ...params,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  // Push to Google Tag Manager / GA4 dataLayer
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // Forward to Meta Pixel when present (both standard & custom conversion events)
  if (typeof window.fbq === 'function') {
    if (event === 'submit_subscription_lead') {
      window.fbq('track', 'Lead', params);
    } else if (event === 'click_whatsapp') {
      window.fbq('track', 'Contact', params);
    }
    window.fbq('trackCustom', event, params);
  }

  // Persist last 50 events for Staging QA inspection in /admin
  try {
    const existingRaw = window.localStorage.getItem(STORAGE_KEY);
    const existing: TrackedEventRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
    const next: TrackedEventRecord[] = [
      { event, params, timestamp: payload.timestamp },
      ...existing,
    ].slice(0, 50);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues in private browsing
  }
}

export function getStagingAnalyticsLog(): TrackedEventRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as TrackedEventRecord[]) : [];
  } catch {
    return [];
  }
}
