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

  // Подписки пока не работают: модели Follow в базе нет, поэтому значения заглушки
  const counters = [
    { label: 'снимков', value: allMyPhotos.length },
    { label: 'лайков', value: 0 },
    { label: 'подписки', value: 0 },
    { label: 'подписчики', value: 0 },
  ]

  const editButton = (
    <button
      type="button"
      disabled
      aria-label="Редактировать профиль"
      title="Редактирование появится в ближайших обновлениях"
      className="flex h-10 min-w-10 shrink-0 items-center justify-center px-3 text-[11px] uppercase tracking-widest text-gray-500 disabled:cursor-not-allowed sm:h-auto sm:px-0 sm:py-1.5 sm:underline sm:decoration-gray-700 sm:underline-offset-4"
    >
      <span className="hidden sm:inline">Редактировать</span>
      <span className="text-base sm:hidden">✎</span>
    </button>
  )

  return (
    <>
      {/* Шапка: на телефоне аватар + метаданные, справа редактирование; на компьютере всё в одну линию */}
      <div className="mt-10 flex items-start justify-between gap-4 sm:mt-16 sm:items-center sm:gap-12">
        <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1f2026] text-base font-medium text-gray-200">
            {user.nickname.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-medium text-gray-100">@{user.nickname}</p>
            <p className="mt-0.5 truncate text-xs text-gray-500 sm:text-sm">
              {user.region ?? 'Регион не указан'}
              {joined && <span className="text-gray-600"> · с {joined}</span>}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-6">
          {/* Метрики на компьютере: одна строка с тонкими разделителями */}
          <div className="hidden items-stretch divide-x divide-gray-800/70 border border-gray-800/70 sm:flex">
            {counters.map((c) => (
              <div key={c.label} className="flex flex-col items-start gap-1 px-5 py-3">
                <span className="text-lg font-medium text-gray-100">{c.value}</span>
                <span className="text-[11px] uppercase tracking-widest text-gray-500">{c.label}</span>
              </div>
            ))}
          </div>
          <div className="hidden sm:block">{editButton}</div>
          <div className="sm:hidden">{editButton}</div>
        </div>
      </div>

      {/* «О себе» отдельной строкой под метаданными */}
      <p className="mt-3 max-w-md break-words text-sm leading-relaxed text-gray-400 sm:mt-4">
        Коротко о себе появится здесь.
      </p>

      {/* Метрики на телефоне: компактная сетка 2×2 с тонкими разделителями */}
      <div className="mt-5 grid grid-cols-4 divide-x divide-gray-800/70 border border-gray-800/70 sm:hidden">
        {counters.map((c) => (
          <div key={c.label} className="flex flex-col items-center gap-0.5 px-1 py-2">
            <span className="text-sm font-medium text-gray-100">{c.value}</span>
            <span className="text-[9px] uppercase tracking-wide text-gray-400">{c.label}</span>
          </div>
        ))}
      </div>

      {/* Снимки сразу под шапкой, без лишнего зазора и повисшего разделителя */}
      <section className="mt-8 sm:mt-12">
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
      <div className="mx-auto w-full max-w-6xl">
        <Suspense fallback={null}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  )
}