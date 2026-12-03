const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  maxRequests = 40,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1 };
  }
  if (bucket.count >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }
  bucket.count += 1;
  return { allowed: true, remaining: maxRequests - bucket.count };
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
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidNik(nik: string): boolean {
  if (!nik.trim()) return true;
  return /^[0-9]{16}$/.test(nik.trim());
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'local';
  return request.headers.get('x-real-ip') || 'local';
}

export function isSameOriginOrLocal(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const parsed = new URL(origin);
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return true;
    }

    const allowedHosts = new Set<string>();
    const hostHeader = request.headers.get('host');
    if (hostHeader) allowedHosts.add(hostHeader.toLowerCase());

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
    allowedHosts.add('oxygenwifi.id');
    allowedHosts.add('www.oxygenwifi.id');

    return allowedHosts.has(parsed.host.toLowerCase());
  } catch {
    return false;
  }
}
