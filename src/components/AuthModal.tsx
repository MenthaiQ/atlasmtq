'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import EmailAuthForm from '@/components/EmailAuthForm'

type AuthModalContextValue = { open: () => void; close: () => void }

const AuthModalContext = createContext<AuthModalContextValue>({
  open: () => {},
  close: () => {},
})

export function useAuthModal() {
  return useContext(AuthModalContext)
}

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Escape закрывает окно, фон страницы не прокручивается, пока окно открыто
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen])

  const value = {
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            onClick={() => setIsOpen(false)}
            className="zoom-in fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto border border-gray-800 bg-[#111111] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Закрыть"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-gray-700 bg-black/70 text-lg text-white hover:border-gray-500"
              >
                ×
              </button>

              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Атлас русской тоски</p>
              <h2 className="mt-3 text-2xl font-bold text-white">Войти</h2>
              <p className="mt-2 text-sm text-gray-400">
                Имя необязательно: на карте и в ленте показываются никнейм и регион.
              </p>

              <div className="mt-6">
                <EmailAuthForm onSuccess={() => setIsOpen(false)} />
              </div>
            </div>
          </div>,
          document.body
        )}
    </AuthModalContext.Provider>
  )
}