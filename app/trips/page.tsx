'use client'

import { useEffect, useState } from 'react'

interface Trip {
  id: string
  destination: string
  country: string
  days: number
  pricePerDay: number
  totalCost: number
  status: string
}

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/trips')
      .then(r => r.json())
      .then((body: { trips: Trip[] }) => setTrips(body.trips))
      .catch(() => setError('Failed to load trips'))
  }, [])

  return (
    <div>
      <h1 data-testid="trips-title" style={{ fontSize: 24, marginBottom: 16 }}>Available Trips</h1>
      {error && <p data-testid="trips-error" style={{ color: '#991b1b' }}>{error}</p>}
      {!trips && !error && <p data-testid="trips-loading" style={{ color: '#475569' }}>Loading trips…</p>}
      {trips && (
        <div data-testid="trips-list" style={{ display: 'grid', gap: 12 }}>
          {trips.map(t => (
            <div key={t.id} data-testid={`trip-${t.id}`}
              style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700 }}>{t.destination}, {t.country}</p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: '#475569' }}>{t.days} days · ${t.pricePerDay}/day</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: 0, fontWeight: 700 }}>${t.totalCost}</p>
                <span style={{ fontSize: 12, padding: '2px 10px', borderRadius: 999, background: t.status === 'booked' ? '#dcfce7' : t.status === 'completed' ? '#e0e7ff' : '#fef9c3' }}>
                  {t.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
