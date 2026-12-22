import { NextResponse } from 'next/server';
import { readCmsStore } from '@/lib/cms-store';
import { checkRateLimit, getClientIp } from '@/lib/security';
import { PROMO_NATARU_META, PROMO_NATARU_PACKAGES } from '@/data/promoNataru';
import { SITE_CONFIG, buildWhatsAppUrl, formatBillingCycle, formatIdr } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

function mdHeaders() {
  return {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Cache-Control': 'public, max-age=60, s-maxage=120',
    Vary: 'Accept',
    'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
    Link: '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", </openapi.json>; rel="service-desc"; type="application/openapi+json", </llms.txt>; rel="service-doc"; type="text/plain", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
  };
}

export async function GET(request: Request) {
  const rate = checkRateLimit(`markdown_get:${getClientIp(request)}`, 120, 60_000);
  if (!rate.allowed) {
    return new NextResponse('Rate limit exceeded', {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSec) },
    });
  }

  const parsedUrl = new URL(request.url);
  const headerPath = request.headers.get('x-md-path') || '';
  const queryPath = parsedUrl.searchParams.get('path') || '';
  const fallbackUrlPath =
    parsedUrl.pathname && parsedUrl.pathname !== '/server/markdown' ? parsedUrl.pathname : '/';
  const rawPath = (headerPath || queryPath || fallbackUrlPath).trim().slice(0, 200);
  if (rawPath.includes('..') || rawPath.includes('\\') || rawPath.includes('\0')) {
    return new NextResponse('Bad Request', { status: 400 });
  }
  const cleanPath =
    rawPath === '' || rawPath === '/index.md' || !rawPath.startsWith('/')
      ? '/'
      : rawPath.replace(/\.md$/i, '');
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const cms = await readCmsStore();

  const residential = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'stream')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);

  const aptMonthly = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'apartment_mall' && p.billing_cycle === 'monthly')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);

  const aptYearly = cms.packages
    .filter((p) => p.status === 'active' && p.category === 'apartment_mall' && p.billing_cycle === 'yearly')
    .sort((a, b) => a.speed_mbps - b.speed_mbps);

  if (cleanPath.startsWith('/promo/')) {
    const slug = cleanPath.replace(/^\/promo\//, '');
    const normalized = slug === 'mgm-july-2026' ? 'oxygen-circle-mgm' : slug;
    const promo = cms.promos.find((p) => p.slug === normalized || p.slug === slug);
    if (promo) {
      const canonicalPromoUrl =
        promo.slug === 'promo-nataru-2026-oxylite'
          ? `${baseUrl}/promo-nataru-2026`
          : `${baseUrl}/promo/${promo.slug}`;
      const md = [
        `# ${promo.title}`,
        '',
        `> ${promo.excerpt}`,
        '',
        `- Canonical URL: ${canonicalPromoUrl}`,
        `- Direct WhatsApp: [${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})](${SITE_CONFIG.whatsappUrl})`,
        '',
        '## Steps',
        ...promo.claim_steps.map((s, i) => `${i + 1}. ${s}`),
        '',
      ].join('\n');
      return new NextResponse(md, { status: 200, headers: mdHeaders() });
    }
  }

  if (cleanPath.startsWith('/news/')) {
    const slug = cleanPath.replace(/^\/news\//, '');
    const article = cms.news.find((n) => n.slug === slug);
    if (article) {
      const md = [
        `# ${article.title}`,
        '',
        `- Published: ${article.published_at}`,
        `- Author: ${article.author}`,
        `- Category: ${article.category}`,
        `- Canonical URL: ${baseUrl}/news/${article.slug}`,
        '',
        article.excerpt,
        '',
        ...article.content_paragraphs.map((p) => `${p}\n`),
        `Contact Sales & Support: [${SITE_CONFIG.contactPersonName} via WhatsApp](${SITE_CONFIG.whatsappUrl})`,
      ].join('\n');
      return new NextResponse(md, { status: 200, headers: mdHeaders() });
    }
  }

  if (cleanPath === '/faq-pemasangan' || cleanPath === '/bantuan/faq') {
    const md = [
      '# Frequently Asked Questions (FAQ) — OxygenWiFi.id',
      '',
      `> Canonical URL: ${baseUrl}/faq-pemasangan`,
      '',
      ...cms.faqs.flatMap((f) => [`## ${f.question}`, `**Topic:** ${f.topic}`, '', f.answer, '']),
      `Direct WhatsApp Support: [${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})](${SITE_CONFIG.whatsappUrl})`,
    ].join('\n');
    return new NextResponse(md, { status: 200, headers: mdHeaders() });
  }

  if (cleanPath === '/tentang-kami' || cleanPath === '/about') {
    const md = [
      '# Tentang Kami (About Us) — OxygenWiFi.id',
      '',
      `**${SITE_CONFIG.brandName}** adalah layanan internet broadband 100% Fiber Optic (FTTH) True Unlimited tanpa FUP yang dioperasikan oleh **${SITE_CONFIG.legalCorporateName} (${SITE_CONFIG.parentGroup})**.`,
      '',
      `- Head Office: ${SITE_CONFIG.address}`,
      `- Direct WhatsApp Contact: [${SITE_CONFIG.contactPersonName} — ${SITE_CONFIG.contactPhoneDisplay}](${SITE_CONFIG.whatsappUrl})`,
      `- Terms & Privacy: [Syarat & Ketentuan](${baseUrl}/syarat-ketentuan)`,
      '',
      '## Key Commitments',
      '- 100% Fiber Optic (FTTH) unlimited without quota/FUP limits',
      '- Transparent pricing across Perumahan (Stream 75–400 Mbps) & Apartemen/Close Area Prabayar (Monthly & Yearly)',
      '- 100% Refund Guarantee within max 14 business days if installation cannot proceed',
      '- Promo Ajak Tetangga – Oxygen Circle Rp 100.000 bill discount per referral',
    ].join('\n');
    return new NextResponse(md, { status: 200, headers: mdHeaders() });
  }

  if (cleanPath === '/syarat-ketentuan' || cleanPath === '/terms' || cleanPath === '/privacy' || cleanPath === '/kebijakan-privasi') {
    const md = [
      '# Syarat & Ketentuan Layanan serta Kebijakan Privasi — OxygenWiFi.id',
      '',
      `- Legal Entity: ${SITE_CONFIG.entityName}`,
      `- Office: ${SITE_CONFIG.address}`,
      `- Contact: [${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})](${SITE_CONFIG.whatsappUrl})`,
      '',
      '## Ringkasan Ketentuan & Privasi',
      '1. Layanan 100% Fiber Optic Unlimited Tanpa FUP untuk Perumahan (`Stream 75–400 Mbps`) dan Apartemen / Close Area Sistem Prabayar (`75–200 Mbps` Bulanan & Yearly).',
      '2. Paket Apartemen & Close Area sudah termasuk gratis Biaya Instalasi (normal Rp 400.000), Sewa ONT WiFi, dan PPN 11% dengan harga tetap tidak berubah.',
      '3. Jaminan Pengembalian Dana 100% tanpa potongan maksimal 14 hari kerja apabila instalasi tidak dapat dilaksanakan.',
      '4. Perlindungan data pribadi pelanggan mematuhi Undang-Undang Perlindungan Data Pribadi (UU PDP) Republik Indonesia.',
    ].join('\n');
    return new NextResponse(md, { status: 200, headers: mdHeaders() });
  }

  // Default / Homepage / Packages Markdown overview
  const md = [
    '# OxygenWiFi.id — WiFi Rumah Super Cepat & Apartemen Prabayar Unlimited',
    '',
    `> Powered by **${SITE_CONFIG.parentGroup}** (**${SITE_CONFIG.legalCorporateName}**) • 100% Fiber Optic (FTTH) True Unlimited Tanpa FUP`,
    '',
    `- Website: ${baseUrl}`,
    `- Requested Path: ${baseUrl}${cleanPath}`,
    `- Direct WhatsApp Contact: [${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})](${buildWhatsAppUrl('Halo Yovi Oxygen, saya ingin daftar paket WiFi OxygenWiFi.id.')})`,
    `- About: ${baseUrl}/tentang-kami | Contact: ${baseUrl}/bantuan/hubungi-kami | Legal/Terms: ${baseUrl}/syarat-ketentuan`,
    '',
    '## Promo Nataru 2026 Oxylite (Khusus Area Pulau Jawa — All-In PPN, Harga Flat, Gratis Pasang & ONT)',
    '| Paket | Kecepatan | Harga / Bulan |',
    '| --- | --- | --- |',
    ...PROMO_NATARU_PACKAGES.map(
      (p) => `| ${p.name}${p.badge ? ` (${p.badge})` : ''} | ${p.speedMbps} Mbps | ${formatIdr(p.priceAllInIdr)}/bulan |`
    ),
    '',
    '## Paket Perumahan (Stream Unlimited Tanpa FUP)',
    '| Paket | Kecepatan | Harga / Bulan |',
    '| --- | --- | --- |',
    ...residential.map(
      (p) => `| ${p.name} | Up to ${p.speed_mbps} Mbps | ${formatIdr(p.price_idr)}${formatBillingCycle(p.billing_cycle)} |`
    ),
    '',
    '## Paket Apartemen & Close Area — Sistem Prabayar (Bebas FUP, Gratis Instalasi Rp 400rb, Sewa ONT, PPN 11%)',
    '### Bulanan (/bulan)',
    '| Paket | Kecepatan | Harga / Bulan |',
    '| --- | --- | --- |',
    ...aptMonthly.map(
      (p) => `| ${p.name} | Up to ${p.speed_mbps} Mbps | ${formatIdr(p.price_idr)}${formatBillingCycle(p.billing_cycle)} |`
    ),
    '',
    '### Yearly (/tahun)',
    '| Paket | Kecepatan | Harga / Tahun |',
    '| --- | --- | --- |',
    ...aptYearly.map(
      (p) => `| ${p.name} | Up to ${p.speed_mbps} Mbps | ${formatIdr(p.price_idr)}${formatBillingCycle(p.billing_cycle)} |`
    ),
    '',
    '## Promo Ajak Tetangga — Oxygen Circle (MGM)',
    'Dapatkan **Potongan Tagihan Rp 100.000** dalam 4 langkah mudah: akses Oxygen Circle via WhatsApp Yovi Oxygen (`0817 9088 885`), isi data teman, unggah bukti chat WhatsApp/SMS, dan kirim referral.',
    '',
    '## Alur Registrasi & Jaminan 100%',
    '1. Registrasi -> 2. ID Pelanggan Diterbitkan -> 3. Pembayaran Resmi -> 4. Pemasangan & Aktivasi.',
    'Jaminan Pengembalian Dana **100% tanpa potongan**, maksimal **14 hari kerja** jika pemasangan tidak dapat dilakukan.',
    '',
    '## Navigation & Agent Resources',
    `- [Tentang Kami / About](${baseUrl}/tentang-kami)`,
    `- [Semua Paket & Harga](${baseUrl}/paket)`,
    `- [Promo Nataru 2026 Oxylite (${PROMO_NATARU_META.regionNotice})](${baseUrl}/promo-nataru-2026)`,
    `- [Paket Perumahan Stream](${baseUrl}/paket/stream)`,
    `- [Apartemen Prabayar Tanpa Kontrak](${baseUrl}/apartemen-prabayar)`,
    `- [Paket Apartemen & Close Area](${baseUrl}/paket/apartment-mall)`,
    `- [Kalkulator WiFi](${baseUrl}/kalkulator-wifi)`,
    `- [Promo & Oxygen Circle](${baseUrl}/promo)`,
    `- [Hot News & Panduan WiFi](${baseUrl}/hot-news)`,
    `- [Berlangganan Online](${baseUrl}/berlangganan)`,
    `- [Info Cara Bayar](${baseUrl}/bantuan/cara-bayar)`,
    `- [FAQ Pemasangan](${baseUrl}/faq-pemasangan)`,
    `- [Hubungi Kami / Contact](${baseUrl}/bantuan/hubungi-kami)`,
    `- [Syarat & Ketentuan / Terms](${baseUrl}/syarat-ketentuan)`,
    `- [llms.txt](${baseUrl}/llms.txt) | [API Catalog](${baseUrl}/.well-known/api-catalog) | [OpenAPI/MPP](${baseUrl}/openapi.json) | [Agent Skills](${baseUrl}/.well-known/agent-skills/index.json) | [ARD](${baseUrl}/.well-known/ai-catalog.json) | [MCP](${baseUrl}/.well-known/mcp/server-card.json) | [UCP](${baseUrl}/.well-known/ucp) | [ACP](${baseUrl}/.well-known/acp.json) | [x402](${baseUrl}/.well-known/x402)`,
    '',
  ].join('\n');

  return new NextResponse(md, { status: 200, headers: mdHeaders() });
}
