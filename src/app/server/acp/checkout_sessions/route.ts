import { NextResponse } from 'next/server';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG, buildWhatsAppUrl, formatBillingCycle, formatIdr } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function GET() {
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
  let body: {
    package_id?: string;
    customer_name?: string;
    whatsapp?: string;
    address?: string;
  } = {};

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON payload' },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const cms = await readCmsStore();
  const active = cms.packages.filter((p) => p.status === 'active');
  const selected =
    active.find((p) => p.id === body.package_id) ||
    active.find((p) => p.id === 'stream-100') ||
    active[0];

  if (!selected) {
    return NextResponse.json(
      { error: 'No active WiFi packages available' },
      { status: 503, headers: CORS_HEADERS }
    );
  }

  const sessionId = `acp_oxy_${Date.now().toString(36)}`;
  const waMsg = [
    `Halo ${SITE_CONFIG.contactPersonName}, saya ingin melanjutkan checkout paket ${selected.name} (${formatIdr(selected.price_idr)}${formatBillingCycle(selected.billing_cycle)})`,
    body.customer_name ? `a.n. ${body.customer_name}` : '',
    body.address ? `alamat: ${body.address}` : '',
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
