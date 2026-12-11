import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const login = searchParams.get('login')?.trim() ?? ''
  const email = searchParams.get('email')?.trim().toLowerCase() ?? ''

  const result: { loginTaken?: boolean; emailTaken?: boolean } = {}

  if (login) {
    const found = await prisma.user.findUnique({ where: { login } })
    result.loginTaken = !!found
  }

  if (email) {
    const found = await prisma.user.findUnique({ where: { email } })
    result.emailTaken = !!found
  }

  return NextResponse.json(result)
}