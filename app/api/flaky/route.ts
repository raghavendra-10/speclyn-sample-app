import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/flaky — INTENTIONALLY FLAKY: fails ~30% of the time.
// Exists so Speclyn's flakiness tracker and retry/healing behavior can be observed.
export function GET() {
  if (Math.random() < 0.3) {
    return NextResponse.json({ error: 'Transient upstream error, please retry' }, { status: 500 })
  }
  return NextResponse.json({ message: 'You got lucky this time', reliability: '70%' })
}
