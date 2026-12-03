import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const body = [
    '# OxygenWiFi.id Crawl Policy & Content Signals',
    'User-Agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    'Allow: /',
    'Allow: /llms.txt',
    'Allow: /openapi.json',
    'Allow: /.well-known/',
    'Disallow: /admin',
    'Disallow: /_/',
    'Disallow: /api/',
    'Disallow: /server/',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    `Agentmap: ${baseUrl}/.well-known/ai-catalog.json`,
    '',
  ].join('\n');

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
