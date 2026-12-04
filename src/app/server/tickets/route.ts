import { NextResponse } from 'next/server';
import { createSupportTicket, listSupportTickets } from '@/lib/cms-store';
import {
  NO_STORE_HEADERS,
  checkRateLimit,
  cleanText,
  generateSecureNumericCode,
  getClientIp,
  isSameOriginOrLocal,
  isValidEmail,
  isValidIndonesianPhone,
  normalizeIndonesianPhone,
  readJsonBody,
  verifyAdminPin,
} from '@/lib/security';
import type { SupportTicket } from '@/types/cms';

export const dynamic = 'force-dynamic';

const MAX_TICKET_BODY_BYTES = 24 * 1024; // 24 KB

const ALLOWED_CHANNELS = new Set<SupportTicket['channel']>([
  'hubungi_kami',
  'chat_widget_pengaduan',
  'chat_widget_berlangganan',
]);

export async function GET(request: Request) {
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

  try {
    const tickets = await listSupportTickets();
    return NextResponse.json({ tickets }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error('[server/tickets] GET error:', err);
    return NextResponse.json(
      { error: 'Gagal memuat tiket.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  if (!isSameOriginOrLocal(request)) {
    return NextResponse.json(
      { error: 'Invalid origin' },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(`tickets:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Terlalu banyak pengiriman pesan. Mohon coba beberapa saat lagi.' },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          'Retry-After': String(rate.retryAfterSec),
        },
      }
    );
  }

  const parsed = await readJsonBody<{
    website?: unknown;
    channel?: unknown;
    customer_id?: unknown;
    full_name?: unknown;
    phone_whatsapp?: unknown;
    email?: unknown;
    topic?: unknown;
    message?: unknown;
  }>(request, MAX_TICKET_BODY_BYTES);

  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.error },
      { status: parsed.status, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = parsed.data;

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: 'Spam detected' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const fullName = cleanText(body.full_name, 120);
    const phone = cleanText(body.phone_whatsapp, 24);
    const email = cleanText(body.email, 160).toLowerCase();
    const message = cleanText(body.message, 2000, true);
    const rawChannel = cleanText(body.channel, 40) as SupportTicket['channel'];
    const channel: SupportTicket['channel'] = ALLOWED_CHANNELS.has(rawChannel)
      ? rawChannel
      : 'hubungi_kami';

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: 'Mohon isi nama lengkap Anda.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!isValidIndonesianPhone(phone)) {
      return NextResponse.json(
        { error: 'Mohon masukkan nomor HP / WhatsApp Indonesia yang valid.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Format alamat email tidak valid.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (message.length < 8) {
      return NextResponse.json(
        { error: 'Mohon jelaskan pertanyaan atau kendala Anda secara singkat.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const ticket: SupportTicket = {
      ticket_id: `TKT-OXY-${generateSecureNumericCode(6)}`,
      channel,
      customer_id: cleanText(body.customer_id, 40) || undefined,
      full_name: fullName,
      phone_whatsapp: normalizeIndonesianPhone(phone),
      email: email || undefined,
      topic: cleanText(body.topic, 120) || 'Informasi Umum',
      message,
      status: 'open',
      created_at: new Date().toISOString(),
    };

    await createSupportTicket(ticket);

    return NextResponse.json(
      { ok: true, ticket },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error('[server/tickets] POST error:', err);
    return NextResponse.json(
      { error: 'Gagal mengirim pesan.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
