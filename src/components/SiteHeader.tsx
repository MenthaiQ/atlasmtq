'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function SiteHeader({ userArea }: { userArea: React.ReactNode }) {
  const pathname = usePathname()
  const links = [
    { href: '/#feed', label: 'Лента', match: '/' },
    { href: '/map', label: 'Карта', match: '/map' },
    { href: '/#about', label: 'О проекте', match: '/about' },
    { href: '/rules', label: 'Правила', match: '/rules' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-[#0d0e11]/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 sm:py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <Link href="/" className="text-sm font-bold uppercase tracking-widest text-white">
            ● Атлас русской тоски
          </Link>

          <nav className="-mx-4 flex items-center gap-5 overflow-x-auto whitespace-nowrap px-4 text-xs uppercase tracking-widest text-gray-400 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`shrink-0 hover:text-white ${pathname === l.match ? 'text-white' : ''}`}
              >
                {l.label}
              </Link>
            ))}
            <span className="shrink-0">{userArea}</span>
          </nav>
        </div>
      </div>
    </header>
  )
}