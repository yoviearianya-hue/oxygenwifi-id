import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import type { CmsDataStore } from '@/types/cms';

type RateBucket = { count: number; resetAt: number };

const MAX_RATE_BUCKETS = 10_000;
const PRUNE_INTERVAL_MS = 60_000;
const rateBuckets = new Map<string, RateBucket>();
let lastPruneAt = Date.now();

export const NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
};

function pruneRateBuckets(now: number) {
  if (now - lastPruneAt < PRUNE_INTERVAL_MS && rateBuckets.size < MAX_RATE_BUCKETS) {
    return;
  }
  lastPruneAt = now;
  for (const [k, b] of rateBuckets) {
    if (now > b.resetAt) {
      rateBuckets.delete(k);
    }
  }
  if (rateBuckets.size >= MAX_RATE_BUCKETS) {
    const excess = rateBuckets.size - Math.floor(MAX_RATE_BUCKETS * 0.8);
    let removed = 0;
    for (const k of rateBuckets.keys()) {
      rateBuckets.delete(k);
      removed += 1;
      if (removed >= excess) break;
    }
  }
}

export function checkRateLimit(
  key: string,
  maxRequests = 40,
  windowMs = 60_000
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  pruneRateBuckets(now);

  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: Math.max(0, maxRequests - 1), retryAfterSec: 0 };
  }
  if (bucket.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSec };
  }
  bucket.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - bucket.count),
    retryAfterSec: 0,
  };
}

function sha256Digest(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

export function constantTimeEqual(a: string, b: string): boolean {
  return timingSafeEqual(sha256Digest(a), sha256Digest(b));
}

const ADMIN_MAX_FAILED_ATTEMPTS = 8;
const ADMIN_LOCKOUT_WINDOW_MS = 15 * 60_000;

export type AdminAuthResult =
  | { ok: true }
  | { ok: false; status: 401 | 429 | 503; error: string; retryAfterSec?: number };

/**
 * Verifikasi PIN Admin CMS (`x-cms-pin`) secara fail-closed (tanpa fallback default
 * ter-hardcode), constant-time (`timingSafeEqual`), dan dilindungi lockout brute-force.
 */
export function verifyAdminPin(request: Request): AdminAuthResult {
  const expectedPin = (process.env.CMS_ADMIN_PIN || '').trim();
  if (!expectedPin) {
    return {
      ok: false,
      status: 503,
      error: 'CMS_ADMIN_PIN belum dikonfigurasi di server.',
    };
  }

  const ip = getClientIp(request);
  const failKey = `admin_fail:${ip}`;
  const now = Date.now();
  pruneRateBuckets(now);

  const existing = rateBuckets.get(failKey);
  if (existing && now <= existing.resetAt && existing.count >= ADMIN_MAX_FAILED_ATTEMPTS) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return {
      ok: false,
      status: 429,
      retryAfterSec,
      error: 'Terlalu banyak percobaan PIN gagal. Silakan coba lagi nanti.',
    };
  }

  const providedPin = (request.headers.get('x-cms-pin') || '').trim();
  if (!providedPin || !constantTimeEqual(providedPin, expectedPin)) {
    if (!existing || now > existing.resetAt) {
      rateBuckets.set(failKey, { count: 1, resetAt: now + ADMIN_LOCKOUT_WINDOW_MS });
    } else {
      existing.count += 1;
    }
    return {
      ok: false,
      status: 401,
      error: 'Unauthorized',
    };
  }

  rateBuckets.delete(failKey);
  return { ok: true };
}

export function generateSecureNumericCode(digits = 6): string {
  const min = 10 ** (digits - 1);
  const max = 10 ** digits;
  return String(randomInt(min, max));
}

export function generateSecureHexToken(bytes = 6): string {
  return randomBytes(bytes).toString('hex');
}

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/[^0-9+]/g, '');
  if (digits.startsWith('+62')) return `0${digits.slice(3)}`;
  if (digits.startsWith('62')) return `0${digits.slice(2)}`;
  return digits;
}

