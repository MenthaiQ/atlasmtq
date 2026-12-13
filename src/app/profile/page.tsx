import { Suspense } from 'react'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'
import { getPhotosByNickname } from '@/lib/photos'
import ProfileUploadButton from '@/components/ProfileUploadButton'
import PhotoFeed from '@/components/PhotoFeed'

async function ProfileContent() {
  const session = await getSession()
  const user = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId } })
    : null

  if (!user) {
    return (
      <div className="mt-16">
        <p className="text-sm text-gray-400">Чтобы открыть профиль, войдите в аккаунт.</p>
        <a
          href="/login"
          className="mt-5 inline-block border border-gray-700 px-4 py-2 text-xs uppercase tracking-widest text-gray-200 transition hover:border-gray-500"
        >
          Войти
        </a>
      </div>
    )
  }

  const allMyPhotos = await getPhotosByNickname(user.nickname)
  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
    : null

  return (
    <>
      <p className="mt-16 text-[10px] uppercase tracking-[0.3em] text-gray-600">Профиль</p>

      {/* Шапка: аватар и ник слева, тихие метаданные справа. Без рамки, только тонкая линия снизу */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-b border-gray-800/60 pb-8">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1f2026] text-sm font-medium text-gray-200">
            {user.nickname.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-100">@{user.nickname}</p>
            <p className="mt-0.5 truncate text-xs text-gray-500">
              {user.region ?? 'Регион не указан'}
              {joined && <span className="text-gray-600"> · с {joined}</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-[11px] text-gray-500">
          <p>
            Снимков <span className="ml-1 text-gray-300">{allMyPhotos.length}</span>
          </p>
          <p>
            Лайков <span className="ml-1 text-gray-300">0</span>
          </p>
          <p className="text-[10px] uppercase tracking-widest text-gray-700">Редактирование скоро</p>
        </div>
      </div>

      <h2 className="mt-14 text-[10px] uppercase tracking-[0.3em] text-gray-600">Мои снимки</h2>

      {allMyPhotos.length === 0 ? (
        <div className="mt-8 max-w-md">
          <p className="text-sm text-gray-300">Пока здесь ничего нет</p>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Загрузите фото места, которое вас тронуло: панельку, деревню или пустырь за гаражами.
          </p>
          <div className="mt-6">
            <ProfileUploadButton />
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <PhotoFeed photos={allMyPhotos} currentUser={user.nickname} />
        </div>
      )}
    </>
  )
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen px-6 pb-24 text-gray-200">
      <div className="mx-auto max-w-6xl">
        <Suspense fallback={null}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  )
}