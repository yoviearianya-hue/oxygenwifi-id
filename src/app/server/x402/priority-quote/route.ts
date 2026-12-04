import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/security';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const BASE_USDC_ASSET = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

function buildPaymentRequiredPayload(resourceUrl: string) {
  const payTo =
    process.env.X402_PAY_TO_ADDRESS || '0x000000000000000000000000000000000000dEaD';
  const facilitator = process.env.X402_FACILITATOR_URL || 'https://x402.org/facilitator';

  return {
    x402Version: 2,
    error: 'Payment Required: attach a valid x402 PAYMENT-SIGNATURE header to retrieve a dedicated enterprise SLA quote.',
    resource: {
      url: resourceUrl,
      description: 'OxygenWiFi.id Enterprise Fiber Priority SLA Quote (metered x402 endpoint)',
      mimeType: 'application/json',
    },
    facilitator,
    accepts: [
      {
        scheme: 'exact',
        network: 'eip155:8453',
        amount: '10000',
        asset: BASE_USDC_ASSET,
        payTo,
        maxTimeoutSeconds: 60,
        extra: {
          name: 'USD Coin',
          version: '2',
        },
      },
    ],
  };
}

export async function GET(request: Request) {
  const rate = checkRateLimit(`x402_get:${getClientIp(request)}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      {
        status: 429,
        headers: {
          'Retry-After': String(rate.retryAfterSec),
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const resourceUrl = `${baseUrl}/server/x402/priority-quote`;
  const paymentSig =
    request.headers.get('payment-signature') || request.headers.get('x-payment');

  const requirements = buildPaymentRequiredPayload(resourceUrl);
  const encodedRequirements = Buffer.from(JSON.stringify(requirements), 'utf8').toString('base64');

  if (!paymentSig) {
    return new NextResponse(JSON.stringify(requirements, null, 2), {
      status: 402,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'PAYMENT-REQUIRED': encodedRequirements,
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Expose-Headers': 'PAYMENT-REQUIRED, PAYMENT-RESPONSE',
      },
    });
  }

  // Note: Live settlement verification requires a configured facilitator + live X402_PAY_TO_ADDRESS wallet.
  return new NextResponse(
    JSON.stringify(
      {
        error: 'Payment signature could not be settled on facilitator; please verify signature payload.',
        x402Version: 2,
        accepts: requirements.accepts,
      },
      null,
      2
    ),
    {
      status: 402,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'PAYMENT-REQUIRED': encodedRequirements,
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Expose-Headers': 'PAYMENT-REQUIRED, PAYMENT-RESPONSE',
      },
    }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, PAYMENT-SIGNATURE, X-PAYMENT',
      'Access-Control-Expose-Headers': 'PAYMENT-REQUIRED, PAYMENT-RESPONSE',
    },
  });
}
