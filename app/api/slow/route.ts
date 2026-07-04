import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/slow — responds after ~2.5s. Exists for performance/k6 testing.
export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 2500))
  return NextResponse.json({ message: 'Finally! This endpoint always takes ~2.5 seconds.', delayMs: 2500 })
}
