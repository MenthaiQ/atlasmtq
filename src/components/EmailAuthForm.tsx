'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const inputClass =
  'rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600'

export default function EmailAuthForm() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({
    identifier: '',
    login: '',
    nickname: '',
    email: '',
    password: '',
    passwordRepeat: '',
  })
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const payload =
      mode === 'login'
        ? { identifier: form.identifier, password: form.password }
        : { ...form, consent }
    const res = await fetch(`/api/auth/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    setLoading(false)
    if (res.ok) {
      router.replace('/')
      router.refresh()
    } else {
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      setError(data.error ?? 'Не удалось войти')
    }
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {(['login', 'register'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              mode === m ? 'bg-gray-200 text-black' : 'border border-gray-700 text-gray-400'
            }`}
          >
            {m === 'login' ? 'Вход' : 'Регистрация'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="flex flex-col gap-3">
        {mode === 'login' ? (
          <>
            <input className={inputClass} placeholder="Логин или почта" required value={form.identifier} onChange={set('identifier')} />
            <input className={inputClass} type="password" placeholder="Пароль" required value={form.password} onChange={set('password')} />
          </>
        ) : (
          <>
            <input className={inputClass} placeholder="Логин (латиница, цифры, _)" required value={form.login} onChange={set('login')} />
            <input className={inputClass} placeholder="Никнейм (как вас видят на карте)" required value={form.nickname} onChange={set('nickname')} />
            <input className={inputClass} type="email" placeholder="Почта" required value={form.email} onChange={set('email')} />
            <input className={inputClass} type="password" placeholder="Пароль (от 8 символов, буквы и цифры)" required minLength={8} value={form.password} onChange={set('password')} />
            <input className={inputClass} type="password" placeholder="Повторите пароль" required value={form.passwordRepeat} onChange={set('passwordRepeat')} />
            <label className="flex items-start gap-2 text-sm text-gray-400">
              <input type="checkbox" className="mt-1" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>
                Я согласен с{' '}
                <a href="/privacy" className="underline hover:text-gray-200">политикой обработки данных</a>
              </span>
            </label>
          </>
        )}

        {error && <p className="text-sm text-red-300">{error}</p>}
        <button
          type="submit"
          disabled={loading || (mode === 'register' && !consent)}
          className="rounded-lg bg-white px-5 py-2.5 font-medium text-black disabled:bg-gray-700 disabled:text-gray-400"
        >
          {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>
    </div>
  )
}