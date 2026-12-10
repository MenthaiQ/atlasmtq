import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { verifyPassword } from '@/lib/password'

export async function POST(req: NextRequest) {
  const { email, password } = (await req.json()) as { email?: string; password?: string }
  const cleanEmail = email?.trim().toLowerCase() ?? ''

  const user = cleanEmail
    ? await prisma.user.findUnique({ where: { email: cleanEmail } })
    : null

  if (!user?.passwordHash || !password || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: 'Неверная почта или пароль' }, { status: 401 })
  }

  const session = await getSession()
  session.userId = user.id
  await session.save()

  return NextResponse.json({ ok: true })
}