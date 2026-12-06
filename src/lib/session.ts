import { getIronSession, type SessionOptions } from 'iron-session'
import { cookies } from 'next/headers'

export type SessionData = { userId?: string }

const options: SessionOptions = {
  password: process.env.SESSION_SECRET as string,
  cookieName: 'atlas_session',
  cookieOptions: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 30,
  },
}

export async function getSession() {
  return getIronSession<SessionData>(await cookies(), options)
}