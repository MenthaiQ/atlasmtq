import { createHash } from 'crypto'

const FAKE_DOMAINS = ['gmail.com', 'mail.ru', 'yandex.ru', 'outlook.com']

export function maskEmail(email: string): string 
  const [name, domain] = email.split('@')
  if (!name || !domain) return email
  if (name.length <= 4) return `${name[0]}***@${domain}`
  return `${name.slice(0, 2)}${'*'.repeat(name.length - 4)}${name.slice(-2)}@${domain}`

export function fakeMaskedEmail(identifier: string): string {
  const h = createHash('sha256').update(identifier).digest('hex')
  const letters = 'abcdefghijklmnopqrstuvwxyz'
  const len = 6 + (parseInt(h.slice(0, 2), 16) % 7)
  let name = ''
  for (let i = 0; i < len; i++) {
    name += letters[parseInt(h.slice(2 + i * 2, 4 + i * 2), 16) % 26]
  }
  const domain = FAKE_DOMAINS[parseInt(h.slice(-2), 16) % FAKE_DOMAINS.length]
  return maskEmail(`${name}@${domain}`)
}  