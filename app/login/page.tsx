'use client'

import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const body = await res.json()
      if (res.ok) setMessage({ ok: true, text: `Welcome back! Token: ${body.token}` })
      else setMessage({ ok: false, text: body.error ?? 'Invalid credentials' })
    } catch {
      setMessage({ ok: false, text: 'Network error' })
    }
    setLoading(false)
  }

  const input = { width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 14, marginBottom: 12, boxSizing: 'border-box' as const }

  return (
    <div style={{ maxWidth: 380 }}>
      <h1 data-testid="login-title" style={{ fontSize: 24, marginBottom: 4 }}>Sign in</h1>
      <p style={{ color: '#475569', fontSize: 13, marginBottom: 20 }}>Demo account: demo@tripvista.com / password123</p>
      <form onSubmit={submit} data-testid="login-form">
        <label htmlFor="email" style={{ fontSize: 13, fontWeight: 600 }}>Email</label>
        <input id="email" data-testid="email-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={input} required />
        <label htmlFor="password" style={{ fontSize: 13, fontWeight: 600 }}>Password</label>
        <input id="password" data-testid="password-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={input} required />
        <button data-testid="login-submit" type="submit" disabled={loading}
          style={{ width: '100%', background: '#4f46e5', color: '#fff', padding: '10px 0', borderRadius: 8, border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
      {message && (
        <p data-testid="login-message" role="status"
          style={{ marginTop: 16, padding: '10px 12px', borderRadius: 8, fontSize: 13, background: message.ok ? '#dcfce7' : '#fee2e2', color: message.ok ? '#166534' : '#991b1b' }}>
          {message.text}
        </p>
      )}
    </div>
  )
}
