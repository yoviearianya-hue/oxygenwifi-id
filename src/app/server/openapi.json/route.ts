import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const OPENAPI_HEADERS = {
  'Content-Type': 'application/openapi+json; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const spec = {
    openapi: '3.1.0',
    info: {
      title: 'OxygenWiFi.id Public Catalog & Agent API',
      version: SITE_CONFIG.appVersion,
      description:
        'Public machine-readable API for OxygenWiFi.id (PT Ekamas Mora Republik Tbk / MoraRepublic) providing residential Stream 75–400 Mbps plans, prepaid apartment/close-area packages, promos, FAQs, Markdown content negotiation, and Streamable HTTP MCP endpoints.',
      contact: {
        name: SITE_CONFIG.contactPersonName,
        url: SITE_CONFIG.whatsappUrl,
      },
    },
    servers: [{ url: baseUrl, description: 'Production' }],
    paths: {
      '/server/cms': {
        get: {
          operationId: 'getPublicCmsCatalog',
          summary: 'Retrieve active WiFi packages, hero slides, promos, FAQs, news, and partner apartments',
          responses: {
            '200': {
              description: 'Active CMS catalog JSON payload',
              content: {
                'application/json': {
                  schema: { type: 'object' },
                },
              },
            },
          },
        },
      },
      '/server/mcp': {
        get: {
          operationId: 'getMcpServerInfo',
          summary: 'Retrieve OxygenWiFi.id MCP server metadata and capabilities',
          responses: {
            '200': {
              description: 'MCP server metadata',
              content: { 'application/json': { schema: { type: 'object' } } },
            },
          },
        },
        post: {
          operationId: 'invokeMcpJsonRpc',
          summary: 'Execute Streamable HTTP JSON-RPC 2.0 MCP requests (initialize, tools/list, tools/call, resources/list)',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['jsonrpc', 'method'],
                  properties: {
                    jsonrpc: { type: 'string', const: '2.0' },
                    id: { type: ['string', 'integer', 'null'] },
                    method: { type: 'string' },
                    params: { type: 'object' },
                  },
                },
              },
            },
          },
          responses: {
            '200': {
              description: 'JSON-RPC 2.0 response',
              content: { 'application/json': { schema: { type: 'object' } } },
            },
          },
        },
      },
      '/server/leads': {
        post: {
          operationId: 'createSubscriptionLead',
          summary: 'Submit a residential or apartment WiFi installation lead',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['full_name', 'whatsapp', 'address'],
                  properties: {
                    full_name: { type: 'string' },
                    whatsapp: { type: 'string' },
                    email: { type: 'string' },
                    address: { type: 'string' },
                    package_name: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            '200': { description: 'Lead recorded' },
          },
        },
      },
      '/server/tickets': {
        post: {
          operationId: 'createSupportTicket',
          summary: 'Submit a customer support inquiry ticket',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'phone', 'message'],
                  properties: {
                    name: { type: 'string' },
                    phone: { type: 'string' },
                    category: { type: 'string' },
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            '200': { description: 'Ticket recorded' },
          },
        },
      },
      '/api/health': {
        get: {
          operationId: 'getBackendHealth',
          summary: 'PocketBase backend health status',
          responses: {
            '200': {
              description: 'Backend healthy',
              content: { 'application/json': { schema: { type: 'object' } } },
            },
          },
        },
      },
    },
  };

  return new NextResponse(JSON.stringify(spec, null, 2), {
    status: 200,
    headers: OPENAPI_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: OPENAPI_HEADERS });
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
