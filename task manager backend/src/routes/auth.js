import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { Session } from '../models/Session.js'
import { User } from '../models/User.js'
import { requireAuth } from '../middleware/requireAuth.js'
import { COOKIE_NAME, SESSION_DURATION_MS, getSessionToken, sessionCookieOptions } from '../utils/session.js'

export const authRouter = Router()

function publicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  }
}

async function startSession(user, res) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS)
  const session = await Session.create({ userId: user._id, expiresAt })
  const token = jwt.sign(
    { sub: user._id.toString(), sid: session._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: '7d' },
  )

  res.cookie(COOKIE_NAME, token, sessionCookieOptions())
}

authRouter.post('/register', async (req, res) => {
  const { name, email, password } = req.body ?? {}
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Name, email, and password are required.' })
  }

  const cleanName = name.trim()
  const cleanEmail = email.trim().toLowerCase()
  if (!cleanName || cleanName.length > 60) {
    return res.status(400).json({ error: 'Name must be between 1 and 60 characters.' })
  }
  // ṬHIS IS REGEX - REGULAR EXPRESSION FOR THE EMAIL VERIFICATION....
  if (cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Enter a valid email address.' })
  }
  // PASSWORD LENGTH GREATER THAN 8 TEHN AND ONLY VERIFIED 
  if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ error: 'Password must be at least 8 characters and no more than 72 bytes.' })
  }

  // HASHING PASSWORD THROUGH BCRYPT.HASH FUNCTION 
  const passwordHash = await bcrypt.hash(password, 12)
  try {
    const user = await User.create({ name: cleanName, email: cleanEmail, password: passwordHash })
    await startSession(user, res)
    return res.status(201).json({ user: publicUser(user) })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'An account with this email already exists.' })
    }
    throw error
  }
})

authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {}
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Email and password are required.' })
  }
  if (Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(401).json({ error: 'Email or password is incorrect.' })
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Email or password is incorrect.' })
  }

  await startSession(user, res)
  res.json({ user: publicUser(user) })
})


authRouter.post('/logout', async (req, res) => {
  const token = getSessionToken(req)
  if (token) {
    try {
      // FOR LOGOUT WE CHECK USER IS VERIFY OR NOT 
      const payload = jwt.verify(token, process.env.JWT_SECRET)
      if (
        typeof payload === 'object' &&
        typeof payload.sub === 'string' &&
        typeof payload.sid === 'string'
      ) {
        // DELETEONE IS MONGODB FUNCTION WHICH DELETE THE PRESENT SESSION OF THE USER 
        await Session.deleteOne({ _id: payload.sid, userId: payload.sub })
      }
    } catch (error) {
      if (error.name !== 'JsonWebTokenError' && error.name !== 'TokenExpiredError' && error.name !== 'NotBeforeError') {
        throw error
      }
    }
  }

  res.clearCookie(COOKIE_NAME, sessionCookieOptions(false))
  res.json({ message: 'Signed out.' })
})

// FUNCTION FOR FETCHING ALL THE DATA FROM MONGODB WHEN USER LOGIN 
authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user) })
})
