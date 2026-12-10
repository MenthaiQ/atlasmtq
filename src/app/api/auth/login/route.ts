import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { verifyPassword } from '@/lib/password'

export async function POST(req: NextRequest) {
  const { identifier, password } = (await req.json()) as { identifier?: string; password?: string }
  const id = identifier?.trim().toLowerCase() ?? ''

  const user = id
    ? await prisma.user.findFirst({ where: { OR: [{ login: id }, { email: id }] } })
    : null

  if (!user?.passwordHash || !password || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json({ error: 'Неверный логин или пароль' }, { status: 401 })
  }

  const session = await getSession()
  session.userId = user.id
  await session.save()

  return NextResponse.json({ ok: true })
}