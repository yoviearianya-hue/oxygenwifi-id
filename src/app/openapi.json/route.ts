import { NextResponse } from 'next/server';
import { OPENAPI_HEADERS, buildOpenApiSpec } from '@/lib/openapi-spec';

export const dynamic = 'force-dynamic';

export async function GET() {
  return new NextResponse(JSON.stringify(buildOpenApiSpec(), null, 2), {
    status: 200,
    headers: OPENAPI_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, { status: 200, headers: OPENAPI_HEADERS });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: OPENAPI_HEADERS });
}
