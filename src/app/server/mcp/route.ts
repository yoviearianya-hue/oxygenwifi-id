import { NextResponse } from 'next/server';
import { readCmsStore } from '@/lib/cms-store';
import { checkRateLimit, cleanText, getClientIp, readJsonBody } from '@/lib/security';
import { SITE_CONFIG, buildWhatsAppUrl, formatBillingCycle, formatIdr } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id',
};

const TOOL_DEFINITIONS = [
  {
    name: 'list_wifi_packages',
    description:
      'List active OxygenWiFi.id residential (Stream 75–400) and apartment/close-area prepaid packages with IDR pricing.',
    inputSchema: {
      type: 'object',
      properties: {
        segment: { type: 'string', enum: ['all', 'rumah', 'apartemen'] },
        billing_cycle: { type: 'string', enum: ['all', 'monthly', 'yearly'] },
      },
    },
  },
  {
    name: 'get_promos_and_faqs',
    description:
      'Retrieve active OxygenWiFi.id promos (including Oxygen Circle MGM Rp 100.000) and FAQs.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: { type: 'string' },
      },
    },
  },
  {
    name: 'get_payment_methods',
    description:
      'List official OxygenWiFi.id payment channels (Virtual Account banks, QRIS, E-Wallet, retail stores, Auto-Debit) and WhatsApp confirmation link.',
    inputSchema: {
      type: 'object',
      properties: {
        channel: { type: 'string', enum: ['all', 'va', 'ewallet', 'ritel', 'transfer'] },
      },
    },
  },
  {
    name: 'get_whatsapp_contact_url',
    description:
      'Build a direct official WhatsApp consultation and installation URL to Yovi Oxygen (0817 9088 885).',
    inputSchema: {
      type: 'object',
      properties: {
        package_name: { type: 'string' },
        location: { type: 'string' },
      },
    },
  },
];

