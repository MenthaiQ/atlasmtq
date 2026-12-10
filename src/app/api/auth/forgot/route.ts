import { NextRequest, NextResponse } from 'next/server'
import { randomBytes } from 'crypto'
import { prisma } from '@/lib/db'
import { sendMail } from '@/lib/mail'
import { maskEmail, fakeMaskedEmail } from '@/lib/mask'

export async function POST(req: NextRequest) {
  const { identifier } = (await req.json()) as { identifier?: string }
  const id = identifier?.trim().toLowerCase() ?? ''

  const user = id
    ? await prisma.user.findFirst({ where: { OR: [{ login: id }, { email: id }] } })
    : null

  if (user?.email) {
    const token = randomBytes(32).toString('hex')
    await prisma.user.update({
      where: { id: user.id },
      data: { resetToken: token, resetExpires: new Date(Date.now() + 1000 * 60 * 60) },
    })
    const appUrl = process.env.APP_URL ?? 'https://atlasmtq.vercel.app'
    const link = `${appUrl}/reset?token=${token}`
    await sendMail(
      user.email,
      'Восстановление пароля',
      `<p>Здравствуйте, ${user.nickname}!</p>
       <p>Чтобы создать новый пароль, перейдите по ссылке (действует 1 час):</p>
       <p><a href="${link}">${link}</a></p>
       <p>Если это были не вы, просто проигнорируйте письмо, пароль не изменится.</p>`
    )
  }

  // Для существующего и несуществующего аккаунта ответ одинаковый по форме
  const maskedEmail = user?.email ? maskEmail(user.email) : fakeMaskedEmail(id || 'empty')
  return NextResponse.json({ ok: true, maskedEmail })
}