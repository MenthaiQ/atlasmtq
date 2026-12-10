import { createHash } from 'crypto'

export function maskEmail(email: string): string {
  const [name, domain] = email.split('@')
  if (!name || !domain) return email
  if (name.length <= 4) return `${name[0]}***@${domain}`
  return `${name.slice(0, 2)}${'*'.repeat(name.length - 4)}${name.slice(-2)}@${domain}`
}

export function fakeMaskedEmail(identifier: string): string {
  const h = createHash('sha256').update(identifier).digest('hex')
  const name = h.slice(0, 6)
  return `${name.slice(0, 2)}${'*'.repeat(2)}${name.slice(-2)}@gmail.com`
}