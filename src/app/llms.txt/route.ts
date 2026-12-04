import { NextResponse } from 'next/server';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG, formatBillingCycle, formatIdr } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const cms = await readCmsStore();

  const residential = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'stream')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);

  const apartment = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'apartment_mall')
    .sort((a, b) => (a.billing_cycle === b.billing_cycle ? a.speed_mbps - b.speed_mbps : a.billing_cycle === 'monthly' ? -1 : 1));

  const lines: string[] = [
    '# OxygenWiFi.id',
    '',
    `> Official portal for OxygenWiFi.id (${SITE_CONFIG.legalCorporateName} / ${SITE_CONFIG.parentGroup}) — 100% Fiber Optic (FTTH) True Unlimited WiFi without FUP for Residential Homes and Prepaid Apartments / Close Areas in Indonesia.`,
    '',
    `- Website: ${baseUrl}`,
    `- Legal Entity: ${SITE_CONFIG.entityName}`,
    `- Address: ${SITE_CONFIG.address}`,
    `- Direct WhatsApp Sales & Support: ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}) — ${SITE_CONFIG.whatsappUrl}`,
    '',
    '## Packages & Pricing',
    '',
    '### Residential Perumahan (Stream Unlimited Tanpa FUP)',
    ...residential.map(
      (p) =>
        `- **${p.name}** (${p.speed_mbps} Mbps): ${formatIdr(p.price_idr)}${formatBillingCycle(p.billing_cycle)} — ${p.tagline}`
    ),
    '',
    '### Apartment & Close Area (Sistem Prabayar — Free Install Rp 400.000, Free ONT Rental, Includes PPN 11%, No FUP)',
    ...apartment.map(
      (p) =>
        `- **${p.name}** (${p.speed_mbps} Mbps, ${p.billing_cycle === 'yearly' ? 'Yearly' : 'Monthly'}): ${formatIdr(p.price_idr)}${formatBillingCycle(p.billing_cycle)}`
    ),
    '',
    '## Active Promotions',
    ...cms.promos.map(
      (pr) => `- [${pr.title}](${baseUrl}/promo/${pr.slug}): ${pr.excerpt}`
    ),
    '',
    '## Key Pages',
    `- [Home](${baseUrl}/): Main portal featuring Perumahan Stream, Apartment Prepaid, Oxygen Circle MGM Rp 100.000, and registration flow`,
    `- [About Us (Tentang Kami)](${baseUrl}/tentang-kami): Corporate profile of ${SITE_CONFIG.legalCorporateName} / MoraRepublic & FTTH network commitments`,
    `- [All Packages](${baseUrl}/paket): Complete comparison of Residential Stream & Prepaid Apartment packages`,
    `- [Perumahan Stream Packages](${baseUrl}/paket/stream): Stream 75–400 Mbps plans and Alur Registrasi`,
    `- [Apartment & Close Area Packages](${baseUrl}/paket/apartment-mall): Monthly & Yearly prepaid packages and partner buildings directory`,
    `- [Promo & Oxygen Circle MGM](${baseUrl}/promo): Promo Ajak Tetangga Rp 100.000 and guarantees`,
    `- [Subscribe Online](${baseUrl}/berlangganan): 4-step online registration wizard with direct WhatsApp coordination`,
    `- [Payment Methods Guide (Info Cara Bayar)](${baseUrl}/bantuan/cara-bayar): Official payment channels (Virtual Account, QRIS, E-Wallet, Retail Stores, Auto-Debit) and WhatsApp confirmation`,
    `- [Oxygen.id Business](${baseUrl}/business): Enterprise & SME dedicated fiber solutions`,
    `- [FAQ](${baseUrl}/bantuan/faq): Frequently asked questions on pricing, installation, refund guarantee, and support`,
    `- [Contact Us (Hubungi Kami)](${baseUrl}/bantuan/hubungi-kami): Direct WhatsApp to Yovi Oxygen (${SITE_CONFIG.contactPhoneDisplay}) & support ticket form`,
    `- [Terms & Privacy Policy](${baseUrl}/syarat-ketentuan): Terms of Service, 100% Refund Guarantee (max 14 business days), and UU PDP privacy compliance`,
    `- [News](${baseUrl}/news): Official announcements and product releases`,
    '',
    '## Agent & Discovery Endpoints',
    `- [Sitemap XML](${baseUrl}/sitemap.xml): Static XML sitemap (public/sitemap.xml) of all public pages, packages, promos, and news`,
    `- [Robots & Content Signals](${baseUrl}/robots.txt): Crawl permissions (allow all), Sitemap pointer, and Content-Signal policy`,
    `- [API Catalog (RFC 9727)](${baseUrl}/.well-known/api-catalog): Machine-readable API catalog in application/linkset+json format`,
    `- [OpenAPI & MPP Discovery](${baseUrl}/openapi.json): OpenAPI 3.1.0 specification with x-payment-info MPP metadata`,
    `- [Agent Skills Index (RFC v0.2.0)](${baseUrl}/.well-known/agent-skills/index.json): Verified SKILL.md index with SHA-256 digests`,
    `- [ARD Capability Manifest](${baseUrl}/.well-known/ai-catalog.json): Agentic Resource Discovery catalog`,
    `- [MCP Server Card](${baseUrl}/.well-known/mcp/server-card.json): SEP-1649 MCP discovery document`,
    `- [UCP Profile](${baseUrl}/.well-known/ucp): Universal Commerce Protocol profile`,
    `- [ACP Discovery](${baseUrl}/.well-known/acp.json): Agentic Commerce Protocol discovery metadata`,
    `- [x402 Payment Discovery](${baseUrl}/.well-known/x402): Agent-native HTTP 402 payment discovery`,
    `- [MCP Streamable HTTP Endpoint](${baseUrl}/server/mcp): JSON-RPC 2.0 endpoint exposing OxygenWiFi.id tools and resources`,
    '- Content Negotiation: Send `Accept: text/markdown` to any public page URL to receive a token-efficient Markdown representation.',
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      Vary: 'Accept',
    },
  });
}
