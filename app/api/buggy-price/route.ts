import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// GET /api/buggy-price — INTENTIONAL BUGS (do not fix!):
// 1. Contract violation: openapi.json declares `price` as a number, but this returns a string.
// 2. Logic bug: discountedPrice applies the discount twice (spec/SRS says 10% off 200 = 180).
// Exists so Speclyn's contract checks and defect classification have something real to catch.
export function GET() {
  const basePrice = 200
  const discount = 0.1
  const discountedPrice = basePrice * (1 - discount) * (1 - discount) // BUG: 162 instead of 180

  return NextResponse.json({
    tripId: 'trip-1',
    price: String(basePrice) + '.00', // BUG: string, spec says number
    discountedPrice,
    currency: 'USD',
  })
}
