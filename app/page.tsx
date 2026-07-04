export default function HomePage() {
  return (
    <div>
      <h1 data-testid="home-title" style={{ fontSize: 32, marginBottom: 8 }}>Plan your next adventure</h1>
      <p style={{ color: '#475569', marginBottom: 24 }}>
        TripVista is a tiny demo travel planner. Browse trips, log in, and manage bookings — built to be tested by Speclyn.
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <a href="/trips" data-testid="cta-trips" style={{ background: '#4f46e5', color: '#fff', padding: '10px 18px', borderRadius: 8, textDecoration: 'none', fontSize: 14 }}>
          Browse Trips
        </a>
        <a href="/login" data-testid="cta-login" style={{ border: '1px solid #cbd5e1', color: '#0f172a', padding: '10px 18px', borderRadius: 8, textDecoration: 'none', fontSize: 14 }}>
          Sign In
        </a>
      </div>
      <ul style={{ marginTop: 32, color: '#475569', fontSize: 14, lineHeight: 2 }}>
        <li>4 curated trips across 4 continents</li>
        <li>Secure bookings API (bearer token or API key)</li>
        <li>REST API documented with OpenAPI at <code>/openapi.json</code></li>
      </ul>
    </div>
  )
}
