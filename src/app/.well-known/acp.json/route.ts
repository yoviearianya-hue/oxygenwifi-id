import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const ACP_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const discovery = {
    protocol: {
      name: 'acp',
      version: '2025-09-29',
      supported_versions: ['2025-09-29'],
    },
    api_base_url: `${baseUrl}/server/acp`,
    transports: ['rest', 'mcp'],
    capabilities: {
      services: ['checkout'],
      extensions: ['discount'],
    },
    merchant: {
      name: SITE_CONFIG.brandName,
      legal_name: SITE_CONFIG.legalCorporateName,
      support_url: SITE_CONFIG.whatsappUrl,
    },
  };

  return new NextResponse(JSON.stringify(discovery, null, 2), {
    status: 200,
    headers: ACP_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: ACP_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: ACP_HEADERS });
}
