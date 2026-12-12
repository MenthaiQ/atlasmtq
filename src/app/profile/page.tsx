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

  const stats = [
    { label: 'Снимков', value: allMyPhotos.length },
    { label: 'Лайков', value: 0 },
    { label: 'Подписчиков', value: 0 },
    { label: 'Подписок', value: 0 },
  ]

  return (
    <>
      <p className="mt-10 text-xs uppercase tracking-[0.3em] text-gray-500">Профиль</p>

      {/* На телефоне: строка 1 — аватар, ник, кнопка; строка 2 — статистика. На компьютере — в одну линию */}
      <div className="mt-6 grid grid-cols-1 border border-gray-800 bg-[#16171b] md:grid-cols-[14rem_1fr_auto]">
        <div className="flex items-center justify-between gap-3 p-4 md:justify-start md:border-r md:border-gray-800">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-700 bg-[#1b1b1b] text-lg font-medium text-white">
              {user.nickname.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">@{user.nickname}</p>
              <p className="truncate text-xs text-gray-400">{user.region ?? 'Регион не указан'}</p>
            </div>
          </div>
          <button
            disabled
            title="Появится позже"
            className="shrink-0 border border-gray-700 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gray-500 md:hidden"
          >
            Редактировать
          </button>
        </div>

        <div className="grid grid-cols-4 gap-px border-t border-gray-800 bg-[#0d0e11] md:border-t-0">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#16171b] px-2 py-3 text-center">
              <p className="text-[8px] uppercase tracking-wider text-gray-500 md:text-[9px]">{s.label}</p>
              <p className="mt-1 text-base font-bold text-white">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="hidden items-center p-4 md:flex md:border-l md:border-gray-800">
          <button
            disabled
            title="Появится позже"
            className="shrink-0 border border-gray-700 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gray-500"
          >
            Редактировать
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs uppercase tracking-widest text-gray-600">
        В атласе с {joined}
      </p>

      <h2 className="mt-14 text-xs uppercase tracking-[0.3em] text-gray-500">Мои снимки</h2>
      {myPhotos.length === 0 ? (
        <p className="mt-6 text-sm text-gray-500">Пока нет опубликованных снимков.</p>
      ) : (
        <section className="mt-6 grid grid-cols-2 gap-px border border-gray-800 bg-[#0d0e11] lg:grid-cols-3">
          {myPhotos.map((p) => (
            <div key={p.id} className="flex flex-col bg-[#16171b]">
              <div className="aspect-[4/3] w-full" style={{ background: p.background }} />
              <div className="p-3 sm:p-5">
                <p className="truncate text-sm font-bold text-white">{p.title}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      <form action="/api/auth/logout" method="get" className="mt-14">
        <button
          type="submit"
          className="border border-gray-700 px-5 py-2.5 text-xs uppercase tracking-widest text-gray-300 transition hover:border-gray-500"
        >
          Выйти
        </button>
      </form>
    </>
  )
}

export default function ProfilePage() {
  return (
    <main className="min-h-screen px-4 pb-16 text-gray-200">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="mt-10 inline-block text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>
        <Suspense fallback={null}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  )
}