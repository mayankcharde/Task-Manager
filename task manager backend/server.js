import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import { authRouter } from './src/routes/auth.js'
import { taskRouter } from './src/routes/tasks.js'

const app = express()
const port = Number(process.env.PORT) || 5000

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI must be set in the backend .env file.')
}

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.')
}

app.disable('x-powered-by')
app.use(express.json({ limit: '10kb' }))
app.use('/api', (req, res, next) => {
  const origin = req.get('origin')
  if (origin) {
    let requestOrigin
    let allowedOrigin
    try {
      requestOrigin = new URL(origin).origin
      allowedOrigin = new URL(process.env.CLIENT_ORIGIN || 'http://localhost:5173').origin
    } catch {
      return res.status(403).json({ error: 'Request origin is not allowed.' })
    }

    if (requestOrigin !== allowedOrigin) {
      return res.status(403).json({ error: 'Request origin is not allowed.' })
    }

    res.set('Access-Control-Allow-Origin', allowedOrigin)
    res.set('Access-Control-Allow-Credentials', 'true')
    res.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.vary('Origin')
  }

  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})
app.use('/api/auth', authRouter)
app.use('/api/tasks', taskRouter)
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }))
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)

  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Request body must be valid JSON.' })
  }
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: 'Request data is invalid.' })
  }

  console.error('Request failed:', error)
  res.status(500).json({ error: 'An unexpected server error occurred.' })
})

try {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('MongoDB connected successfully.')
  app.listen(port, () => {
    console.log(`Daymark API listening on http://localhost:${port}`)
  })
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.message)
  process.exitCode = 1
}
