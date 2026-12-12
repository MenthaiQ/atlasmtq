'use client'

import { useRef, useState } from 'react'
import UploadDialog from '@/components/UploadDialog'

const MAX_SIZE = 15 * 1024 * 1024

export default function ProfileUploadButton() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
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
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-block border border-gray-600 px-5 py-2.5 text-xs uppercase tracking-widest text-white transition hover:border-gray-400"
      >
        Добавить снимок
      </button>

      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}

      {file && <UploadDialog file={file} onClose={() => setFile(null)} />}
    </>
  )
}