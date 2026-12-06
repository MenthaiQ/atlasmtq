'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

declare global {
  interface Window {
    Telegram?: { WebApp?: { initData: string; ready: () => void } }
  }
}

export default function WebAppLogin() {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://telegram.org/js/telegram-web-app.js'
    script.onload = async () => {
      const webApp = window.Telegram?.WebApp
      // Вне Telegram initData пустая, и остаётся обычный виджет
      if (!webApp?.initData) return

      webApp.ready()
      setStatus('loading')
      const res = await fetch('/api/auth/webapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ initData: webApp.initData }),
      })
      if (res.ok) router.replace('/')
      else setStatus('error')
    }
    document.body.appendChild(script)
    return () => {
      script.remove()
    }
  }, [router])

  if (status === 'loading') return <p className="mt-6 text-gray-400">Входим через Telegram…</p>
  if (status === 'error') return <p className="mt-6 text-red-300">Не удалось войти. Попробуйте ещё раз.</p>
  return null
}