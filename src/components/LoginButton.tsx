'use client'

import { useAuthModal } from '@/components/AuthModal'

export default function LoginButton() {
  const { open } = useAuthModal()

  return (
    <button
      type="button"
      onClick={open}
      className="border border-gray-600 px-3 py-1.5 text-white hover:border-gray-400"
    >
      Войти
    </button>
  )
}