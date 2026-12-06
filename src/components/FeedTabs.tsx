'use client'

import { useState } from 'react'
import PhotoFeed from '@/components/PhotoFeed'
import { mockPhotos, type Photo } from '@/lib/mock-photos'
import { useNow } from '@/lib/time'
import { todayScore } from '@/lib/ranking'

const tabs = [
  { id: 'all', label: 'Все' },
  { id: 'today', label: 'Сегодня' },
  { id: 'near', label: 'Рядом' },
] as const

type TabId = (typeof tabs)[number]['id']

export default function FeedTabs() {
  const [tab, setTab] = useState<TabId>('all')
  const now = useNow()

  let list: Photo[] = [...mockPhotos]
  if (tab === 'all') {
    list.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  }
  if (tab === 'today' && now !== null) {
    list.sort((a, b) => todayScore(b, now) - todayScore(a, now))
  }
  if (tab === 'near') {
    list = []
  }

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

      {tab === 'near' ? (
        <p className="mx-auto mt-10 max-w-6xl text-center text-gray-400">
          Вкладка «Рядом» появится, когда подключим геолокацию.
        </p>
      ) : (
        <PhotoFeed photos={list} />
      )}
    </>
  )
}