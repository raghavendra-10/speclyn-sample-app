export default function AboutPage() {
  return (
    <div>
      <h1 data-testid="about-title" style={{ fontSize: 24, marginBottom: 12 }}>About TripVista</h1>
      <p style={{ color: '#475569', lineHeight: 1.7, maxWidth: 560 }}>
        TripVista is a deliberately small full-stack Next.js application. It exists so that Speclyn —
        an AI-powered autonomous testing platform — has a realistic target with authentication,
        CRUD APIs, protected resources, and a handful of intentional defects to find.
      </p>
      <p style={{ color: '#475569', lineHeight: 1.7, maxWidth: 560 }}>
        The REST API is documented in <a href="/openapi.json">OpenAPI format</a>.
      </p>
    </div>
  )
}
