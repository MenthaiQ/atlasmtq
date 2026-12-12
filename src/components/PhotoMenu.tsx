'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function PhotoMenu({
  photoId,
  onDeleted,
  className = '',
}: {
  photoId: string
  onDeleted?: () => void
  className?: string
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  // Закрываем меню по клику в любом месте за его пределами
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  const remove = async () => {
    if (!window.confirm('Удалить снимок? Это нельзя отменить.')) return
    setBusy(true)
    setError('')
    const res = await fetch(`/api/photos/${photoId}`, { method: 'DELETE' })
    setBusy(false)
    if (!res.ok) {
      setError('Не удалось удалить. Попробуйте ещё раз.')
      return
    }
    setOpen(false)
    onDeleted?.()
    router.refresh()
  }

  return (
    <div ref={ref} className={`relative ${className}`} onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Действия со снимком"
        className="flex h-9 w-9 items-center justify-center border border-gray-700 bg-black/70 text-sm tracking-widest text-white hover:border-gray-500"
      >
        ...
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 mt-1 min-w-[10rem] border border-gray-700 bg-[#16171b] py-1">
          <button
            type="button"
            onClick={remove}
            disabled={busy}
            className="block w-full px-4 py-2 text-left text-xs uppercase tracking-widest text-red-300 hover:bg-[#1f2024] disabled:text-gray-600"
          >
            {busy ? 'Удаляем…' : 'Удалить'}
          </button>
          {error && <p className="px-4 pb-2 text-xs text-red-300">{error}</p>}
        </div>
      )}
    </div>
  )
}