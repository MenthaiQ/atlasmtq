import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { verifyWebAppInitData } from '@/lib/telegram'
import { getSession } from '@/lib/session'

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
  const { initData } = (await req.json()) as { initData?: string }
  const data = initData ? verifyWebAppInitData(initData) : null
  if (!data?.user) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  const tg = JSON.parse(data.user) as {
    id: number
    username?: string
    first_name?: string
    last_name?: string
    photo_url?: string
  }
  const telegramId = BigInt(tg.id)
  const displayName = [tg.first_name, tg.last_name].filter(Boolean).join(' ') || null

  const existing = await prisma.user.findUnique({ where: { telegramId } })
  const user =
    existing ??
    (await prisma.user.create({
      data: {
        telegramId,
        nickname: await uniqueNickname(tg.username ?? `user${tg.id}`),
        displayName,
        avatarUrl: tg.photo_url ?? null,
      },
    }))

  const session = await getSession()
  session.userId = user.id
  await session.save()

  return NextResponse.json({ ok: true })
}