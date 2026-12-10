'use client'

import { useState } from 'react'

export default function ForgotForm() {
  const [identifier, setIdentifier] = useState('')
  const [maskedEmail, setMaskedEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/auth/forgot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier }),
    })
    const data = (await res.json().catch(() => ({}))) as { maskedEmail?: string }
    setLoading(false)
    setMaskedEmail(data.maskedEmail ?? 'привязанную почту')
  }

  if (maskedEmail) {
    return (
      <div className="rounded-lg bg-[#1b2a1b] px-4 py-3 text-sm text-green-200">
        <p>
          Ссылка на создание нового пароля отправлена на <b>{maskedEmail}</b>.
        </p>
        <p className="mt-2 text-green-300/80">
          Если письма нет, проверьте папку «Спам» и правильность логина или почты.
        </p>
      </div>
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