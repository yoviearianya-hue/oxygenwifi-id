import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const X402_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const payload = {
    version: 1,
    x402Version: 2,
    facilitator: process.env.X402_FACILITATOR_URL || 'https://x402.org/facilitator',
    resources: [`${baseUrl}/server/x402/priority-quote`],
    instructions:
      'Public residential & apartment WiFi catalog routes (/server/cms, /server/mcp, /llms.txt) are free. Metered enterprise SLA quotes are available via x402 at /server/x402/priority-quote.',
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: X402_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: X402_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: X402_HEADERS });
}
