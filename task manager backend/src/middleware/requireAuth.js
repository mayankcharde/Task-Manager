import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import { Session } from '../models/Session.js'
import { User } from '../models/User.js'
import { getSessionToken } from '../utils/session.js'

// authentication function 
export async function requireAuth(req, res, next) {
  const token = getSessionToken(req)
  if (!token) return res.status(401).json({ error: 'Not authenticated' })

    // here payload means actual data we want to retrive or fetch....
  let payload
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return res.status(401).json({ error: 'Not authenticated' })
  }

  if (
    typeof payload !== 'object' ||
    typeof payload.sub !== 'string' ||
    typeof payload.sid !== 'string' ||
    !mongoose.isValidObjectId(payload.sub) ||
    !mongoose.isValidObjectId(payload.sid)
  ) {
    return res.status(401).json({ error: 'Not authenticated' })
  }

  // we create a new session for todo list...for doing all api calling and operations..
  // find one means finding any one session and in that execution is happend 
  const session = await Session.findOne({
    // any id 
    _id: payload.sid,
    // any subject for the session 
    userId: payload.sub,
    // expirey....and assigning new date 
    expiresAt: { $gt: new Date() },
  }).select('_id')
  if (!session) return res.status(401).json({ error: 'Not authenticated' })

  const user = await User.findById(payload.sub).select('_id name email')
  if (!user) return res.status(401).json({ error: 'Not authenticated' })

    // IF USER IS FOUND AND AUTHENTICATED IT WILL BE PASSED TO HOME PAGE AND NEXT OPERATION OF MIDDLEWARE IS RUNNED
  req.user = user
  next()
}
