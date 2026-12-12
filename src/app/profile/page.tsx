import Link from 'next/link'
import { Suspense } from 'react'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'
import { mockPhotos } from '@/lib/mock-photos'

async function ProfileContent() {
  const session = await getSession()
  const user = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId } })
    : null

  if (!user) {
    return (
      <div className="mt-10 border border-gray-800 bg-[#16171b] p-6">
        <p className="text-sm text-gray-400">Чтобы открыть профиль, войдите в аккаунт.</p>
        <Link
          href="/login"
          className="mt-4 inline-block border border-gray-600 px-4 py-2 text-xs uppercase tracking-widest text-white hover:border-gray-400"
        >
          Войти
        </Link>
      </div>
    )
  }

  // заглушки, потом заменим на данные из базы
  const allMyPhotos = mockPhotos.filter((p) => p.author === user.nickname)
  const myPhotos = allMyPhotos.slice(0, 6)
  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
    : '—'

  // подписчики и подписки скрыты, пока не работают
  const stats = [
    { label: 'Снимков', value: allMyPhotos.length },
    { label: 'Лайков', value: 0 },
  ]

  return (
    <>
      <p className="mt-10 text-xs uppercase tracking-[0.3em] text-gray-500">Профиль</p>

      {/* Полоска: аватар, ник, дата, статистика, кнопка-заглушка */}
      <div className="mt-6 grid grid-cols-1 border border-gray-800 bg-[#16171b] md:grid-cols-[1fr_auto_auto]">
        <div className="flex items-center gap-4 p-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-gray-700 bg-[#1b1b1b] text-xl font-medium text-white">
            {user.nickname.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-medium text-white">@{user.nickname}</p>
            <p className="truncate text-sm text-gray-400">{user.region ?? 'Регион не указан'}</p>
            <p className="mt-1 text-xs uppercase tracking-widest text-gray-500">В атласе с {joined}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-gray-800 bg-[#0d0e11] md:border-t-0 md:border-l">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#16171b] px-5 py-4 text-center md:min-w-[8rem]">
              <p className="text-[10px] uppercase tracking-widest text-gray-500">{s.label}</p>
              <p className="mt-1 text-xl font-bold text-white">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center border-t border-gray-800 p-4 md:border-l md:border-t-0 md:border-gray-800 md:px-6">
          <span className="text-[10px] uppercase tracking-widest text-gray-600">Редактирование скоро</span>
        </div>
      </div>

      <h2 className="mt-14 text-xs uppercase tracking-[0.3em] text-gray-400">Мои снимки</h2>

      {myPhotos.length === 0 ? (
        <div className="mt-6 border border-dashed border-gray-700 bg-[#16171b] p-6 sm:p-8">
          <p className="text-base font-bold text-white">Ваш первый снимок начинается с одного кадра</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-400">
            Загрузите фото места, которое вас тронуло: панельку, деревню или пустырь за гаражами.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block border border-gray-600 px-5 py-2.5 text-xs uppercase tracking-widest text-white transition hover:border-gray-400"
          >
            Добавить снимок
          </Link>
        </div>
      ) : (
        <section className="mt-6 grid grid-cols-2 gap-px border border-gray-800 bg-[#0d0e11] lg:grid-cols-3">
          {myPhotos.map((p) => (
            <div key={p.id} className="flex flex-col bg-[#16171b]">
              <div className="aspect-[4/3] w-full" style={{ background: p.background }} />
              <div className="p-3 sm:p-5">
                <p className="truncate text-sm font-bold text-white">{p.title}</p>
                <p className="mt-1 truncate text-xs text-gray-400">
                  {p.region} · @{p.author}
                </p>
              </div>
            </div>
          ))}
        </section>
      )}
    </>
  )
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen px-4 pb-16 text-gray-200">
      <div className="mx-auto max-w-6xl pt-10">
        <Suspense fallback={null}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  )
}