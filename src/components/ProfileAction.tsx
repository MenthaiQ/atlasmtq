'use client'

import { useState } from 'react'

export default function ProfileActions({ nickname }: { nickname: string }) {
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = `${window.location.origin}/profile`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      alert(`Ссылка на профиль @${nickname}: ${url}`)
    }
  }

  const base =
    'flex-1 border border-gray-700 px-4 py-2.5 text-sm text-gray-200 transition hover:border-gray-500 disabled:cursor-not-allowed disabled:text-gray-500'

  return (
    <div className="mt-6 flex gap-2 sm:max-w-md">
      <button
        type="button"
        disabled
        title="Редактирование появится в ближайших обновлениях"
        className={base}
      >
        Редактировать
      </button>
      <button type="button" onClick={share} className={base}>
        {copied ? 'Ссылка скопирована' : 'Поделиться'}
      </button>
    </div>
  )
}