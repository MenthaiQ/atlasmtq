import Link from 'next/link'
import { Suspense } from 'react'
import EmailAuthForm from '@/components/EmailAuthForm'

async function ResetFlag({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  const { reset } = await searchParams
  return <EmailAuthForm resetDone={reset === '1'} />
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reset?: string }>
}) {
  return (
    <main className="min-h-screen bg-[#111111] px-5 pt-[calc(env(safe-area-inset-top)+2rem)] pb-16 text-gray-200">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Войти</h1>
        <p className="mt-3 text-gray-400">
          Имя необязательно: на карте и в ленте показываются никнейм и регион.
        </p>
        <div className="mt-8">
          <Suspense fallback={null}>
            <ResetFlag searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  )
}