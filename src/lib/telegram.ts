import { createHash, createHmac, timingSafeEqual } from 'crypto'

export function verifyTelegramAuth(data: Record<string, string>): boolean {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const { hash, ...rest } = data
  if (!token || !hash) return false

  // Telegram подписывает данные: строка из пар key=value, отсортированных по ключу
  const checkString = Object.keys(rest)
    .sort()
    .map((k) => `${k}=${rest[k]}`)
    .join('\n')

  const secret = createHash('sha256').update(token).digest()
  const computed = createHmac('sha256', secret).update(checkString).digest('hex')

  const a = Buffer.from(computed)
  const b = Buffer.from(hash)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false

  // Вход действителен сутки
  const ageSeconds = Date.now() / 1000 - Number(rest.auth_date)
  return ageSeconds < 86400
}