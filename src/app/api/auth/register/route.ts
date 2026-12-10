import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { hashPassword } from '@/lib/password'

async function uniqueNickname(base: string) {
  const clean = base.toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 24) || 'user'
  let nick = clean
  let n = 1
  while (await prisma.user.findUnique({ where: { nickname: nick } })) {
    nick = `${clean}_${n++}`
  }
  return nick
}

export async function POST(req: NextRequest) {
  const { email, password } = (await req.json()) as { email?: string; password?: string }
  const cleanEmail = email?.trim().toLowerCase() ?? ''

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return NextResponse.json({ error: 'Укажите корректную почту' }, { status: 400 })
  }
  if (!password || password.length < 8) {
    return NextResponse.json({ error: 'Пароль не короче 8 символов' }, { status: 400 })
  }
  if (await prisma.user.findUnique({ where: { email: cleanEmail } })) {
    return NextResponse.json({ error: 'Такая почта уже зарегистрирована' }, { status: 409 })
  }

  const user = await prisma.user.create({
    data: {
      email: cleanEmail,
      passwordHash: await hashPassword(password),
      nickname: await uniqueNickname(cleanEmail.split('@')[0]),
    },
  })

  const session = await getSession()
  session.userId = user.id
  await session.save()

  return NextResponse.json({ ok: true })
}