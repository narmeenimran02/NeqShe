import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  let body: { password?: unknown }

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  const expectedPassword = process.env.BASIC_AUTH_PASSWORD ?? 'password123'

  if (
    typeof body.password !== 'string' ||
    body.password !== expectedPassword
  ) {
    return NextResponse.json({ success: false }, { status: 401 })
  }

  const response = NextResponse.json({ success: true })
  response.cookies.set('site_auth', 'authenticated', {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  })

  return response
}
