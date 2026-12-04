import { NextResponse } from 'next/server';
import { readCmsStore } from '@/lib/cms-store';
import {
  checkRateLimit,
  cleanText,
  generateSecureHexToken,
  getClientIp,
  readJsonBody,
} from '@/lib/security';
import { SITE_CONFIG, buildWhatsAppUrl, formatBillingCycle, formatIdr } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function GET(request: Request) {
  const rate = checkRateLimit(`acp_get:${getClientIp(request)}`, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: { ...CORS_HEADERS, 'Retry-After': String(rate.retryAfterSec) } }
    );
  }
  const cms = await readCmsStore();
  const active = cms.packages.filter((p) => p.status === 'active');
  return NextResponse.json(
    {
      protocol: 'acp',
      version: '2025-09-29',
      endpoint: `${SITE_CONFIG.siteUrl}/server/acp/checkout_sessions`,
      currency: 'IDR',
      available_packages: active.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        speed_mbps: p.speed_mbps,
        billing_cycle: p.billing_cycle,
        price_idr: p.price_idr,
      })),
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function POST(request: Request) {
  const rate = checkRateLimit(`acp_post:${getClientIp(request)}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: { ...CORS_HEADERS, 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  const parsed = await readJsonBody<{
    package_id?: unknown;
    customer_name?: unknown;
    whatsapp?: unknown;
    address?: unknown;
  }>(request, 16 * 1024);

  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.status === 413 ? 'Payload too large' : 'Invalid JSON payload' },
      { status: parsed.status, headers: CORS_HEADERS }
    );
  }

  const body = parsed.data;
  const packageId = cleanText(body.package_id, 64);
  const customerName = cleanText(body.customer_name, 120);
  const address = cleanText(body.address, 300);

  const cms = await readCmsStore();
  const active = cms.packages.filter((p) => p.status === 'active');
  const selected =
    active.find((p) => p.id === packageId) ||
    active.find((p) => p.id === 'stream-100') ||
    active[0];

  if (!selected) {
    return NextResponse.json(
      { error: 'No active WiFi packages available' },
      { status: 503, headers: CORS_HEADERS }
    );
  }

  const sessionId = `acp_oxy_${Date.now().toString(36)}_${generateSecureHexToken(4)}`;
  const waMsg = [
    `Halo ${SITE_CONFIG.contactPersonName}, saya ingin melanjutkan checkout paket ${selected.name} (${formatIdr(selected.price_idr)}${formatBillingCycle(selected.billing_cycle)})`,
    customerName ? `a.n. ${customerName}` : '',
    address ? `alamat: ${address}` : '',
    `[Ref: ${sessionId}]`,
  ]
    .filter(Boolean)
    .join(' ');

  return NextResponse.json(
    {
      id: sessionId,
      protocol: 'acp',
      version: '2025-09-29',
      status: 'ready_for_payment',
      currency: 'IDR',
      line_items: [
        {
          id: selected.id,
          name: selected.name,
          quantity: 1,
          unit_amount: selected.price_idr,
          billing_cycle: selected.billing_cycle,
        },
      ],
      totals: {
        subtotal: selected.price_idr,
        total: selected.price_idr,
      },
      payment_guide_url: `${SITE_CONFIG.siteUrl}/bantuan/cara-bayar`,
      confirmation_whatsapp_url: buildWhatsAppUrl(waMsg),
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}
