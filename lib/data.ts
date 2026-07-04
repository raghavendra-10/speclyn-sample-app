// Seed data + auth constants. The API is deliberately stateless (serverless-safe):
// writes are validated and echoed back, reads always serve this seed data,
// so Speclyn's generated tests get deterministic responses on every run.

export interface Trip {
  id: string
  destination: string
  country: string
  days: number
  pricePerDay: number
  totalCost: number
  status: 'planned' | 'booked' | 'completed'
}

export const TRIPS: Trip[] = [
  { id: 'trip-1', destination: 'Kyoto',     country: 'Japan',     days: 7,  pricePerDay: 120, totalCost: 840,  status: 'booked' },
  { id: 'trip-2', destination: 'Lisbon',    country: 'Portugal',  days: 5,  pricePerDay: 90,  totalCost: 450,  status: 'planned' },
  { id: 'trip-3', destination: 'Cusco',     country: 'Peru',      days: 10, pricePerDay: 60,  totalCost: 600,  status: 'completed' },
  { id: 'trip-4', destination: 'Reykjavik', country: 'Iceland',   days: 4,  pricePerDay: 200, totalCost: 800,  status: 'planned' },
]

export const BOOKINGS = [
  { id: 'bk-1', tripId: 'trip-1', traveler: 'Asha Rao',   seats: 2, confirmed: true },
  { id: 'bk-2', tripId: 'trip-3', traveler: 'Leo Martin', seats: 1, confirmed: false },
]

export const DEMO_EMAIL = 'demo@tripvista.com'
export const DEMO_PASSWORD = 'password123'
export const DEMO_TOKEN = 'demo-token-123'
export const DEMO_API_KEY = 'demo-api-key-456'

/** True when the request carries valid bearer-token or API-key auth. */
export function isAuthorized(req: Request): boolean {
  const bearer = req.headers.get('authorization')
  if (bearer === `Bearer ${DEMO_TOKEN}`) return true
  return req.headers.get('x-api-key') === DEMO_API_KEY
}
