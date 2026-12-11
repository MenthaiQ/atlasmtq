'use client'

import { useEffect, useState } from 'react'

type Props = {
  label: string
  name: string
  type?: string
  value: string
  onChange: (value: string) => void
  kind: 'login' | 'email'
  placeholder?: string
  autoComplete?: string
}

export default function AvailabilityField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  kind,
  placeholder,
  autoComplete,
}: Props) {
  const [status, setStatus] = useState<'idle' | 'checking' | 'free' | 'taken'>('idle')

  useEffect(() => {
    const v = value.trim()
    if (!v) {
      setStatus('idle')
      return
    }

    // не проверяем, пока поле не похоже на готовое значение
    if (kind === 'login' && !/^[A-Za-z0-9_]{3,20}$/.test(v)) {
      setStatus('idle')
      return
    }
    if (kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setStatus('idle')
      return
    }

    setStatus('checking')
    const timer = setTimeout(async () => {
      const param = kind === 'login' ? `login=${encodeURIComponent(v)}` : `email=${encodeURIComponent(v)}`
      const res = await fetch(`/api/auth/check?${param}`)
      const data = await res.json()
      const taken = kind === 'login' ? data.loginTaken : data.emailTaken
      setStatus(taken ? 'taken' : 'free')
    }, 400)

    return () => clearTimeout(timer)
  }, [value, kind])

  const hint =
    status === 'checking' ? 'Проверяем…'
    : status === 'free' ? (kind === 'login' ? 'Логин свободен' : 'Почта свободна')
    : status === 'taken' ? (kind === 'login' ? 'Этот логин занят' : 'Эта почта уже зарегистрирована')
    : ''

    const borderClass =
    status === 'free' ? 'border-green-800'
     : status === 'taken' ? 'border-red-800'
     : 'border-gray-800'

  return (
    <div className="space-y-1">
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-gray-500">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-lg border bg-[#1b1b1b] px-3 py-2 pr-16 text-white placeholder:text-gray-600 outline-none focus:border-gray-600 ${borderClass}`}
      />
      {hint && (
        <p
          className={`text-xs ${
            status === 'free' ? 'text-green-500' : status === 'taken' ? 'text-red-400' : 'text-gray-500'
          }`}
        >
          {hint}
        </p>
      )}
    </div>
  )
}