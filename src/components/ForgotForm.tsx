'use client'

import { useState } from 'react'

export default function ForgotForm() {
  const [identifier, setIdentifier] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/api/auth/forgot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier }),
    })
    setLoading(false)
    setSent(true)
  }

  if (sent) {
    return (
      <p className="rounded-lg bg-[#1b2a1b] px-4 py-3 text-sm text-green-200">
        Ссылка на создание нового пароля отправлена на почту, привязанную к аккаунту.
        Если письма нет, проверьте «Спам» и правильность логина или почты.
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <input
        required
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        placeholder="Укажите ваш логин или почту"
        className="rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-white px-5 py-2.5 font-medium text-black disabled:bg-gray-700 disabled:text-gray-400"
      >
        Восстановить пароль
      </button>
    </form>
  )
}