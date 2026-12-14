import { Suspense } from 'react'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'
import { getPhotosByNickname } from '@/lib/photos'
import ProfileUploadButton from '@/components/ProfileUploadButton'
import PhotoFeed from '@/components/PhotoFeed'
import ProfileActions from '@/components/ProfileActions'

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

  // Подписки пока не работают: модели Follow в базе нет, значения заглушки
  const counters = [
    { label: 'публикации', value: allMyPhotos.length },
    { label: 'подписчики', value: 0 },
    { label: 'подписки', value: 0 },
  ]

  return (
    <>
      {/* Шапка: аватар слева, ник, регион и счётчики справа. На телефоне то же самое, но компактнее */}
      <div className="mt-8 flex items-center gap-5 sm:mt-14 sm:gap-12">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#1f2026] text-2xl font-medium text-gray-200 sm:h-28 sm:w-28 sm:text-3xl">
          {user.nickname.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold text-gray-100 sm:text-xl">@{user.nickname}</p>
          <p className="mt-0.5 truncate text-sm text-gray-400">
            {user.region ?? 'Регион не указан'}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-10">
            {counters.map((c) => (
              <div key={c.label} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                <span className="text-sm font-semibold text-gray-100 sm:text-base">{c.value}</span>
                <span className="text-xs text-gray-400 sm:text-sm">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* «О себе» отдельной строкой */}
      <p className="mt-5 max-w-md break-words text-sm leading-relaxed text-gray-400">
        Коротко о себе появится здесь.
      </p>

      {/* Две кнопки на всю ширину: редактирование (пока неактивно) и поделиться */}
      <ProfileActions nickname={user.nickname} />

      {/* Снимки сразу под шапкой */}
      <section className="mt-10 sm:mt-12">
        <h2 className="text-[11px] uppercase tracking-[0.3em] text-gray-500">Мои снимки</h2>

        {allMyPhotos.length === 0 ? (
          <div className="mt-6 max-w-md">
            <p className="text-sm text-gray-300">Пока здесь ничего нет</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Загрузите фото места, которое вас тронуло: панельку, деревню или пустырь за гаражами.
            </p>
            <div className="mt-6">
              <ProfileUploadButton />
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <PhotoFeed photos={allMyPhotos} currentUser={user.nickname} />
          </div>
        )}
      </section>
    </>
  )
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen overflow-x-hidden px-4 pb-24 text-gray-200 sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <Suspense fallback={null}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  )
}