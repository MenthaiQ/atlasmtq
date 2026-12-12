import { NextResponse } from 'next/server'
import { del } from '@vercel/blob'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const session = await getSession()
  if (!session.userId) {
    return NextResponse.json({ error: 'Войдите, чтобы удалить снимок.' }, { status: 401 })
  }

  const photo = await prisma.photo.findUnique({
    where: { id },
    select: { authorId: true, imageUrl: true },
  })
  if (!photo) {
    return NextResponse.json({ error: 'Снимок не найден.' }, { status: 404 })
  }
  if (photo.authorId !== session.userId) {
    return NextResponse.json({ error: 'Можно удалять только свои снимки.' }, { status: 403 })
  }

  await prisma.photo.delete({ where: { id } })

  // Если файл в Blob не удалился, запись в базе уже убрана, поэтому только логируем
  try {
    await del(photo.imageUrl)
  } catch (err) {
    console.error('blob delete failed', err)
  }

  return NextResponse.json({ ok: true })
}