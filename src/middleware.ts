import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const STATIC_EXT_RE = /\.(?:png|jpe?g|gif|svg|webp|ico|css|js|map|json|xml|txt|woff2?)$/i;

const AGENT_DISCOVERY_LINKS = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</llms.txt>; rel="service-doc"; type="text/plain"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
].join(', ');

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/.htaccess') {
    return new NextResponse(null, { status: 404 });
  }

  if (
    request.method !== 'GET' &&
    request.method !== 'HEAD'
  ) {
    return NextResponse.next();
  }

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/server') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_') ||
    pathname.startsWith('/.well-known') ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/llms.txt' ||
    pathname === '/openapi.json' ||
    STATIC_EXT_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const accept = (request.headers.get('accept') || '').toLowerCase();
  const wantsMarkdown =
    accept.includes('text/markdown') && !accept.includes('text/markdown;q=0');

  if (wantsMarkdown) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-md-path', pathname);
    const url = request.nextUrl.clone();
    url.pathname = '/server/markdown';
    url.searchParams.set('path', pathname);
    const mdResponse = NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders,
      },
    });
    mdResponse.headers.append('Link', AGENT_DISCOVERY_LINKS);
    return mdResponse;
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  response.headers.append('Link', AGENT_DISCOVERY_LINKS);
  const currentVary = response.headers.get('Vary');
  if (!currentVary) {
    response.headers.set('Vary', 'Accept');
  } else if (!currentVary.toLowerCase().includes('accept')) {
    response.headers.set('Vary', `${currentVary}, Accept`);
  }
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|images/|server/|api/|_/|\\.well-known/|robots\\.txt|sitemap\\.xml|llms\\.txt|openapi\\.json|favicon\\.ico|icon\\.png).*)',
  ],
};
