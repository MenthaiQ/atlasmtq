import type { Photo } from '@/lib/mock-photos'

// (просмотры + 3 × сохранения + 1) × e^(−возраст в часах / 36)
export function todayScore(photo: Photo, now: number): number {
  const ageHours = Math.max(0, (now - Date.parse(photo.publishedAt)) / 3600000)
  return (photo.views + 3 * photo.saves + 1) * Math.exp(-ageHours / 36)
}