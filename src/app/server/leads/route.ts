import { NextResponse } from 'next/server';
import {
  createSubscriptionLead,
  listSubscriptionLeads,
  readCmsStore,
} from '@/lib/cms-store';
import {
  checkRateLimit,
  getClientIp,
  isSameOriginOrLocal,
  isValidEmail,
  isValidIndonesianPhone,
  isValidNik,
  normalizeIndonesianPhone,
} from '@/lib/security';
import type { SubscriptionLead } from '@/types/cms';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const expectedPin = (process.env.CMS_ADMIN_PIN || 'oxygen-staging-2026').trim();
  const providedPin = request.headers.get('x-cms-pin') || '';
  if (providedPin !== expectedPin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const leads = await listSubscriptionLeads();
    return NextResponse.json({ leads });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal membaca data leads.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!isSameOriginOrLocal(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(`leads:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Terlalu banyak pengiriman formulir. Coba lagi dalam 1 menit.' },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as {
      website?: string;
      segment?: 'rumah' | 'apartemen';
      selected_package_id?: string;
      addon_ids?: string[];
      full_name?: string;
      nik?: string;
      phone_whatsapp?: string;
      email?: string;
      installation_address?: string;
      building_or_unit?: string;
      latitude?: number;
      longitude?: number;
      coverage_status?: 'covered' | 'uncovered';
      preferred_install_date?: string;
      preferred_install_slot?: string;
      ktp_file_name?: string;
      lead_type?: 'subscription' | 'waiting_list';
    };

    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ error: 'Spam detected' }, { status: 400 });
    }

    const fullName = (body.full_name || '').trim();
    const phone = (body.phone_whatsapp || '').trim();
    const email = (body.email || '').trim();
    const address = (body.installation_address || '').trim();
    const nik = (body.nik || '').trim();

    if (fullName.length < 3) {
      return NextResponse.json({ error: 'Nama lengkap minimal 3 karakter.' }, { status: 400 });
    }
    if (!isValidIndonesianPhone(phone)) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp Indonesia tidak valid (contoh: 08179088885).' },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Format alamat email tidak valid.' }, { status: 400 });
    }
    if (address.length < 8) {
      return NextResponse.json(
        { error: 'Mohon masukkan alamat lengkap pemasangan (minimal 8 karakter).' },
        { status: 400 }
      );
    }
    if (!isValidNik(nik)) {
      return NextResponse.json(
        { error: 'NIK KTP harus terdiri dari 16 digit angka.' },
        { status: 400 }
      );
    }

    const cms = await readCmsStore();
    const pkg = cms.packages.find((p) => p.id === body.selected_package_id);
    const leadType = body.lead_type === 'waiting_list' ? 'waiting_list' : 'subscription';
    const prefix = leadType === 'waiting_list' ? 'WL-OXY' : 'REG-OXY';
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);

    const newLead: SubscriptionLead = {
      lead_id: `${prefix}-${randomSuffix}`,
      segment: body.segment === 'apartemen' ? 'apartemen' : 'rumah',
      selected_package_id: pkg?.id || body.selected_package_id || 'stream-100',
      selected_package_name: pkg?.name || 'Menunggu Konfirmasi Paket',
      addon_ids: Array.isArray(body.addon_ids) ? body.addon_ids : [],
      full_name: fullName,
      nik: nik || undefined,
      phone_whatsapp: normalizeIndonesianPhone(phone),
      email,
      installation_address: address,
      building_or_unit: body.building_or_unit?.trim() || undefined,
      latitude: typeof body.latitude === 'number' ? body.latitude : -6.2248,
      longitude: typeof body.longitude === 'number' ? body.longitude : 106.8492,
      coverage_status: body.coverage_status === 'uncovered' ? 'uncovered' : 'covered',
      preferred_install_date: body.preferred_install_date,
      preferred_install_slot: body.preferred_install_slot,
      ktp_file_name: body.ktp_file_name,
      lead_type: leadType,
      status: leadType === 'waiting_list' ? 'waitlisted' : 'new',
      created_at: new Date().toISOString(),
    };

    await createSubscriptionLead(newLead);

    return NextResponse.json({
      ok: true,
      lead: newLead,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Gagal memproses data pendaftaran.' },
      { status: 400 }
    );
  }
}
