import Link from 'next/link'
import MapClient from '@/components/MapClient'

export default function MapPage() {
  return (
    <main className="min-h-screen bg-[#0d0e11] px-4 py-10 text-gray-200">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-white">Карта</h1>
        <p className="mt-2 text-gray-400">Места, где были сделаны снимки. Приблизьте карту, чтобы увидеть точки.</p>
        <MapClient />
      </div>
    </main>
  )
}