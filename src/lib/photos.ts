import { prisma } from '@/lib/db'

export async function getPhotos(limit = 100) {
  const rows = await prisma.photo.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: { author: { select: { nickname: true } } },
  })

  return rows.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description ?? '',
    region: p.region,
    author: p.author.nickname,
    tags: [] as string[],
    publishedAt: p.createdAt.toISOString(),
    imageUrl: p.imageUrl,
    background: undefined as string | undefined,
  }))
}

export async function getPhotosByNickname(nickname: string) {
  const rows = await prisma.photo.findMany({
    where: { author: { nickname } },
    orderBy: { createdAt: 'desc' },
    include: { author: { select: { nickname: true } } },
  })

  return rows.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description ?? '',
    region: p.region,
    author: p.author.nickname,
    tags: [] as string[],
    publishedAt: p.createdAt.toISOString(),
    imageUrl: p.imageUrl,
    background: undefined as string | undefined,
  }))
}