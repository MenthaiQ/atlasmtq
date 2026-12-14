'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AvailabilityField from '@/components/AvailabilityField'

const inputClass =
  'w-full rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 pr-16 text-white placeholder:text-gray-600'

function PasswordInput({
  value,
  onChange,
  placeholder,
  minLength,
}: {
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder: string
  minLength?: number
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <input
        className={inputClass}
        type={visible ? 'text' : 'password'}
        placeholder={placeholder}
        required
        minLength={minLength}
        value={value}
        onChange={onChange}
        autoComplete="new-password"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs text-gray-400 hover:text-gray-200"
        aria-label={visible ? 'Скрыть пароль' : 'Показать пароль'}
      >
        {visible ? 'Скрыть' : 'Показать'}
      </button>
    </div>
  )
}

export default function EmailAuthForm({
  resetDone = false,
  onSuccess,
}: {
  resetDone?: boolean
  onSuccess?: () => void
}) {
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
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setInfo('')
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
    const data = (await res.json().catch(() => ({}))) as { error?: string }
    if (!res.ok) {
      setError(data.error ?? 'Не удалось войти')
      return
    }
    if (mode === 'register') {
      setInfo(`Аккаунт создан. Письмо с подтверждением отправлено на ${form.email}. Проверьте папку «Спам».`)
      return
    }
    onSuccess?.()
    router.replace('/')
    router.refresh()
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
      {mode === 'register' && (
  <p className="mb-4 text-sm text-gray-400">
    Имя необязательно: на карте и в ленте показываются никнейм и регион.
  </p>
)}

      {resetDone && mode === 'login' && (
        <p className="mb-4 rounded-lg bg-[#1b2a1b] px-4 py-3 text-sm text-green-200">
          Пароль изменён. Войдите с новым паролем.
        </p>
      )}

      <form onSubmit={submit} className="flex flex-col gap-3">
        {mode === 'login' ? (
          <>
            <input
              className={inputClass}
              placeholder="Логин или почта"
              required
              value={form.identifier}
              onChange={set('identifier')}
            />
            <PasswordInput
              placeholder="Пароль"
              value={form.password}
              onChange={set('password')}
            />
            <Link href="/forgot" className="text-right text-sm text-gray-400 underline hover:text-gray-200">
              Забыли пароль?
            </Link>
          </>
        ) : (
          <>
            <AvailabilityField
              name="login"
              kind="login"
              placeholder="Логин (латиница, цифры, _)"
              autoComplete="username"
              value={form.login}
              onChange={(v) => setForm((f) => ({ ...f, login: v }))}
            />
            <input className={inputClass} placeholder="Никнейм (как вас видят на карте)" required value={form.nickname} onChange={set('nickname')} />
            <AvailabilityField
              name="email"
              type="email"
              kind="email"
              placeholder="Почта"
              autoComplete="email"
              value={form.email}
              onChange={(v) => setForm((f) => ({ ...f, email: v }))}
            />
            <PasswordInput
              placeholder="Пароль (от 8 символов, буквы и цифры)"
              minLength={8}
              value={form.password}
              onChange={set('password')}
            />
            <PasswordInput
              placeholder="Повторите пароль"
              value={form.passwordRepeat}
              onChange={set('passwordRepeat')}
            />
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
        {info && (
          <div className="rounded-lg bg-[#1b2a1b] px-4 py-3 text-sm text-green-200">
            {info}
            <button
              type="button"
              onClick={() => {
                router.replace('/')
                router.refresh()
              }}
              className="mt-2 block underline"
            >
              Перейти на главную
            </button>
          </div>
        )}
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