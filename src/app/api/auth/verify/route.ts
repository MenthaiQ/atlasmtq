import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') ?? ''
  const user = token
    ? await prisma.user.findUnique({ where: { verifyToken: token } })
    : null

  const valid = user && user.verifyExpires && user.verifyExpires > new Date()
  if (!user || !valid) {
    return NextResponse.redirect(new URL('/login?verified=0', req.url))
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { emailVerified: true, verifyToken: null, verifyExpires: null },
  })
  return NextResponse.redirect(new URL('/?verified=1', req.url))
}