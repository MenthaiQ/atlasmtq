'use client'

import { useEffect, useRef } from 'react'

export default function TelegramLogin({ botName }: { botName: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current || !botName) return
    ref.current.innerHTML = ''

    const script = document.createElement('script')
    script.src = 'https://telegram.org/js/telegram-widget.js?22'
    script.async = true
    script.setAttribute('data-telegram-login', botName)
    script.setAttribute('data-size', 'large')
    script.setAttribute('data-userpic', 'false')
    script.setAttribute('data-request-access', 'write')
    script.setAttribute('data-auth-url', '/api/auth/telegram')
    ref.current.appendChild(script)
  }, [botName])

  if (!botName) {
    return (
      <p className="text-sm text-red-300">
        Не задано имя бота (NEXT_PUBLIC_BOT_USERNAME).
      </p>
    )
  }

  return <div ref={ref} className="min-h-[44px]" />
}