export type City = {
  name: string
  region: string
  lat: number
  lng: number
}

export const cities: City[] = [
  { name: 'Пермь', region: 'Пермский край', lat: 58.0105, lng: 56.2294 },
  { name: 'Вологда', region: 'Вологодская область', lat: 59.2205, lng: 39.8915 },
  { name: 'Псков', region: 'Псковская область', lat: 57.8136, lng: 28.3496 },
  { name: 'Екатеринбург', region: 'Свердловская область', lat: 56.8389, lng: 60.6057 },
  { name: 'Калининград', region: 'Калининградская область', lat: 54.7104, lng: 20.4522 },
  { name: 'Владивосток', region: 'Приморский край', lat: 43.1155, lng: 131.8855 },
]

// Расстояние между двумя точками в километрах (формула гаверсинуса)
export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(bLat - aLat)
  const dLng = toRad(bLng - aLng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}