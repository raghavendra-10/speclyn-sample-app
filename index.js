const express = require('express')
const path = require('path')
const app = express()

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

const PORT = process.env.PORT || 3000

// ─── In-memory data store ────────────────────────────────────────────────────
let trips = [
  { id: '1', title: 'Goa Beach Trip', destination: 'Goa', price: 5000, status: 'active' },
  { id: '2', title: 'Manali Adventure', destination: 'Manali', price: 8000, status: 'active' },
  { id: '3', title: 'Kerala Backwaters', destination: 'Kerala', price: 12000, status: 'active' },
]
let nextId = 4

// ─── Auth middleware — accepts any Bearer token ──────────────────────────────
const requireAuth = (req, res, next) => {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized', message: 'Bearer token required' })
  }
  next()
}

// ─── API Routes ──────────────────────────────────────────────────────────────

// GET /api/health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' })
  }
  if (email === 'admin@tripvista.com' && password === 'admin123') {
    return res.json({ token: 'tripvista-test-token', expiresIn: 3600, email })
  }
  res.status(401).json({ error: 'Invalid credentials' })
})

// GET /api/trips — List all trips (public)
app.get('/api/trips', (req, res) => {
  res.json(trips)
})

// POST /api/trips — Create a trip (auth required)
app.post('/api/trips', requireAuth, (req, res) => {
  const { title, destination, price } = req.body || {}
  if (!title || !destination) {
    return res.status(400).json({ error: 'title and destination are required' })
  }
  const trip = {
    id: String(nextId++),
    title,
    destination,
    price: typeof price === 'number' ? price : 0,
    status: 'active',
  }
  trips.push(trip)
  res.status(201).json(trip)
})

// GET /api/trips/:id — Get single trip (public)
app.get('/api/trips/:id', (req, res) => {
  const trip = trips.find(t => t.id === req.params.id)
  if (!trip) return res.status(404).json({ error: 'Trip not found' })
  res.json(trip)
})

// DELETE /api/trips/:id — Delete a trip (auth required)
app.delete('/api/trips/:id', requireAuth, (req, res) => {
  const idx = trips.findIndex(t => t.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Trip not found' })
  trips.splice(idx, 1)
  res.status(204).send()
})

// ─── Frontend page routes ────────────────────────────────────────────────────
// Serve index.html for all non-API routes (SPA-style fallback)
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')))
app.get('/create', (req, res) => res.sendFile(path.join(__dirname, 'public', 'create.html')))
app.get('/trip/:id', (req, res) => res.sendFile(path.join(__dirname, 'public', 'trip.html')))

app.listen(PORT, () => {
  console.log(`TripVista running at http://localhost:${PORT}`)
  console.log('Login: admin@tripvista.com / admin123')
})
