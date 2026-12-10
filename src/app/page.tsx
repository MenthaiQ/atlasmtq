import Link from 'next/link'
import { Suspense } from 'react'
import FeedTabs from '@/components/FeedTabs'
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
      <Link
        href="/login"
        className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:border-gray-500"
      >
        Войти
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/profile"
        className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:border-gray-500"
      >
        @{user.nickname}
      </Link>
      <Link
        href="/api/auth/logout"
        aria-label="Выйти"
        title="Выйти"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      </Link>
    </div>
  )
}

async function VerifyBanner() {
  const session = await getSession()
  const user = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId } })
    : null
  if (!user || user.emailVerified) return null

  return (
    <div className="mx-auto mt-4 max-w-6xl rounded-lg bg-[#2a2410] px-4 py-3 text-sm text-yellow-200">
      Подтвердите почту. Ссылка отправлена на {user.email}. Проверьте папку «Спам».
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] px-4 pb-[calc(env(safe-area-inset-bottom)+6rem)] pt-[calc(env(safe-area-inset-top)+1rem)] text-gray-200">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold text-white">Атлас русской хтони</h1>
        <Suspense fallback={null}>
          <UserArea />
        </Suspense>
      </header>

      <Suspense fallback={null}>
        <VerifyBanner />
      </Suspense>

      <FeedTabs />

      <UploadButton />

      <Suspense fallback={null}>
        <VerifiedToast />
      </Suspense>
    </main>
  )
}