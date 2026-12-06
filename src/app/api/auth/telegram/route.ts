import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyTelegramAuth } from '@/lib/telegram'
import { getSession } from '@/lib/session'

// Подбираем свободный никнейм: только латиница, цифры и подчёркивание
async function uniqueNickname(base: string) {
  const clean = base.toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 24) || 'user'
  let nick = clean
  let n = 1
  while (await prisma.user.findUnique({ where: { nickname: nick } })) {
    nick = `${clean}_${n++}`
  }
  return nick
}

export async function GET(req: NextRequest) {
  const params = Object.fromEntries(req.nextUrl.searchParams.entries())

  if (!verifyTelegramAuth(params)) {
    return NextResponse.redirect(new URL('/login?error=1', req.url))
  }

  const telegramId = BigInt(params.id)
  const displayName = [params.first_name, params.last_name].filter(Boolean).join(' ') || null

  const existing = await prisma.user.findUnique({ where: { telegramId } })
  const user =
    existing ??
    (await prisma.user.create({
      data: {
        telegramId,
        nickname: await uniqueNickname(params.username ?? `user${params.id}`),
        displayName,
        avatarUrl: params.photo_url ?? null,
      },
    }))

  // Аватар из Telegram обновляем при каждом входе, остальное не трогаем
  if (existing) {
    await prisma.user.update({
      where: { id: user.id },
      data: { avatarUrl: params.photo_url ?? null },
    })
  }

  const session = await getSession()
  session.userId = user.id
  await session.save()

  // Новичок сразу заполняет регион, остальных отправляем в профиль
  return NextResponse.redirect(new URL(user.region ? '/profile' : '/profile/edit', req.url))
}