import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashPassword, verifyPassword, checkPasswordStrength } from '@/lib/password'

export async function POST(req: NextRequest) {
  const { token, password, passwordRepeat } = (await req.json()) as {
    token?: string
    password?: string
    passwordRepeat?: string
  }

  const user = token
    ? await prisma.user.findUnique({ where: { resetToken: token } })
    : null
  if (!user || !user.resetExpires || user.resetExpires < new Date()) {
    return NextResponse.json({ error: 'Ссылка недействительна или устарела' }, { status: 400 })
  }

  if (password !== passwordRepeat) {
    return NextResponse.json({ error: 'Пароли не совпадают' }, { status: 400 })
  }
  const weak = checkPasswordStrength(password ?? '')
  if (weak) return NextResponse.json({ error: weak }, { status: 400 })

  // Нельзя снова поставить текущий или прошлый пароль
  if (user.passwordHash && (await verifyPassword(password!, user.passwordHash))) {
    return NextResponse.json({ error: 'Это ваш текущий пароль. Придумайте новый' }, { status: 400 })
  }
  if (user.prevPasswordHash && (await verifyPassword(password!, user.prevPasswordHash))) {
    return NextResponse.json({ error: 'Это ваш прошлый пароль. Придумайте новый' }, { status: 400 })
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      prevPasswordHash: user.passwordHash,
      passwordHash: await hashPassword(password!),
      resetToken: null,
      resetExpires: null,
    },
  })

  return NextResponse.json({ ok: true })
}