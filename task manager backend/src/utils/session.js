export const COOKIE_NAME = 'daymark_session'
export const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000

export function getSessionToken(request) {
  const cookies = request.headers.cookie?.split(';') ?? []
  const sessionCookie = cookies.find((cookie) => cookie.trim().startsWith(`${COOKIE_NAME}=`))
  return sessionCookie?.trim().slice(COOKIE_NAME.length + 1) || ''
}

export function sessionCookieOptions(includeMaxAge = true) {
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  }
  if (includeMaxAge) options.maxAge = SESSION_DURATION_MS
  return options
}
