'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import PhotoFeed, { type FeedPhoto } from '@/components/PhotoFeed'
import NearTab from '@/components/NearTab'
import type { Photo } from '@/lib/mock-photos'
import { useNow } from '@/lib/time'
import { todayScore } from '@/lib/ranking'

// Карта работает только в браузере, поэтому подключаем её без серверного рендеринга
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <p className="mt-10 text-center text-xs uppercase tracking-widest text-gray-500">Загрузка карты…</p>
  ),
})

const tabs = [
  { id: 'all', label: 'Все' },
  { id: 'today', label: 'Сегодня' },
  { id: 'near', label: 'Рядом' },
  { id: 'map', label: 'Карта' },
] as const

type TabId = (typeof tabs)[number]['id']

const filterTags = ['панельки', 'деревни', 'старые сооружения', 'пейзаж', 'другое']

// Для расчёта «Сегодня» дополняем снимок полями, которых пока нет в базе
const withStats = (p: FeedPhoto): Photo =>
  ({ views: 0, saves: 0, lat: 0, lng: 0, ...p } as unknown as Photo)

export default function FeedTabs({
  photos,
  currentUser = null,
}: {
  photos: FeedPhoto[]
  currentUser?: string | null
}) {
  const [tab, setTab] = useState<TabId>('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const now = useNow()

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  let list: FeedPhoto[] = [...photos]
  if (tab === 'all') {
    list.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  }
  if (tab === 'today' && now !== null) {
    list.sort((a, b) => todayScore(withStats(b), now) - todayScore(withStats(a), now))
  }
  if (selectedTags.length > 0) {
    list = list.filter((p) => p.tags.some((t) => selectedTags.includes(t)))
  }

  const showFilters = tab === 'all' || tab === 'today'

  return (
    <>
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Лента фотографий</p>
      </div>

      <nav className="mx-auto mt-5 flex max-w-6xl gap-1 overflow-x-auto border-b border-gray-800 pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-4 py-2.5 text-xs uppercase tracking-widest transition ${
              tab === t.id
                ? 'border-white text-white'
                : 'border-transparent text-gray-500 hover:text-gray-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {showFilters && (
        <div className="mx-auto mt-4 flex max-w-6xl gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filterTags.map((tag) => {
            const active = selectedTags.includes(tag)
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`shrink-0 whitespace-nowrap border px-3 py-1 text-[11px] uppercase tracking-widest transition ${
                  active
                    ? 'border-white bg-white text-black'
                    : 'border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      )}

      {tab === 'near' ? (
        <NearTab />
      ) : tab === 'map' ? (
        <MapView />
      ) : list.length === 0 ? (
        <p className="mx-auto mt-10 max-w-6xl text-center text-sm text-gray-500">
          По этим тегам пока ничего нет.
        </p>
      ) : (
        <PhotoFeed photos={list} currentUser={currentUser} />
      )}
    </>
  )
}