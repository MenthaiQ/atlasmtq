import Link from 'next/link'
import { Suspense } from 'react'
import SiteHeader from '@/components/SiteHeader'
import HomeSections from '@/components/HomeSections'
import UploadButton from '@/components/UploadButton'
import VerifiedToast from '@/components/VerifiedToast'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'

async function UserArea() {
  const session = await getSession()
  const user = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId } })
    : null

  if (!user) {
    return (
      <Link href="/login" className="border border-gray-600 px-3 py-1.5 text-white hover:border-gray-400">
        Войти
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <Link href="/profile" className="text-white hover:text-gray-300">@{user.nickname}</Link>
      <a href="/api/auth/logout" aria-label="Выйти" className="text-gray-500 hover:text-gray-200">
        Выйти
      </a>
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0e11] text-gray-200">
      <Suspense fallback={null}>
        <SiteHeader
          userArea={
            <Suspense fallback={null}>
              <UserArea />
            </Suspense>
          }
        />
      </Suspense>

      <section className="border-b border-gray-800 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Архив постсоветской меланхолии</p>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-6xl">Атлас русской тоски</h1>
          <p className="mt-6 max-w-xl text-lg text-gray-400">
            Визуальная лента фотографий и карта мест, где земля тихо смотрит назад.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#feed" className="border border-gray-600 px-5 py-2.5 text-sm uppercase tracking-widest text-white">
              Открыть ленту
            </a>
            <Link href="/rules" className="border border-gray-800 px-5 py-2.5 text-sm uppercase tracking-widest text-gray-400">
              Правила
            </Link>
          </div>
        </div>
      </section>

      <div className="px-4 pb-32">
        <HomeSections />
      </div>

      <UploadButton />
      <Suspense fallback={null}>
        <VerifiedToast />
      </Suspense>
    </main>
  )
}