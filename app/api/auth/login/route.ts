import { NextResponse } from 'next/server'
import { DEMO_EMAIL, DEMO_PASSWORD, DEMO_TOKEN } from '../../../../lib/data'

export const dynamic = 'force-dynamic'

// POST /api/auth/login — fixed demo credentials
export async function POST(req: Request) {
  let body: { email?: unknown; password?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (typeof body.email !== 'string' || typeof body.password !== 'string') {
    return NextResponse.json({ error: 'email and password are required' }, { status: 400 })
  }

  if (body.email !== DEMO_EMAIL || body.password !== DEMO_PASSWORD) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  return NextResponse.json({ token: DEMO_TOKEN, expiresIn: 3600, user: { email: DEMO_EMAIL, name: 'Demo Traveler' } })
}
