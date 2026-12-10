import { randomBytes, scrypt as scryptCb, timingSafeEqual } from 'crypto'

function scrypt(password: string, salt: string, keylen: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scryptCb(password, salt, keylen, (err, key) => (err ? reject(err) : resolve(key)))
  })
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex')
  const key = await scrypt(password, salt, 64)
  return `${salt}:${key.toString('hex')}`
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hex] = stored.split(':')
  if (!salt || !hex) return false
  const key = await scrypt(password, salt, 64)
  const expected = Buffer.from(hex, 'hex')
  return expected.length === key.length && timingSafeEqual(key, expected)
}

// Минимум 8 символов, есть буквы и цифры, не из популярного списка
const COMMON = ['password', 'qwerty', '12345678', '11111111', 'password1', 'qwerty123', 'iloveyou']

export function checkPasswordStrength(password: string): string | null {
  if (password.length < 8) return 'Пароль не короче 8 символов'
  if (!/[a-zA-Zа-яА-ЯёЁ]/.test(password) || !/\d/.test(password)) {
    return 'Пароль должен содержать буквы и цифры'
  }
  if (COMMON.includes(password.toLowerCase())) return 'Этот пароль слишком простой'
  return null
}