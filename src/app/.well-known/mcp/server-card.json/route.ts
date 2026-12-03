import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const mcpEndpoint = `${baseUrl}/server/mcp`;

  const card = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: '2025-06-18',
    name: 'oxygenwifi-id-mcp',
    title: 'OxygenWiFi.id Broadband & Customer Support MCP Server',
    description:
      'Official MCP Server Card for OxygenWiFi.id (PT Ekamas Mora Republik Tbk / MoraRepublic). Provides real-time access to Perumahan Stream 75–400 Mbps plans, Prepaid Apartment & Close Area packages, Oxygen Circle MGM promos, FAQs, official payment methods guide, and direct WhatsApp Yovi Oxygen links.',
    serverInfo: {
      name: 'oxygenwifi-id-mcp',
      title: 'OxygenWiFi.id Agent MCP Server',
      version: SITE_CONFIG.appVersion,
    },
    documentationUrl: `${baseUrl}/llms.txt`,
    iconUrl: `${baseUrl}/images/logo-oxygen.png`,
    endpoint: mcpEndpoint,
    url: mcpEndpoint,
    transport: {
      type: 'streamable-http',
      endpoint: mcpEndpoint,
      url: mcpEndpoint,
    },
    authentication: {
      required: false,
    },
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
      prompts: {
        listChanged: false,
      },
    },
    tools: [
      {
        name: 'list_wifi_packages',
        description:
          'List active OxygenWiFi.id residential (Stream 75–400) and apartment/close-area prepaid (monthly & yearly) packages with pricing in IDR.',
        inputSchema: {
          type: 'object',
          properties: {
            segment: {
              type: 'string',
              enum: ['all', 'rumah', 'apartemen'],
              description: 'Filter by segment: rumah (residential) or apartemen (apartment / close area).',
            },
            billing_cycle: {
              type: 'string',
              enum: ['all', 'monthly', 'yearly'],
              description: 'Filter by billing cycle: monthly or yearly.',
            },
          },
        },
      },
      {
        name: 'get_promos_and_faqs',
        description:
          'Retrieve active promotions (including Promo Ajak Tetangga Oxygen Circle Rp 100.000) and frequently asked questions.',
        inputSchema: {
          type: 'object',
          properties: {
            topic: {
              type: 'string',
              description: 'Optional FAQ topic filter.',
            },
          },
        },
      },
      {
        name: 'get_payment_methods',
        description:
          'List official OxygenWiFi.id payment channels (Virtual Account banks, QRIS, E-Wallet, retail stores, Auto-Debit) and WhatsApp confirmation contact.',
        inputSchema: {
          type: 'object',
          properties: {
            channel: {
              type: 'string',
              enum: ['all', 'va', 'ewallet', 'ritel', 'transfer'],
              description: 'Optional payment channel category filter.',
            },
          },
        },
      },
      {
        name: 'get_whatsapp_contact_url',
        description:
          'Generate direct official WhatsApp consultation and installation link to Yovi Oxygen (0817 9088 885).',
        inputSchema: {
          type: 'object',
          properties: {
            package_name: {
              type: 'string',
              description: 'Optional selected package name.',
            },
            location: {
              type: 'string',
              description: 'Optional address or apartment building name.',
            },
          },
        },
      },
    ],
    resources: [
      {
        uri: `${baseUrl}/llms.txt`,
        name: 'OxygenWiFi.id LLMs Guide',
        mimeType: 'text/plain',
      },
      {
        uri: `${baseUrl}/server/cms`,
        name: 'OxygenWiFi.id CMS Catalog JSON',
        mimeType: 'application/json',
      },
    ],
  };

  return NextResponse.json(card, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
    },
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
    },
  });
}
