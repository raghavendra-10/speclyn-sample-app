import { NextResponse } from 'next/server'
import { BOOKINGS, isAuthorized } from '../../../lib/data'

export const dynamic = 'force-dynamic'

// GET /api/bookings — protected: Bearer token OR x-api-key
export function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized. Send Authorization: Bearer <token> or x-api-key header.' }, { status: 401 })
  }
  return NextResponse.json({ bookings: BOOKINGS, total: BOOKINGS.length })
}
