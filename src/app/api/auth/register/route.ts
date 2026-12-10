import { NextRequest, NextResponse } from 'next/server'
import { randomBytes } from 'crypto'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/session'
import { hashPassword, checkPasswordStrength } from '@/lib/password'
import { sendMail } from '@/lib/mail'

type Body = {
  login?: string
  nickname?: string
  email?: string
  password?: string
  passwordRepeat?: string
  consent?: boolean
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Body
  const login = body.login?.trim().toLowerCase() ?? ''
  const nickname = body.nickname?.trim() ?? ''
  const email = body.email?.trim().toLowerCase() ?? ''
  const password = body.password ?? ''

  if (!/^[a-z0-9_]{3,20}$/.test(login)) {
    return NextResponse.json({ error: 'Логин: 3–20 символов, латиница, цифры и _' }, { status: 400 })
  }
  if (!/^[a-zA-Zа-яА-ЯёЁ0-9_]{3,24}$/.test(nickname)) {
    return NextResponse.json({ error: 'Никнейм: 3–24 символа, буквы, цифры и _' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Укажите корректную почту' }, { status: 400 })
  }
  if (password !== body.passwordRepeat) {
    return NextResponse.json({ error: 'Пароли не совпадают' }, { status: 400 })
  }
  const weak = checkPasswordStrength(password)
  if (weak) return NextResponse.json({ error: weak }, { status: 400 })
  if (!body.consent) {
    return NextResponse.json({ error: 'Нужно согласие с политикой обработки данных' }, { status: 400 })
  }

  const taken = await prisma.user.findFirst({
    where: { OR: [{ login }, { email }, { nickname }] },
  })
  if (taken) {
    const field = taken.login === login ? 'Логин' : taken.email === email ? 'Почта' : 'Никнейм'
    return NextResponse.json({ error: `${field} уже занят` }, { status: 409 })
  }

  const verifyToken = randomBytes(32).toString('hex')
  const user = await prisma.user.create({
    data: {
      login,
      nickname,
      email,
      passwordHash: await hashPassword(password),
      consentAt: new Date(),
      verifyToken,
      verifyExpires: new Date(Date.now() + 1000 * 60 * 60 * 24),
    },
  })

  const appUrl = process.env.APP_URL ?? 'https://atlasmtq.vercel.app'
  const link = `${appUrl}/api/auth/verify?token=${verifyToken}`

  await sendMail(
    email,
    'Подтвердите почту',
    `<p>Здравствуйте, ${nickname}!</p>
     <p>Вы зарегистрировались в Атласе русской хтони. Подтвердите почту, перейдя по ссылке:</p>
     <p><a href="${link}">${link}</a></p>
     <p>Ссылка действует 24 часа. Если это были не вы, просто проигнорируйте письмо.</p>`
  )

  if (process.env.ADMIN_EMAIL) {
    await sendMail(
      process.env.ADMIN_EMAIL,
      'Новая регистрация в атласе',
      `<p>Новый пользователь: ${nickname} (${login}), ${email}</p>`
    )
  }

  const session = await getSession()
  session.userId = user.id
  await session.save()

  return NextResponse.json({ ok: true, needsVerification: true })
}