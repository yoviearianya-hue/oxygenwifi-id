import { SITE_CONFIG } from './site-config';

export const OPENAPI_HEADERS = {
  'Content-Type': 'application/openapi+json; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export function buildOpenApiSpec() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  return {
    openapi: '3.1.0',
    info: {
      title: 'OxygenWiFi.id Public Catalog, Commerce & Agent API',
      version: SITE_CONFIG.appVersion,
      description:
        'Machine-readable OpenAPI 3.1.0 specification for OxygenWiFi.id (PT Ekamas Mora Republik Tbk / MoraRepublic) covering residential Stream 75–400 Mbps plans, prepaid apartment/close-area packages, MCP, ACP checkout sessions, MPP payment discovery, and x402 enterprise quotes.',
      contact: {
        name: SITE_CONFIG.contactPersonName,
        url: SITE_CONFIG.whatsappUrl,
      },
    },
    'x-service-info': {
      categories: ['telecommunications', 'broadband', 'isp', 'commerce'],
      provider: SITE_CONFIG.entityName,
      documentationUrl: `${baseUrl}/llms.txt`,
      supportUrl: SITE_CONFIG.whatsappUrl,
    },
    servers: [{ url: baseUrl, description: 'Production' }],
    paths: {
      '/server/cms': {
        get: {
          operationId: 'getPublicCmsCatalog',
          summary:
            'Retrieve active WiFi packages, hero slides, promos, FAQs, news, and partner apartments',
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
          summary:
            'Execute Streamable HTTP JSON-RPC 2.0 MCP requests (initialize, tools/list, tools/call, resources/list)',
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
      '/server/acp/checkout_sessions': {
        post: {
          operationId: 'createAcpCheckoutSession',
          summary:
            'Create an Agentic Commerce Protocol (ACP) subscription checkout session for an OxygenWiFi.id residential or prepaid apartment plan',
          'x-payment-info': {
            intent: 'charge',
            method: 'card',
            amount: '185000',
            currency: 'IDR',
            description:
              'Starting monthly subscription rate for OxygenWiFi.id Stream 75 Mbps (perumahan) or prepaid apartment plans.',
          },
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    package_id: { type: 'string' },
                    customer_name: { type: 'string' },
                    whatsapp: { type: 'string' },
                    address: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            '200': {
              description: 'Checkout session summary and official payment confirmation details',
              content: { 'application/json': { schema: { type: 'object' } } },
            },
          },
        },
      },
      '/server/x402/priority-quote': {
        get: {
          operationId: 'getEnterprisePriorityQuote',
          summary:
            'x402-protected metered enterprise fiber SLA & dedicated bandwidth quote endpoint',
          'x-payment-info': {
            intent: 'charge',
            method: 'tempo',
            amount: '0.01',
            currency: 'USD',
            description:
              'Pay-per-request metered SLA enterprise fiber quote via x402 / MPP HTTP payment.',
          },
          responses: {
            '402': {
              description: 'Payment Required — returns x402 PAYMENT-REQUIRED header and JSON requirements',
              content: { 'application/json': { schema: { type: 'object' } } },
            },
            '200': {
              description: 'Paid priority enterprise fiber SLA quote',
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
}
