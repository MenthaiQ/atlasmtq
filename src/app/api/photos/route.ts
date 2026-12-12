import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { put } from '@vercel/blob'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'

const MAX_SIZE = 15 * 1024 * 1024
const GEO_VALUES = ['exact', 'radius', 'feed'] as const
type Geo = (typeof GEO_VALUES)[number]

function isAllowedImage(file: File) {
  return (
    ['image/jpeg', 'image/png', 'image/heic', 'image/heif'].includes(file.type) ||
    /\.(jpe?g|png|heic|heif)$/i.test(file.name)
  )
}

export async function POST(req: Request) {
  try {
    const session = await getSession()
    if (!session.userId) {
      return NextResponse.json({ error: 'Войдите, чтобы публиковать снимки.' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, emailVerified: true },
    })
    if (!user) {
      return NextResponse.json({ error: 'Войдите, чтобы публиковать снимки.' }, { status: 401 })
    }
    if (!user.emailVerified) {
      return NextResponse.json(
        { error: 'Подтвердите почту, чтобы публиковать снимки.' },
        { status: 403 }
      )
    }

    const form = await req.formData()

    const file = form.get('file')
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Файл не передан.' }, { status: 400 })
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'Файл больше 15 МБ.' }, { status: 400 })
    }
    if (!isAllowedImage(file)) {
      return NextResponse.json({ error: 'Подходят JPG, PNG и HEIC.' }, { status: 400 })
    }

    const title = String(form.get('title') ?? '').trim().slice(0, 120)
    if (!title) {
      return NextResponse.json({ error: 'Укажите название.' }, { status: 400 })
    }

    const description = String(form.get('description') ?? '').trim().slice(0, 300) || null

    const region = String(form.get('region') ?? '').trim().slice(0, 80)
    if (!region) {
      return NextResponse.json({ error: 'Выберите регион.' }, { status: 400 })
    }

    const city = String(form.get('city') ?? '').trim().slice(0, 80) || null

    const geoRaw = String(form.get('geo') ?? 'exact')
    if (!GEO_VALUES.includes(geoRaw as Geo)) {
      return NextResponse.json({ error: 'Неверный тип геометки.' }, { status: 400 })
    }
    const geo = geoRaw as Geo

    let radiusKm: number | null = null
    if (geo === 'radius') {
      const r = Number(form.get('radiusKm'))
      if (!Number.isInteger(r) || r < 1 || r > 5) {
        return NextResponse.json({ error: 'Радиус должен быть от 1 до 5 км.' }, { status: 400 })
      }
      radiusKm = r
    }

    const ext = (file.name.split('.').pop() ?? 'jpg').toLowerCase()
    const key = `photos/${user.id}/${randomUUID()}.${ext}`
    const blob = await put(key, file, {
      access: 'public',
      contentType: file.type || undefined,
    })

    const photo = await prisma.photo.create({
      data: {
        authorId: user.id,
        title,
        description,
        imageUrl: blob.url,
        region,
        city,
        geo,
        radiusKm,
      },
      select: { id: true },
    })

    return NextResponse.json({ ok: true, id: photo.id })
  } catch (err) {
    console.error('photo upload failed', err)
    return NextResponse.json(
      { error: 'Не удалось сохранить снимок. Попробуйте ещё раз.' },
      { status: 500 }
    )
  }
}