export function isValidIndonesianPhone(raw: string): boolean {
  const normalized = normalizeIndonesianPhone(raw);
  return /^08[1-9][0-9]{7,11}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  const clean = email.trim();
  if (clean.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
}

export function isValidNik(nik: string): boolean {
  if (!nik.trim()) return true;
  return /^[0-9]{16}$/.test(nik.trim());
}

export function cleanText(raw: unknown, maxLen: number, multiline = false): string {
  if (typeof raw !== 'string') return '';
  const stripped = multiline
    ? raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : raw.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return stripped.trim().slice(0, maxLen);
}

export function sanitizeFileName(raw: unknown, maxLen = 120): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const base = raw.split(/[\\/]/).pop() || '';
  const safe = base
    .replace(/\.\.+/g, '.')
    .replace(/[^a-zA-Z0-9._\-\s]/g, '')
    .trim()
    .slice(0, maxLen);
  return safe || undefined;
}

export function isSafeUrl(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:' ||
      parsed.protocol === 'tel:'
    );
  } catch {
    return false;
  }
}

export function toSafeUrl(raw: unknown, fallback = '/'): string {
  if (typeof raw === 'string' && isSafeUrl(raw)) {
    return raw.trim();
  }
  return fallback;
}

const ALLOWED_HTML_TAGS = new Set([
  'p',
  'br',
  'ul',
  'ol',
  'li',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'span',
  'small',
  'h3',
  'h4',
  'a',
]);

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Sanitasi HTML berbasis allowlist ketat untuk konten rich-text CMS (mis. S&K promo)
 * agar kebal dari Stored XSS (`<script>`, `<iframe>`, `<svg>`, `on*`, `javascript:`).
 */
export function sanitizeBasicHtml(input: unknown): string {
  if (typeof input !== 'string') return '';
  let clean = input
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(
      /<\s*(script|style|iframe|object|embed|svg|math|form|noscript|template)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
      ''
    )
    .replace(
      /<\s*(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|meta|link|base)\b[^>]*\/?>/gi,
      ''
    );

  clean = clean.replace(/<\s*(\/?)\s*([a-zA-Z0-9]+)([^>]*)>/g, (_m, slash, rawTag, rawAttrs) => {
    const tag = String(rawTag).toLowerCase();
    if (!ALLOWED_HTML_TAGS.has(tag)) return '';
    if (slash === '/') return tag === 'br' ? '' : `</${tag}>`;
    if (tag === 'br') return '<br />';
    if (tag === 'a') {
      const hrefMatch = String(rawAttrs).match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i);
      const rawHref = (hrefMatch?.[1] || hrefMatch?.[2] || hrefMatch?.[3] || '').trim();
      if (!isSafeUrl(rawHref)) return '<a>';
      const escaped = escapeHtmlAttr(rawHref);
      if (rawHref.startsWith('/')) {
        return `<a href="${escaped}">`;
      }
      return `<a href="${escaped}" target="_blank" rel="noopener noreferrer">`;
    }
    return `<${tag}>`;
  });

  return clean;
}

const ALLOWED_CMS_ARRAY_KEYS = [
  'hero_slides',
  'packages',
  'promos',
  'news',
  'tutorials',
  'faqs',
  'apartments',
  'coverage_zones',
] as const;

export function sanitizeCmsUpdate(
  rawData: unknown
): { ok: true; patch: Partial<CmsDataStore> } | { ok: false; error: string } {
  if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData)) {
    return { ok: false, error: 'Payload data CMS tidak valid.' };
  }
  const source = rawData as Record<string, unknown>;
  const patch: Partial<CmsDataStore> = {};

  for (const key of ALLOWED_CMS_ARRAY_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(source, key)) continue;
    const val = source[key];
    if (!Array.isArray(val) || val.length > 500) {
      return { ok: false, error: `Field "${key}" harus berupa daftar (maks. 500 item).` };
    }
    if (key === 'promos') {
      patch.promos = val.map((item) => {
        if (!item || typeof item !== 'object') return item;
        const p = item as Record<string, unknown>;
        return {
          ...p,
          terms_and_conditions_html: sanitizeBasicHtml(p.terms_and_conditions_html),
          cta_target_url: toSafeUrl(p.cta_target_url, '/berlangganan'),
        };
      }) as CmsDataStore['promos'];
    } else {
      (patch as Record<string, unknown>)[key] = val;
    }
  }

  return { ok: true, patch };
}

