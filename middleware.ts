import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const basicAuth = req.headers.get('authorization');

  // Fallback to hardcoded values if Vercel ENV vars are not loaded
  const authUser = process.env.BASIC_AUTH_USER || 'admin';
  const authPass = process.env.BASIC_AUTH_PASSWORD || 'password123';

  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1];
    // Decode base64 header
    const [user, pwd] = atob(authValue).split(':');

    if (user === authUser && pwd === authPass) {
      return NextResponse.next();
    }
  }

  // Intercept request and ask browser for authentication
  return new NextResponse('Auth required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Secure Area"',
    },
  });
}

export const config = {
  // Matches all routes except static assets, favicons, and next internal files
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};