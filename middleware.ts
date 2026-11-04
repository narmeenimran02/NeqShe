import { NextRequest, NextResponse } from 'next/server'

const username = process.env.BASIC_AUTH_USER ?? 'admin'
const password = process.env.BASIC_AUTH_PASSWORD ?? 'password123'

export function middleware(request: NextRequest) {
  const authorization = request.headers.get('authorization')
  const [scheme, encodedCredentials] = authorization?.split(/\s+/, 2) ?? []

  if (scheme?.toLowerCase() === 'basic' && encodedCredentials) {
    try {
      const credentials = atob(encodedCredentials)
      const separator = credentials.indexOf(':')

      if (
        separator !== -1 &&
        credentials.slice(0, separator) === username &&
        credentials.slice(separator + 1) === password
      ) {
        return NextResponse.next()
      }
    } catch {
      // Malformed Base64 is treated as invalid credentials.
    }
  }

  return new NextResponse('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Secure Area"',
    },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
