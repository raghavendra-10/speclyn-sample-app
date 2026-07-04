import { NextResponse } from 'next/server'
import { TRIPS } from '../../../lib/data'

export const dynamic = 'force-dynamic'

// GET /api/trips — list all trips
export function GET() {
  return NextResponse.json({ trips: TRIPS, total: TRIPS.length })
}

// POST /api/trips — create a trip (validated + echoed; not persisted, by design)
export async function POST(req: Request) {
  let body: { destination?: unknown; country?: unknown; days?: unknown; pricePerDay?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const errors: string[] = []
  if (typeof body.destination !== 'string' || body.destination.length < 2) errors.push('destination must be a string of at least 2 characters')
  if (typeof body.country !== 'string' || body.country.length < 2) errors.push('country must be a string of at least 2 characters')
  if (typeof body.days !== 'number' || body.days < 1 || body.days > 90) errors.push('days must be a number between 1 and 90')
  if (typeof body.pricePerDay !== 'number' || body.pricePerDay <= 0) errors.push('pricePerDay must be a positive number')
  if (errors.length > 0) return NextResponse.json({ error: 'Validation failed', details: errors }, { status: 400 })

  const days = body.days as number
  const pricePerDay = body.pricePerDay as number
  return NextResponse.json({
    id: `trip-${Date.now()}`,
    destination: body.destination,
    country: body.country,
    days,
    pricePerDay,
    totalCost: days * pricePerDay,
    status: 'planned',
  }, { status: 201 })
}
