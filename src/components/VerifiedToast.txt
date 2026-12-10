'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'

export default function VerifiedToast() {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [show, setShow] = useState(false)

  const verified = params.get('verified') === '1'

  useEffect(() => {
    if (!verified) return
    setShow(true)
    // Убираем параметр из адреса, чтобы при обновлении окно не появлялось снова
    router.replace(pathname)
  }, [verified, router, pathname])

  if (!show) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 px-5 backdrop-blur-md">
      <div className="w-full max-w-sm rounded-2xl border border-gray-700 bg-[#161616] px-8 py-6 text-center shadow-2xl">
        <p className="text-lg font-semibold text-white">Ваша почта подтверждена</p>
        <p className="mt-2 text-sm text-gray-400">Теперь можно публиковать снимки.</p>
        <button
          type="button"
          onClick={() => setShow(false)}
          className="mt-5 rounded-lg bg-white px-6 py-2 text-sm font-medium text-black hover:bg-gray-200"
        >
          Супер
        </button>
      </div>
    </div>
  )
}