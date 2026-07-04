import type { ReactNode } from 'react'

export const metadata = {
  title: 'TripVista — Demo Travel Planner',
  description: 'Small full-stack Next.js app used to exercise Speclyn end-to-end.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', background: '#f8fafc', color: '#0f172a' }}>
        <nav style={{ display: 'flex', gap: 20, alignItems: 'center', padding: '14px 28px', background: '#0f172a', color: '#fff' }}>
          <a href="/" style={{ color: '#fff', fontWeight: 700, textDecoration: 'none', fontSize: 18 }}>✈️ TripVista</a>
          <a href="/trips" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14 }}>Trips</a>
          <a href="/login" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14 }}>Login</a>
          <a href="/about" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: 14 }}>About</a>
        </nav>
        <main style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px' }}>{children}</main>
      </body>
    </html>
  )
}
