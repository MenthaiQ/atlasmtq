'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import PhotoFeed from '@/components/PhotoFeed'
import NearTab from '@/components/NearTab'
import { mockPhotos, type Photo } from '@/lib/mock-photos'
import { useNow } from '@/lib/time'
import { todayScore } from '@/lib/ranking'

// Карта работает только в браузере, поэтому подключаем её без серверного рендеринга
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => <p className="mt-10 text-center text-gray-500">Загрузка карты…</p>,
})

const tabs = [
  { id: 'all', label: 'Все' },
  { id: 'today', label: 'Сегодня' },
  { id: 'near', label: 'Рядом' },
  { id: 'map', label: 'Карта' },
] as const

type TabId = (typeof tabs)[number]['id']

const filterTags = ['панельки', 'деревни', 'старые сооружения', 'пейзаж', 'другое']

export default function FeedTabs() {
  const [tab, setTab] = useState<TabId>('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const now = useNow()

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  let list: Photo[] = [...mockPhotos]
  if (tab === 'all') {
    list.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  }
  if (tab === 'today' && now !== null) {
    list.sort((a, b) => todayScore(b, now) - todayScore(a, now))
  }
  if (selectedTags.length > 0) {
    list = list.filter((p) => p.tags.some((t) => selectedTags.includes(t)))
  }

  const showFilters = tab === 'all' || tab === 'today'

  return (
    <>
      <nav className="mx-auto mt-5 flex max-w-6xl gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm ${
              tab === t.id ? 'bg-gray-200 text-black' : 'border border-gray-700 text-gray-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {showFilters && (
        <div className="mx-auto mt-4 flex max-w-6xl gap-2 overflow-x-auto pb-1">
          {filterTags.map((tag) => {
            const active = selectedTags.includes(tag)
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs ${
                  active ? 'bg-white text-black' : 'bg-[#262626] text-gray-400'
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
        <p className="mx-auto mt-10 max-w-6xl text-center text-gray-400">
          По этим тегам пока ничего нет.
        </p>
      ) : (
        <PhotoFeed photos={list} />
      )}
    </>
  )
}