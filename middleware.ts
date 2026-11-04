import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/login') {
    return NextResponse.next()
  }

  if (request.cookies.get('site_auth')?.value === 'authenticated') {
    return NextResponse.next()
  }

  const loginUrl = new URL('/login', request.url)
  return NextResponse.redirect(loginUrl)
}

export const config = {
  matcher: [
    '/((?!api/(?:login|logout)(?:/|$)|_next/static|_next/image|favicon.ico).*)',
  ],
}
