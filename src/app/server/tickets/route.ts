import { NextResponse } from 'next/server';
import { createSupportTicket, listSupportTickets } from '@/lib/cms-store';
import {
  checkRateLimit,
  getClientIp,
  isSameOriginOrLocal,
  isValidIndonesianPhone,
  normalizeIndonesianPhone,
} from '@/lib/security';
import type { SupportTicket } from '@/types/cms';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const expectedPin = (process.env.CMS_ADMIN_PIN || 'oxygen-staging-2026').trim();
  const providedPin = request.headers.get('x-cms-pin') || '';
  if (providedPin !== expectedPin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const tickets = await listSupportTickets();
    return NextResponse.json({ tickets });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal memuat tiket.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!isSameOriginOrLocal(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(`tickets:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Terlalu banyak pengiriman pesan. Mohon coba beberapa saat lagi.' },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as {
      website?: string;
      channel?: SupportTicket['channel'];
      customer_id?: string;
      full_name?: string;
      phone_whatsapp?: string;
      email?: string;
      topic?: string;
      message?: string;
    };

    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ error: 'Spam detected' }, { status: 400 });
    }

    const fullName = (body.full_name || '').trim();
    const phone = (body.phone_whatsapp || '').trim();
    const message = (body.message || '').trim();

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'Mohon isi nama lengkap Anda.' }, { status: 400 });
    }
    if (!isValidIndonesianPhone(phone)) {
      return NextResponse.json(
        { error: 'Mohon masukkan nomor HP / WhatsApp Indonesia yang valid.' },
        { status: 400 }
      );
    }
    if (message.length < 8) {
      return NextResponse.json(
        { error: 'Mohon jelaskan pertanyaan atau kendala Anda secara singkat.' },
        { status: 400 }
      );
    }

    const ticket: SupportTicket = {
      ticket_id: `TKT-OXY-${Math.floor(100000 + Math.random() * 900000)}`,
      channel: body.channel || 'hubungi_kami',
      customer_id: body.customer_id?.trim() || undefined,
      full_name: fullName,
      phone_whatsapp: normalizeIndonesianPhone(phone),
      email: body.email?.trim() || undefined,
      topic: body.topic?.trim() || 'Informasi Umum',
      message,
      status: 'open',
      created_at: new Date().toISOString(),
    };

    await createSupportTicket(ticket);

    return NextResponse.json({ ok: true, ticket });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal mengirim pesan.' },
      { status: 400 }
    );
  }
}
