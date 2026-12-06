import { createHash, createHmac, timingSafeEqual } from 'crypto'

// Вход через виджет на обычной странице
export function verifyTelegramAuth(data: Record<string, string>): boolean {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const { hash, ...rest } = data
  if (!token || !hash) return false

  const checkString = Object.keys(rest)
    .sort()
    .map((k) => `${k}=${rest[k]}`)
    .join('\n')

  const secret = createHash('sha256').update(token).digest()
  const computed = createHmac('sha256', secret).update(checkString).digest('hex')

  const a = Buffer.from(computed)
  const b = Buffer.from(hash)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false

  const ageSeconds = Date.now() / 1000 - Number(rest.auth_date)
  return ageSeconds < 86400
}

// Вход через Mini App: данные приходят из Telegram внутри приложения
export function verifyWebAppInitData(initData: string): Record<string, string> | null {
  const token = process.env.TELEGRAM_BOT_TOKEN
  if (!token) return null

  const params = new URLSearchParams(initData)
  const hash = params.get('hash')
  if (!hash) return null
  params.delete('hash')

  const checkString = [...params.keys()]
    .sort()
    .map((k) => `${k}=${params.get(k)}`)
    .join('\n')

  const secret = createHmac('sha256', 'WebAppData').update(token).digest()
  const computed = createHmac('sha256', secret).update(checkString).digest('hex')
  if (computed !== hash) return null

  const authDate = Number(params.get('auth_date'))
  if (Date.now() / 1000 - authDate > 86400) return null

  return Object.fromEntries(params.entries())
}