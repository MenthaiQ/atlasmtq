'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AuthModalProvider } from '@/components/AuthModal'

export default function SiteHeader({ userArea }: { userArea: React.ReactNode }) {
  const pathname = usePathname()
  const links = [
    { href: '/', label: 'Лента', match: '/' },
    { href: '/map', label: 'Карта', match: '/map' },
    { href: '/about', label: 'О проекте', match: '/about' },
    { href: '/rules', label: 'Правила', match: '/rules' },
  ]

  return (
    <AuthModalProvider>
      <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#0d0e11]/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:flex-nowrap sm:py-4">
          <Link
            href="/"
            className="min-w-0 truncate text-[11px] font-bold uppercase tracking-wider text-white sm:text-sm sm:tracking-widest"
          >
            ● Атлас русской тоски
          </Link>

          <div className="order-2 ml-auto shrink-0 text-[10px] uppercase tracking-widest sm:order-3 sm:text-xs">
            {userArea}
          </div>

          <nav className="order-last flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-widest text-gray-400 sm:order-none sm:w-auto sm:gap-5 sm:text-xs">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`hover:text-white ${pathname === l.match ? 'text-white' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </AuthModalProvider>
  )
}