export type ReadJsonResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: 400 | 413; error: string };

export async function readJsonBody<T = unknown>(
  request: Request,
  maxBytes = 32_768
): Promise<ReadJsonResult<T>> {
  const lenHeader = request.headers.get('content-length');
  if (lenHeader) {
    const declared = Number(lenHeader);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, status: 413, error: 'Ukuran payload terlalu besar.' };
    }
  }

  let rawText = '';
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, status: 400, error: 'Gagal membaca body request.' };
  }

  if (Buffer.byteLength(rawText, 'utf8') > maxBytes) {
    return { ok: false, status: 413, error: 'Ukuran payload terlalu besar.' };
  }

  try {
    const parsed = JSON.parse(rawText) as T;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, status: 400, error: 'Format JSON harus berupa objek.' };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, status: 400, error: 'Format JSON tidak valid.' };
  }
}

function sanitizeIp(raw: string | null): string | null {
  if (!raw) return null;
  const first = raw.split(',')[0]?.trim() || '';
  const cleaned = first.replace(/[^0-9a-fA-F.:]/g, '').slice(0, 64);
  return cleaned || null;
}

/**
 * Mengambil IP klien dengan memprioritaskan header edge tepercaya (`cf-connecting-ip`,
 * `true-client-ip`, `x-real-ip`) agar tidak mudah di-spoof lewat `X-Forwarded-For`.
 */
export function getClientIp(request: Request): string {
  return (
    sanitizeIp(request.headers.get('cf-connecting-ip')) ||
    sanitizeIp(request.headers.get('true-client-ip')) ||
    sanitizeIp(request.headers.get('x-real-ip')) ||
    sanitizeIp(request.headers.get('x-forwarded-for')) ||
    'unknown'
  );
}

function getAllowedHosts(request: Request): Set<string> {
  const allowedHosts = new Set<string>(['oxygenwifi.id', 'www.oxygenwifi.id']);

  const hostHeader = request.headers.get('host');
  if (hostHeader) allowedHosts.add(hostHeader.trim().toLowerCase());

  const forwardedHost = request.headers.get('x-forwarded-host');
  if (forwardedHost) {
    for (const h of forwardedHost.split(',')) {
      const clean = h.trim().toLowerCase();
      if (clean) allowedHosts.add(clean);
    }
  }

  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      allowedHosts.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).host.toLowerCase());
    } catch {
      // Ignore malformed optional env URL
    }
  }

  return allowedHosts;
}

function isProductionRuntime(): boolean {
  return (
    process.env.NODE_ENV === 'production' &&
    process.env.NEXT_PUBLIC_APP_ENV !== 'staging'
  );
}

function isOriginAllowed(rawUrl: string, request: Request): boolean {
  try {
    const parsed = new URL(rawUrl);
    const isLocalHost =
      parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';

    if (isLocalHost) {
      return !isProductionRuntime();
    }

    if (isProductionRuntime() && parsed.protocol !== 'https:') {
      return false;
    }

    return getAllowedHosts(request).has(parsed.host.toLowerCase());
  } catch {
    return false;
  }
}

export function isSameOriginOrLocal(request: Request): boolean {
  const secFetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  if (secFetchSite === 'cross-site') {
    return false;
  }

  const origin = request.headers.get('origin');
  if (origin) {
    return isOriginAllowed(origin, request);
  }

  const referer = request.headers.get('referer');
  if (referer) {
    return isOriginAllowed(referer, request);
  }

  return true;
}
