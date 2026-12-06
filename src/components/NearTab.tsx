'use client'

import { useEffect, useMemo, useState } from 'react'
import PhotoFeed from '@/components/PhotoFeed'
import { cities, distanceKm, type City } from '@/lib/cities'
import { mockPhotos, type Photo } from '@/lib/mock-photos'

const STORAGE_KEY = 'atlas-city'
const RADIUS_KM = 10
const FALLBACK_KM = 50

export default function NearTab() {
  const [city, setCity] = useState<City | null>(null)
  const [query, setQuery] = useState('')
  const [loaded, setLoaded] = useState(false)

  // Читаем сохранённый город после загрузки, чтобы не было расхождения сервера и браузера
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) setCity(cities.find((c) => c.name === saved) ?? null)
    setLoaded(true)
  }, [])

  const choose = (c: City) => {
    localStorage.setItem(STORAGE_KEY, c.name)
    setCity(c)
    setQuery('')
  }

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setCity(null)
  }

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return cities.filter((c) => c.name.toLowerCase().startsWith(q)).slice(0, 6)
  }, [query])

  if (!loaded) return null

  if (!city) {
    return (
      <div className="mx-auto mt-10 max-w-md">
        <label className="flex flex-col gap-2">
          <span className="text-gray-300">Укажите город, чтобы увидеть снимки рядом</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например: Пермь"
            className="rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600"
          />
        </label>
        {suggestions.length > 0 && (
          <ul className="mt-2 overflow-hidden rounded-lg border border-gray-800">
            {suggestions.map((c) => (
              <li key={c.name}>
                <button
                  onClick={() => choose(c)}
                  className="w-full px-3 py-2 text-left text-gray-200 hover:bg-[#262626]"
                >
                  {c.name} <span className="text-sm text-gray-500">{c.region}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  const withDistance = mockPhotos
    .filter((p) => p.geo !== 'feed')
    .map((p) => ({ photo: p, km: distanceKm(city.lat, city.lng, p.lat, p.lng) }))
    .sort((a, b) => a.km - b.km)

  const inRadius = withDistance.filter((x) => x.km <= RADIUS_KM).map((x) => x.photo)
  const nearest = withDistance[0]

  return (
    <div className="mt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between text-sm text-gray-400">
        <span>Рядом с: {city.name}</span>
        <button onClick={reset} className="text-gray-500 underline hover:text-gray-300">
          Сменить город
        </button>
      </div>

      {inRadius.length > 0 ? (
        <PhotoFeed photos={inRadius} />
      ) : nearest && nearest.km <= FALLBACK_KM ? (
        <div className="mx-auto mt-8 max-w-md text-center">
          <p className="text-gray-400">
            Рядом пока пусто, но в {Math.round(nearest.km)} км есть снимки. Посмотрите их ниже или станьте первым здесь.
          </p>
          <PhotoFeed photos={[nearest.photo]} />
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-md text-center">
          <h2 className="text-lg font-semibold text-white">Здесь ещё никто не был</h2>
          <p className="mt-2 text-gray-400">
            Вокруг {city.name} пока нет ни одного снимка. Может, именно вы найдёте здесь то, что стоит показать другим.
          </p>
          <button className="mt-5 rounded-lg bg-white px-5 py-2.5 font-medium text-black">
            Стать первым
          </button>
          <p className="mt-2 text-xs text-gray-500">Кнопка откроет форму загрузки с уже выбранным городом.</p>
        </div>
      )}
    </div>
  )
}