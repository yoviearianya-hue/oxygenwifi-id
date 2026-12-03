import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const UCP_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

const UCP_VERSION = '2026-08-25';

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const services = {
    'dev.ucp.shopping': [
      {
        version: UCP_VERSION,
        spec: `https://ucp.dev/${UCP_VERSION}/specification/overview/`,
        transport: 'rest',
        schema: `https://ucp.dev/${UCP_VERSION}/services/shopping/rest.openapi.json`,
        endpoint: `${baseUrl}/server/acp`,
      },
      {
        version: UCP_VERSION,
        spec: `https://ucp.dev/${UCP_VERSION}/specification/overview/`,
        transport: 'mcp',
        schema: `https://ucp.dev/${UCP_VERSION}/services/shopping/mcp.openrpc.json`,
        endpoint: `${baseUrl}/server/mcp`,
      },
    ],
  };

  const capabilities = {
    'dev.ucp.shopping.checkout': [
      {
        version: UCP_VERSION,
        spec: `https://ucp.dev/${UCP_VERSION}/specification/checkout/`,
        schema: `https://ucp.dev/${UCP_VERSION}/schemas/shopping/checkout.json`,
      },
    ],
  };

  const profile = {
    protocol_version: UCP_VERSION,
    ucp: {
      version: UCP_VERSION,
      services,
      capabilities,
    },
    services,
    capabilities,
    endpoints: {
      catalog: `${baseUrl}/server/cms`,
      checkout: `${baseUrl}/server/acp/checkout_sessions`,
      mcp: `${baseUrl}/server/mcp`,
      openapi: `${baseUrl}/openapi.json`,
      support: SITE_CONFIG.whatsappUrl,
    },
  };

  return new NextResponse(JSON.stringify(profile, null, 2), {
    status: 200,
    headers: UCP_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: UCP_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: UCP_HEADERS });
}
