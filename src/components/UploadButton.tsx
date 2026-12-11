'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import UploadDialog from '@/components/UploadDialog'

const MAX_SIZE = 15 * 1024 * 1024

export default function UploadButton() {
  const pathname = usePathname()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0]
    e.target.value = '' // чтобы можно было выбрать тот же файл повторно
    if (!picked) return

    const isImage =
      /\.(jpe?g|png|heic|heif)$/i.test(picked.name) || picked.type.startsWith('image/')
    if (!isImage) {
      setError('Подходят JPG, PNG и HEIC.')
      return
    }
    if (picked.size > MAX_SIZE) {
      setError('Файл больше 15 МБ.')
      return
    }

    setError('')
    setFile(picked)
  }

  // кнопка только на ленте (главная)
  if (pathname !== '/') return null

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,.heic,.heif"
        onChange={onPick}
        className="hidden"
      />

      <button
        onClick={() => inputRef.current?.click()}
        aria-label="Добавить снимок"
        className="fixed bottom-[calc(env(safe-area-inset-bottom)+1.5rem)] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl leading-none text-black shadow-lg shadow-black/50 hover:bg-gray-200"
      >
        +
      </button>

      {error && (
        <button
          onClick={() => setError('')}
          className="fixed bottom-[calc(env(safe-area-inset-bottom)+6rem)] right-5 z-40 max-w-xs rounded-lg bg-red-950 px-4 py-2 text-left text-sm text-red-200"
        >
          {error}
        </button>
      )}

      {file && <UploadDialog file={file} onClose={() => setFile(null)} />}
    </>
  )
}