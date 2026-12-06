import Link from 'next/link'
import { Suspense } from 'react'
import FeedTabs from '@/components/FeedTabs'
import UploadButton from '@/components/UploadButton'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'
import TelegramLogin from '@/components/TelegramLogin'

// Кнопка в шапке зависит от того, вошёл ли пользователь (куки и база).
// Это выполняется при запросе, поэтому обёрнуто в Suspense.
async function UserButton() {
  const session = await getSession()
  const user = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId } })
    : null

  if (user) {
    return (
      <Link
        href="/profile"
        className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:border-gray-500"
      >
        @{user.nickname}
      </Link>
    )
  }

  return <LoginButton />
}

function LoginButton() {
  return (
    <Link
      href="/login"
      className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:border-gray-500"
    >
      Войти
    </Link>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] px-4 pb-[calc(env(safe-area-inset-bottom)+6rem)] pt-[calc(env(safe-area-inset-top)+1rem)] text-gray-200">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold text-white">Атлас русской хтони</h1>
        <Suspense fallback={<LoginButton />}>
          <UserButton />
        </Suspense>
      </header>

      <FeedTabs />

      <UploadButton />
    </main>
  )
}