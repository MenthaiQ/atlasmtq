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
    { label: 'Снимков', value: allMyPhotos.length },
    { label: 'Лайков', value: 0 },
    { label: 'Подписки', value: 0 },
    { label: 'Подписчики', value: 0 },
  ]

  return (
    <>
      <div className="mt-12 flex flex-col gap-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
        {/* Левая группа: аватар, ник, о себе */}
        <div className="flex min-w-0 max-w-md items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1f2026] text-base font-medium text-gray-200">
            {user.nickname.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-medium text-gray-100">@{user.nickname}</p>
            <p className="mt-0.5 truncate text-sm text-gray-500">
              {user.region ?? 'Регион не указан'}
              {joined && <span className="text-gray-600"> · с {joined}</span>}
            </p>
            {/* Заглушка «о себе», поле user.about подключим при редактировании профиля */}
            <p className="mt-2 text-sm leading-relaxed text-gray-400">Коротко о себе появится здесь.</p>
          </div>
        </div>

        {/*
          Плашка метрик. Тонкие линии между ячейками делает gap-px поверх фона.
          Телефон: сетка 2×2, «Редактировать» на всю ширину снизу.
          Компьютер: одна строка из пяти ячеек.
        */}
        <div className="grid w-full grid-cols-2 gap-px border border-gray-800/70 bg-gray-800/70 sm:w-auto sm:flex sm:items-stretch">
          {counters.map((c) => (
            <div
              key={c.label}
              className="flex flex-col items-start gap-1 bg-[#0d0e11] px-4 py-3 sm:px-5"
            >
              <span className="text-lg font-medium text-gray-100">{c.value}</span>
              <span className="text-[11px] uppercase tracking-widest text-gray-500">{c.label}</span>
            </div>
          ))}
          <div className="col-span-2 flex items-center justify-center bg-[#0d0e11] px-4 py-3 sm:col-span-1 sm:px-5">
            <button
              type="button"
              disabled
              title="Редактирование профиля появится в ближайших обновлениях"
              className="text-[11px] uppercase tracking-widest text-gray-500 underline decoration-gray-700 underline-offset-4 disabled:cursor-not-allowed"
            >
              Редактировать
            </button>
          </div>
        </div>
      </div>

      {/* Разделитель между профилем и снимками */}
      <section className="mt-12 border-t border-gray-800/70 pt-10 sm:mt-14">
        <h2 className="text-[11px] uppercase tracking-[0.3em] text-gray-500">Мои снимки</h2>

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
      </section>
    </>
  )
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen px-4 pb-24 text-gray-200 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <Suspense fallback={null}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  )
}