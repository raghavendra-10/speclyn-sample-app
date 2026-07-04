import { NextResponse } from 'next/server'
import { TRIPS } from '../../../../lib/data'

export const dynamic = 'force-dynamic'

// GET /api/trips/:id
export function GET(_req: Request, { params }: { params: { id: string } }) {
  const trip = TRIPS.find(t => t.id === params.id)
  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 })
  return NextResponse.json(trip)
}

// PUT /api/trips/:id — update (echoed; not persisted, by design)
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const trip = TRIPS.find(t => t.id === params.id)
  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 })

  let body: { status?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (body.status !== undefined && !['planned', 'booked', 'completed'].includes(body.status as string)) {
    return NextResponse.json({ error: 'status must be planned, booked, or completed' }, { status: 400 })
  }

  return NextResponse.json({ ...trip, ...(typeof body.status === 'string' ? { status: body.status } : {}) })
}

// DELETE /api/trips/:id
export function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const trip = TRIPS.find(t => t.id === params.id)
  if (!trip) return NextResponse.json({ error: 'Trip not found' }, { status: 404 })
  return new NextResponse(null, { status: 204 })
}