export async function GET(request: Request) {
  const rate = checkRateLimit(`mcp_get:${getClientIp(request)}`, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: { ...CORS_HEADERS, 'Retry-After': String(rate.retryAfterSec) } }
    );
  }
  return NextResponse.json(
    {
      name: 'oxygenwifi-id-mcp',
      version: SITE_CONFIG.appVersion,
      protocolVersion: '2025-06-18',
      serverCard: `${SITE_CONFIG.siteUrl}/.well-known/mcp/server-card.json`,
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
      },
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  const rate = checkRateLimit(`mcp_post:${getClientIp(request)}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Rate limit exceeded' } },
      { status: 429, headers: { ...CORS_HEADERS, 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  const parsed = await readJsonBody<{
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
  }>(request, 16 * 1024);

  if (!parsed.ok) {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: parsed.status === 413 ? 'Payload too large' : 'Parse error' },
      },
      { status: parsed.status, headers: CORS_HEADERS }
    );
  }

  const body = parsed.data;

  const id = body.id ?? null;
  const method = body.method || '';

  if (method === 'notifications/initialized') {
    return new NextResponse(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === 'initialize') {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-06-18',
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
          },
          serverInfo: {
            name: 'oxygenwifi-id-mcp',
            version: SITE_CONFIG.appVersion,
          },
        },
      },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'ping') {
    return NextResponse.json({ jsonrpc: '2.0', id, result: {} }, { status: 200, headers: CORS_HEADERS });
  }

  if (method === 'tools/list') {
    return NextResponse.json(
      { jsonrpc: '2.0', id, result: { tools: TOOL_DEFINITIONS } },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'resources/list') {
    const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: `${baseUrl}/llms.txt`,
              name: 'OxygenWiFi.id LLMs Guide',
              mimeType: 'text/plain',
            },
            {
              uri: `${baseUrl}/server/cms`,
              name: 'OxygenWiFi.id Public CMS Feed',
              mimeType: 'application/json',
            },
          ],
        },
      },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'prompts/list') {
    return NextResponse.json(
      { jsonrpc: '2.0', id, result: { prompts: [] } },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  if (method === 'tools/call') {
    const params = body.params || {};
    const name = String(params.name || '');
    const args = (params.arguments as Record<string, unknown>) || {};

    if (name === 'list_wifi_packages') {
      const cms = await readCmsStore();
      const segment = String(args.segment || 'all');
      const cycle = String(args.billing_cycle || 'all');
      const items = cms.packages.filter((p) => {
        if (p.status !== 'active') return false;
        if (segment === 'rumah' && p.category !== 'stream') return false;
        if (segment === 'apartemen' && p.category !== 'apartment_mall') return false;
        if (cycle === 'monthly' && p.billing_cycle !== 'monthly') return false;
        if (cycle === 'yearly' && p.billing_cycle !== 'yearly') return false;
        return true;
      });
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    count: items.length,
                    packages: items.map((p) => ({
                      id: p.id,
                      name: p.name,
                      category: p.category,
                      speed_mbps: p.speed_mbps,
                      billing_cycle: p.billing_cycle,
                      price_idr: p.price_idr,
                      price_formatted: `${formatIdr(p.price_idr)}${formatBillingCycle(p.billing_cycle)}`,
                      features: p.features,
                    })),
                    whatsapp_contact: SITE_CONFIG.whatsappUrl,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    if (name === 'get_promos_and_faqs') {
      const cms = await readCmsStore();
      const topic = cleanText(args.topic, 80).toLowerCase();
      const faqs = topic
        ? cms.faqs.filter((f) => f.topic.toLowerCase().includes(topic))
        : cms.faqs;
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify({ promos: cms.promos, faqs }, null, 2),
              },
            ],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    if (name === 'get_payment_methods') {
      const channel = String(args.channel || 'all').trim().toLowerCase();
      const allChannels = [
        {
          id: 'va',
          label: 'Virtual Account Bank',
          partners: ['BCA Virtual Account', 'Mandiri Virtual Account', 'BNI VA', 'BRI BRIVA', 'Permata VA'],
        },
        {
          id: 'ewallet',
          label: 'E-Wallet & QRIS',
          partners: ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'QRIS Semua Bank'],
        },
        {
          id: 'ritel',
          label: 'Gerai Ritel Modern',
          partners: ['Alfamart', 'Alfamidi', 'Indomaret'],
        },
        {
          id: 'transfer',
          label: 'Transfer & Auto-Debit Kartu',
          partners: ['Visa', 'Mastercard', 'JCB', 'Auto-Debit Bulanan'],
        },
      ];
      const filtered = channel === 'all' ? allChannels : allChannels.filter((c) => c.id === channel);
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    guide_url: `${SITE_CONFIG.siteUrl}/bantuan/cara-bayar`,
                    channels: filtered,
                    whatsapp_confirmation_url: buildWhatsAppUrl(
                      'Halo Yovi Oxygen, saya butuh panduan atau konfirmasi pembayaran tagihan OxygenWiFi.id.'
                    ),
                  },
                  null,
                  2
                ),
              },
            ],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    if (name === 'get_whatsapp_contact_url') {
      const pkgName = cleanText(args.package_name, 80);
      const loc = cleanText(args.location, 160);
      const msg = [
        'Halo Yovi Oxygen, saya ingin daftar paket WiFi OxygenWiFi.id',
        pkgName ? `(${pkgName})` : '',
        loc ? `untuk lokasi: ${loc}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return NextResponse.json(
        {
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify({
                  contact_person: SITE_CONFIG.contactPersonName,
                  phone: SITE_CONFIG.contactPhoneDisplay,
                  whatsapp_url: buildWhatsAppUrl(msg),
                }),
              },
            ],
          },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      { jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${name}` } },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  return NextResponse.json(
    { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } },
    { status: 200, headers: CORS_HEADERS }
  );
}
