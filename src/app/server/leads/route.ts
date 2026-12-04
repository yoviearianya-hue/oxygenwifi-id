import { NextResponse } from 'next/server';
import {
  createSubscriptionLead,
  listSubscriptionLeads,
  readCmsStore,
} from '@/lib/cms-store';
import {
  NO_STORE_HEADERS,
  checkRateLimit,
  cleanText,
  generateSecureNumericCode,
  getClientIp,
  isSameOriginOrLocal,
  isValidEmail,
  isValidIndonesianPhone,
  isValidNik,
  normalizeIndonesianPhone,
  readJsonBody,
  sanitizeFileName,
  verifyAdminPin,
} from '@/lib/security';
import type { SubscriptionLead } from '@/types/cms';

export const dynamic = 'force-dynamic';

const MAX_LEAD_BODY_BYTES = 32 * 1024; // 32 KB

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
    const leads = await listSubscriptionLeads();
    return NextResponse.json({ leads }, { headers: NO_STORE_HEADERS });
  } catch (err) {
    console.error('[server/leads] GET error:', err);
    return NextResponse.json(
      { error: 'Gagal membaca data leads.' },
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
  const rate = checkRateLimit(`leads:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Terlalu banyak pengiriman formulir. Coba lagi dalam 1 menit.' },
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
    segment?: unknown;
    selected_package_id?: unknown;
    addon_ids?: unknown;
    full_name?: unknown;
    nik?: unknown;
    phone_whatsapp?: unknown;
    email?: unknown;
    installation_address?: unknown;
    building_or_unit?: unknown;
    latitude?: unknown;
    longitude?: unknown;
    coverage_status?: unknown;
    preferred_install_date?: unknown;
    preferred_install_slot?: unknown;
    ktp_file_name?: unknown;
    lead_type?: unknown;
  }>(request, MAX_LEAD_BODY_BYTES);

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
    const address = cleanText(body.installation_address, 400, true);
    const nik = cleanText(body.nik, 20);
    const selectedPkgId = cleanText(body.selected_package_id, 64);

    if (fullName.length < 3) {
      return NextResponse.json(
        { error: 'Nama lengkap minimal 3 karakter.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!isValidIndonesianPhone(phone)) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp Indonesia tidak valid (contoh: 08179088885).' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Format alamat email tidak valid.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (address.length < 8) {
      return NextResponse.json(
        { error: 'Mohon masukkan alamat lengkap pemasangan (minimal 8 karakter).' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (!isValidNik(nik)) {
      return NextResponse.json(
        { error: 'NIK KTP harus terdiri dari 16 digit angka.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const latitude =
      typeof body.latitude === 'number' &&
      Number.isFinite(body.latitude) &&
      body.latitude >= -90 &&
      body.latitude <= 90
        ? body.latitude
        : -6.2248;

    const longitude =
      typeof body.longitude === 'number' &&
      Number.isFinite(body.longitude) &&
      body.longitude >= -180 &&
      body.longitude <= 180
        ? body.longitude
        : 106.8492;

    const addonIds = Array.isArray(body.addon_ids)
      ? body.addon_ids
          .slice(0, 10)
          .map((item) => cleanText(item, 64))
          .filter(Boolean)
      : [];

    const cms = await readCmsStore();
    const pkg = cms.packages.find((p) => p.id === selectedPkgId);
    const leadType = body.lead_type === 'waiting_list' ? 'waiting_list' : 'subscription';
    const prefix = leadType === 'waiting_list' ? 'WL-OXY' : 'REG-OXY';

    const newLead: SubscriptionLead = {
      lead_id: `${prefix}-${generateSecureNumericCode(6)}`,
      segment: body.segment === 'apartemen' ? 'apartemen' : 'rumah',
      selected_package_id: pkg?.id || selectedPkgId || 'stream-100',
      selected_package_name: pkg?.name || 'Menunggu Konfirmasi Paket',
      addon_ids: addonIds,
      full_name: fullName,
      nik: nik || undefined,
      phone_whatsapp: normalizeIndonesianPhone(phone),
      email,
      installation_address: address,
      building_or_unit: cleanText(body.building_or_unit, 120) || undefined,
      latitude,
      longitude,
      coverage_status: body.coverage_status === 'uncovered' ? 'uncovered' : 'covered',
      preferred_install_date: cleanText(body.preferred_install_date, 32) || undefined,
      preferred_install_slot: cleanText(body.preferred_install_slot, 64) || undefined,
      ktp_file_name: sanitizeFileName(body.ktp_file_name),
      lead_type: leadType,
      status: leadType === 'waiting_list' ? 'waitlisted' : 'new',
      created_at: new Date().toISOString(),
    };

    await createSubscriptionLead(newLead);

    // Jangan kembalikan NIK KTP mentah pada respons HTTP publik
    const { nik: _omittedNik, ...safeLead } = newLead;
    void _omittedNik;

    return NextResponse.json(
      { ok: true, lead: safeLead },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error('[server/leads] POST error:', err);
    return NextResponse.json(
      { error: 'Gagal memproses data pendaftaran.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
