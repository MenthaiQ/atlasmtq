'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function SiteHeader({ userArea }: { userArea: React.ReactNode }) {
  const pathname = usePathname()
  const links = [
    { href: '/#feed', label: 'Лента фотографий' },
    { href: '/map', label: 'Карта' },
    { href: '/#about', label: 'О проекте' },
    { href: '/rules', label: 'Правила' },
  ]

  return (
    <header className="border-b border-gray-800 bg-[#0d0e11]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-sm font-bold uppercase tracking-widest text-white">
          ● Атлас русской тоски
        </Link>
        <nav className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-widest text-gray-400">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:text-white ${pathname === l.href.replace('/#feed', '/') ? 'text-white' : ''}`}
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