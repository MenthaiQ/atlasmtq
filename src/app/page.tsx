import { Suspense } from 'react'
import HomeSections from '@/components/HomeSections'
import UploadButton from '@/components/UploadButton'
import VerifiedToast from '@/components/VerifiedToast'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'
import { getPhotos } from '@/lib/photos'
import { mockPhotos } from '@/lib/mock-photos'

// Снимки из базы; пока база пуста, показываем моки.
// Ник текущего пользователя нужен, чтобы у своих снимков были меню «...».
async function Feed() {
  const session = await getSession()
  const me = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId }, select: { nickname: true } })
    : null

  const dbPhotos = await getPhotos()
  const photos = dbPhotos.length > 0 ? dbPhotos : mockPhotos

  return <HomeSections photos={photos} currentUser={me?.nickname ?? null} />
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-gray-800 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Архив постсоветской меланхолии</p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-6xl">Атлас русской тоски</h1>
          <p className="mt-6 max-w-xl text-lg text-gray-400">
            Визуальная лента фотографий и карта мест, где земля тихо смотрит назад.
          </p>
        </div>
      </section>

      <div className="px-4 pb-32">
        <Suspense fallback={null}>
          <Feed />
        </Suspense>
      </div>

      <UploadButton />
      <Suspense fallback={null}>
        <VerifiedToast />
      </Suspense>
    </main>
  )
}   