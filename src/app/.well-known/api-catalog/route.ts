import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const CATALOG_HEADERS = {
  'Content-Type': 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const catalog = {
    linkset: [
      {
        anchor: `${baseUrl}/server/cms`,
        'service-desc': [
          {
            href: `${baseUrl}/openapi.json`,
            type: 'application/openapi+json',
          },
        ],
        'service-doc': [
          {
            href: `${baseUrl}/llms.txt`,
            type: 'text/plain',
          },
        ],
        status: [
          {
            href: `${baseUrl}/api/health`,
            type: 'application/json',
          },
        ],
      },
      {
        anchor: `${baseUrl}/server/mcp`,
        'service-desc': [
          {
            href: `${baseUrl}/.well-known/mcp/server-card.json`,
            type: 'application/json',
          },
        ],
        'service-doc': [
          {
            href: `${baseUrl}/llms.txt`,
            type: 'text/plain',
          },
        ],
        status: [
          {
            href: `${baseUrl}/api/health`,
            type: 'application/json',
          },
        ],
      },
      {
        anchor: `${baseUrl}/server/acp`,
        'service-desc': [
          {
            href: `${baseUrl}/.well-known/acp.json`,
            type: 'application/json',
          },
        ],
        'service-doc': [
          {
            href: `${baseUrl}/openapi.json`,
            type: 'application/openapi+json',
          },
        ],
      },
    ],
  };

  return new NextResponse(JSON.stringify(catalog, null, 2), {
    status: 200,
    headers: CATALOG_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: CATALOG_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    },
  });
}
