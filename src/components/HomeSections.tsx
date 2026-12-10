'use client'

import { useState } from 'react'
import FeedTabs from '@/components/FeedTabs'

const sections = [
  { id: 'feed', label: 'Лента фотографий' },
  { id: 'about', label: 'О проекте' },
] as const

export default function HomeSections() {
  const [active, setActive] = useState<(typeof sections)[number]['id']>('feed')

  return (
    <section className="mx-auto mt-8 max-w-6xl">
      <div className="flex gap-2 border-b border-gray-800 pb-3">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`px-4 py-2 text-xs uppercase tracking-widest ${
              active === s.id
                ? 'border border-gray-400 text-white'
                : 'border border-transparent text-gray-500 hover:text-gray-300'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {active === 'feed' && (
        <div id="feed" className="mt-6">
          <FeedTabs />
        </div>
      )}

      {active === 'about' && (
        <div id="about" className="mt-6 max-w-2xl space-y-4 text-gray-300">
          <h2 className="text-2xl font-bold text-white">О проекте</h2>
          <p>
            Коллективный архив русского сумрачного ощущения: панельные массивы, тихие деревни,
            заброшенные остановки. Каждый снимок сделан людьми, которые почувствовали место.
          </p>
          <p>Полный текст о проекте появится здесь позже.</p>
        </div>
      )}
    </section>
  )
}