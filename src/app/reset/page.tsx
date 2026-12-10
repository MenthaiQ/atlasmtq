import Link from 'next/link'
import { Suspense } from 'react'
import ResetForm from '@/components/ResetForm'

async function ResetContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams
  if (!token) return <p className="mt-6 text-red-300">Ссылка некорректна.</p>
  return (
    <div className="mt-8">
      <ResetForm token={token} />
    </div>
  )
}

export default function ResetPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>
}) {
  return (
    <main className="min-h-screen bg-[#111111] px-5 pt-[calc(env(safe-area-inset-top)+2rem)] pb-16 text-gray-200">
      <div className="mx-auto max-w-md">
        <Link href="/login" className="text-sm text-gray-500 hover:text-gray-300">
          ← Ко входу
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Новый пароль</h1>
        <Suspense fallback={null}>
          <ResetContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  )
}