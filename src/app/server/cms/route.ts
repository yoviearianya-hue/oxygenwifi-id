import { NextResponse } from 'next/server';
import { getRuntimeStats, readCmsStore, writeCmsStore } from '@/lib/cms-store';
import { DEFAULT_CMS_DATA } from '@/lib/default-cms-data';
import { isSameOriginOrLocal } from '@/lib/security';
import type { CmsDataStore } from '@/types/cms';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [cms, stats] = await Promise.all([readCmsStore(), getRuntimeStats()]);
    return NextResponse.json({ cms, stats });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal membaca CMS.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!isSameOriginOrLocal(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const expectedPin = (process.env.CMS_ADMIN_PIN || 'oxygen-staging-2026').trim();
  const providedPin = request.headers.get('x-cms-pin') || '';
  if (providedPin !== expectedPin) {
    return NextResponse.json({ error: 'PIN Admin CMS tidak valid.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      action?: 'reset' | 'update';
      data?: Partial<CmsDataStore>;
    };

    if (body.action === 'reset') {
      const resetStore = await writeCmsStore(structuredClone(DEFAULT_CMS_DATA));
      return NextResponse.json({ ok: true, cms: resetStore });
    }

    const current = await readCmsStore();
    const merged: CmsDataStore = {
      ...current,
      ...(body.data ?? {}),
      updated_at: new Date().toISOString(),
    };
    const saved = await writeCmsStore(merged);
    return NextResponse.json({ ok: true, cms: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Payload CMS tidak valid.' },
      { status: 400 }
    );
  }
}
