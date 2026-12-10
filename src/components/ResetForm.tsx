'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ResetForm({ token }: { token: string }) {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [passwordRepeat, setPasswordRepeat] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await fetch('/api/auth/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, password, passwordRepeat }),
    })
    setLoading(false)
    if (res.ok) {
      router.replace('/login?reset=1')
      return
    }
    const data = (await res.json().catch(() => ({}))) as { error?: string }
    setError(data.error ?? 'Не удалось сохранить пароль')
  }

  const input = 'rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600'

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <input type="password" required minLength={8} placeholder="Новый пароль (от 8 символов, буквы и цифры)" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
      <input type="password" required placeholder="Повторите пароль" value={passwordRepeat} onChange={(e) => setPasswordRepeat(e.target.value)} className={input} />
      {error && <p className="text-sm text-red-300">{error}</p>}
      <button type="submit" disabled={loading} className="rounded-lg bg-white px-5 py-2.5 font-medium text-black disabled:bg-gray-700 disabled:text-gray-400">
        Сохранить новый пароль
      </button>
    </form>
  )
}