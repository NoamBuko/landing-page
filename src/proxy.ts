import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Next.js 16: middleware is now "proxy". This runs only on the bare "/" (see
// matcher) and sends every visitor to the Hebrew site. Many Israelis browse
// with an English-language browser, so Accept-Language isn't used; English
// stays one tap away via the language toggle, and /en is served directly.
const DEFAULT_LOCALE = 'he';

export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL(`/${DEFAULT_LOCALE}`, request.url));
}

export const config = {
  matcher: '/',
};
