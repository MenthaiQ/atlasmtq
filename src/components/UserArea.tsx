import Link from 'next/link'
import { getSession } from '@/lib/session'
import { prisma } from '@/lib/db'

export default async function UserArea() {
  const session = await getSession()
  const user = session.userId
    ? await prisma.user.findUnique({ where: { id: session.userId } })
    : null

  if (!user) {
    return (
      <Link href="/login" className="border border-gray-600 px-3 py-1.5 text-white hover:border-gray-400">
        Войти
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <Link href="/profile" className="text-white hover:text-gray-300">@{user.nickname}</Link>
      <a href="/api/auth/logout" aria-label="Выйти" className="text-gray-500 hover:text-gray-200">
        Выйти
      </a>
    </div>
  )
}