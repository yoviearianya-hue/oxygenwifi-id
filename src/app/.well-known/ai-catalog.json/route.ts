import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const ARD_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const manifest = {
    specVersion: '1.0',
    host: {
      displayName: `${SITE_CONFIG.brandName} (${SITE_CONFIG.legalCorporateName})`,
      identifier: 'did:web:oxygenwifi.id',
    },
    entries: [
      {
        identifier: 'urn:air:oxygenwifi.id:mcp:portal',
        displayName: 'OxygenWiFi.id Broadband & Customer Support MCP Server',
        type: 'application/mcp-server-card+json',
        url: `${baseUrl}/.well-known/mcp/server-card.json`,
        representativeQueries: [
          'list OxygenWiFi.id residential Stream 75 to 400 Mbps fiber packages',
          'get prepaid apartment and close-area monthly and yearly WiFi pricing',
          'how to claim Oxygen Circle MGM Rp 100.000 neighbor referral discount',
          'get direct WhatsApp contact link for Yovi Oxygen installation',
        ],
      },
      {
        identifier: 'urn:air:oxygenwifi.id:api:catalog',
        displayName: 'OxygenWiFi.id Public Catalog, Leads & Commerce OpenAPI',
        type: 'application/openapi+json',
        url: `${baseUrl}/openapi.json`,
        representativeQueries: [
          'fetch active OxygenWiFi.id WiFi plans JSON catalog',
          'submit residential or apartment fiber WiFi registration lead',
          'inspect payable ACP checkout and x402 enterprise quote operations',
        ],
      },
      {
        identifier: 'urn:air:oxygenwifi.id:skills:discovery',
        displayName: 'OxygenWiFi.id Agent Skills Discovery Index',
        type: 'application/json',
        url: `${baseUrl}/.well-known/agent-skills/index.json`,
        representativeQueries: [
          'discover OxygenWiFi.id agent skills for WiFi packages and MGM promos',
          'read step-by-step registration and payment instructions for OxygenWiFi.id',
        ],
      },
      {
        identifier: 'urn:air:oxygenwifi.id:commerce:acp',
        displayName: 'OxygenWiFi.id Agentic Commerce Protocol (ACP) Discovery',
        type: 'application/json',
        url: `${baseUrl}/.well-known/acp.json`,
        representativeQueries: [
          'check whether OxygenWiFi.id supports Agentic Commerce Protocol checkout',
          'create a fiber internet subscription quote via ACP checkout sessions',
        ],
      },
      {
        identifier: 'urn:air:oxygenwifi.id:docs:llms',
        displayName: 'OxygenWiFi.id LLMs Knowledge Guide',
        type: 'text/plain',
        url: `${baseUrl}/llms.txt`,
        representativeQueries: [
          'read overview of OxygenWiFi.id packages, terms, and official WhatsApp contact',
          'find canonical URLs and agent endpoints for oxygenwifi.id',
        ],
      },
    ],
  };

  return new NextResponse(JSON.stringify(manifest, null, 2), {
    status: 200,
    headers: ARD_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: ARD_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: ARD_HEADERS });
}
