import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const STATIC_EXT_RE = /\.(?:png|jpe?g|gif|svg|webp|ico|css|js|map|json|xml|txt|woff2?)$/i;

const BLOCKED_METHODS = new Set(['TRACE', 'TRACK', 'CONNECT']);

// Blokir path sensitif & pola scan kerentanan umum (WordPress, PHP, backup, DB, config)
const BLOCKED_PATH_PREFIXES = [
  '/wp-admin',
  '/wp-login',
  '/wp-content',
  '/wp-includes',
  '/xmlrpc.php',
  '/phpmyadmin',
  '/pma',
  '/adminer',
  '/cgi-bin',
  '/vendor/phpunit',
  '/actuator',
  '/server-status',
  '/server-info',
  '/telescope',
  '/debug',
];

const BLOCKED_EXACT_PATHS = new Set([
  '/dockerfile',
  '/package.json',
  '/package-lock.json',
  '/yarn.lock',
  '/pnpm-lock.yaml',
  '/tsconfig.json',
  '/postcss.config.mjs',
  '/next.config.ts',
  '/next.config.js',
  '/next.config.mjs',
  '/vercel.json',
  '/middleware.ts',
  '/readme.md',
  '/composer.json',
  '/composer.lock',
  '/web.config',
]);

const BLOCKED_EXT_RE =
  /\.(?:php[0-9]?|phtml|phar|asp|aspx|ashx|jsp|jspx|cgi|pl|py|rb|sh|bash|bat|cmd|ps1|exe|dll|sql|sqlite3?|db|bak|backup|old|orig|save|swp|swo|tmp|ini|conf|cfg|log|pem|key|crt|p12|pfx|env|yml|yaml|dist|tar|gz|tgz|zip|rar|7z)$/i;

const TRAVERSAL_RE = /(?:\.\.|%2e%2e|%252e|%00|\\|%5c)/i;

const INJECTION_RE =
  /(?:<\s*script\b|javascript:|vbscript:|\bunion\b[\s+/%*]+(?:all[\s+/%*]+)?\bselect\b|\binformation_schema\b|\bsleep\s*\(|\bbenchmark\s*\(|\bwaitfor\s+delay\b|\/etc\/passwd|\bcmd\.exe\b|\$\{jndi:)/i;

const AGENT_DISCOVERY_LINKS = [
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</llms.txt>; rel="service-doc"; type="text/plain"',
  '</.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"',
].join(', ');

function isBlockedDotfile(pathname: string): boolean {
  if (pathname === '/.well-known' || pathname.startsWith('/.well-known/')) {
    return false;
  }
  const segments = pathname.split('/').filter(Boolean);
  return segments.some((seg) => seg.startsWith('.'));
}

function isBlockedProbePath(pathname: string): boolean {
  const lower = pathname.toLowerCase();

  if (lower.startsWith('/_/') || lower.startsWith('/api/')) {
    return false;
  }

  if (isBlockedDotfile(lower)) {
    return true;
  }

  if (BLOCKED_EXACT_PATHS.has(lower)) {
    return true;
  }

  if (lower.startsWith('/docker-compose') || lower.startsWith('/data/')) {
    return true;
  }

  for (const prefix of BLOCKED_PATH_PREFIXES) {
    if (lower === prefix || lower.startsWith(`${prefix}/`)) {
      return true;
    }
  }

  if (BLOCKED_EXT_RE.test(lower)) {
    return true;
  }

  return false;
}

function safeDecode(input: string): string {
  try {
    return decodeURIComponent(input);
  } catch {
    return input;
  }
}

function createSanitizedRequestHeaders(request: NextRequest, pathname?: string): Headers {
  const headers = new Headers(request.headers);
  // Cegah spoofing header internal dari klien eksternal
  headers.delete('x-md-path');
  headers.delete('x-pathname');
  headers.delete('x-middleware-subrequest');
  if (pathname !== undefined) {
    headers.set('x-pathname', pathname);
  }
  return headers;
}

export function middleware(request: NextRequest) {
  const method = request.method.toUpperCase();
  if (BLOCKED_METHODS.has(method)) {
    return new NextResponse(null, { status: 405 });
  }

  const { pathname, search } = request.nextUrl;
  const rawPathAndQuery = `${request.nextUrl.pathname}${search}`;

  if (TRAVERSAL_RE.test(rawPathAndQuery) || TRAVERSAL_RE.test(request.url)) {
    return new NextResponse(null, { status: 400 });
  }

  if (isBlockedProbePath(pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  if (search) {
    const decodedSearch = safeDecode(search);
    if (INJECTION_RE.test(search) || INJECTION_RE.test(decodedSearch)) {
      return new NextResponse(null, { status: 403 });
    }
  }

  // Redirect URL heuristik keliru dari teks harga (mis. /bln, /bln*, /bln)) secara permanen ke /paket
  const decodedPath = safeDecode(pathname);
  const phantomBlnPaths = new Set(['/bln', '/bln*', '/bln)', '/bln,', '/bln.']);
  if (phantomBlnPaths.has(pathname) || phantomBlnPaths.has(decodedPath)) {
    const forwardedHost = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '').split(',')[0].trim();
    const rawProto = request.headers.get('x-forwarded-proto') ?? request.nextUrl.protocol.replace(':', '');
    const forwardedProto = (rawProto.split(',')[0].trim() || 'https');
    const destUrl = forwardedHost
      ? new URL('/paket', `${forwardedProto}://${forwardedHost}`)
      : new URL('/paket', request.url);
    const redirectResponse = NextResponse.redirect(destUrl, 308);
    redirectResponse.headers.set('X-Robots-Tag', 'noindex, follow');
    return redirectResponse;
  }

  // Izinkan bypass markdown-negotiation untuk route API, PocketBase, discovery, dan aset statis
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
    return NextResponse.next({
      request: {
        headers: createSanitizedRequestHeaders(request),
      },
    });
  }

  if (method !== 'GET' && method !== 'HEAD') {
    return NextResponse.next({
      request: {
        headers: createSanitizedRequestHeaders(request, pathname),
      },
    });
  }

  const accept = (request.headers.get('accept') || '').toLowerCase();
  const wantsMarkdown =
    accept.includes('text/markdown') && !accept.includes('text/markdown;q=0');

  if (wantsMarkdown && !pathname.startsWith('/admin')) {
    const requestHeaders = createSanitizedRequestHeaders(request, pathname);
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

  const response = NextResponse.next({
    request: {
      headers: createSanitizedRequestHeaders(request, pathname),
    },
  });
  // Izinkan back/forward cache (bfcache) pada halaman publik tanpa menyimpan stale cache
  if (!pathname.startsWith('/admin')) {
    response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  }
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
    '/((?!_next/static|_next/image|images/|robots\\.txt|sitemap\\.xml|favicon\\.ico|icon\\.png|google[a-z0-9]+\\.html).*)',
  ],
};
