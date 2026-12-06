import { useEffect, useState } from 'react'

function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few
  return many
}

// Текст вида «3 ч назад». Возвращает пустую строку, пока текущее время не известно
export function relativeTime(iso: string, now: number | null): string {
  if (now === null) return ''
  const diffMin = Math.max(0, Math.floor((now - Date.parse(iso)) / 60000))
  if (diffMin < 1) return 'только что'
  if (diffMin < 60) return `${diffMin} мин назад`
  const h = Math.floor(diffMin / 60)
  if (h < 24) return `${h} ${plural(h, 'час', 'часа', 'часов')} назад`
  const d = Math.floor(h / 24)
  if (d < 7) return `${d} ${plural(d, 'день', 'дня', 'дней')} назад`
  if (d < 30) return `${Math.floor(d / 7)} нед. назад`
  return `${Math.floor(d / 30)} мес. назад`
}

// Текущее время, которое обновляется раз в 30 секунд.
// Сначала null, чтобы не было расхождения между сервером и браузером при загрузке.
export function useNow(intervalMs = 30000): number | null {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}