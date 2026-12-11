'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function SiteHeader({ userArea }: { userArea: React.ReactNode }) {
  const pathname = usePathname()
  const links = [
    { href: '/#feed', label: 'Лента фотографий', match: '/' },
    { href: '/map', label: 'Карта', match: '/map' },
    { href: '/#about', label: 'О проекте', match: '/about' },
    { href: '/rules', label: 'Правила', match: '/rules' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-[#0d0e11]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-4">
        <Link href="/" className="text-sm font-bold uppercase tracking-widest text-white">
          ● Атлас русской тоски
        </Link>
        <nav className="flex items-center gap-5 overflow-x-auto whitespace-nowrap text-xs uppercase tracking-widest text-gray-400">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:text-white ${pathname === l.match ? 'text-white' : ''}`}
            >
              {l.label}
            </Link>
          ))}
          {userArea}
        </nav>
      </div>
    </header>
  )
}