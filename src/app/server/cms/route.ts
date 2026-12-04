import { NextResponse } from 'next/server';
import { getRuntimeStats, readCmsStore, writeCmsStore } from '@/lib/cms-store';
import { DEFAULT_CMS_DATA } from '@/lib/default-cms-data';
import {
  NO_STORE_HEADERS,
  checkRateLimit,
  getClientIp,
  isSameOriginOrLocal,
  readJsonBody,
  sanitizeCmsUpdate,
  verifyAdminPin,
} from '@/lib/security';
import type { CmsDataStore } from '@/types/cms';

export const dynamic = 'force-dynamic';

const MAX_CMS_BODY_BYTES = 512 * 1024; // 512 KB

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`cms_get:${ip}`, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  try {
    const cms = await readCmsStore();
    // Hanya sertakan statistik internal CRM (leads/tickets/customers) jika caller terautentikasi
    const hasPinHeader = Boolean(request.headers.get('x-cms-pin'));
    if (hasPinHeader) {
      const auth = verifyAdminPin(request);
      if (!auth.ok) {
        return NextResponse.json(
          { error: auth.error },
          {
            status: auth.status,
            headers: {
              ...NO_STORE_HEADERS,
              ...(auth.retryAfterSec ? { 'Retry-After': String(auth.retryAfterSec) } : {}),
            },
          }
        );
      }
      const stats = await getRuntimeStats();
      return NextResponse.json({ cms, stats }, { headers: NO_STORE_HEADERS });
    }

    return NextResponse.json(
      { cms },
      {
        headers: {
          'Cache-Control': 'public, max-age=60, s-maxage=60',
        },
      }
    );
  } catch (err) {
    console.error('[server/cms] GET error:', err);
    return NextResponse.json({ error: 'Gagal membaca data CMS.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!isSameOriginOrLocal(request)) {
    return NextResponse.json(
      { error: 'Invalid origin' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const auth = verifyAdminPin(request);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.status === 401 ? 'PIN Admin CMS tidak valid.' : auth.error },
      {
        status: auth.status,
        headers: {
          ...NO_STORE_HEADERS,
          ...(auth.retryAfterSec ? { 'Retry-After': String(auth.retryAfterSec) } : {}),
        },
      }
    );
  }

  const parsed = await readJsonBody<{ action?: 'reset' | 'update'; data?: unknown }>(
    request,
    MAX_CMS_BODY_BYTES
  );
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.error },
      { status: parsed.status, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = parsed.data;

    if (body.action === 'reset') {
      const resetStore = await writeCmsStore(structuredClone(DEFAULT_CMS_DATA));
      return NextResponse.json({ ok: true, cms: resetStore }, { headers: NO_STORE_HEADERS });
    }

    if (body.action && body.action !== 'update') {
      return NextResponse.json(
        { error: 'Aksi CMS tidak dikenali.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const sanitized = sanitizeCmsUpdate(body.data);
    if (!sanitized.ok) {
      return NextResponse.json(
        { error: sanitized.error },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const current = await readCmsStore();
    const merged: CmsDataStore = {
      ...current,
      ...sanitized.patch,
      updated_at: new Date().toISOString(),
    };
    const saved = await writeCmsStore(merged);
    return NextResponse.json({ ok: true, cms: saved }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error('[server/cms] PUT error:', err);
    return NextResponse.json(
      { error: 'Gagal menyimpan pembaruan CMS.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
