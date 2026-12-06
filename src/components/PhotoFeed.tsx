'use client'

import { useEffect, useState } from 'react'
import type { Photo } from '@/lib/mock-photos'

export default function PhotoFeed({ photos }: { photos: Photo[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <>
      <section className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            onClick={() => setActiveIndex(index)}
            className="overflow-hidden rounded-xl bg-[#1b1b1b] text-left"
          >
            <div className="aspect-[4/3] w-full" style={{ background: photo.background }} />
            <div className="p-4">
              <span className="block font-medium text-white">{photo.title}</span>
              <span className="mt-1 block text-sm text-gray-400">
                {photo.region} · @{photo.author}
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {photo.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#262626] px-2.5 py-0.5 text-xs text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </section>

      {activeIndex !== null && (
        <PhotoViewer
          key={photos[activeIndex].id}
          photos={photos}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  )
}

function PhotoViewer({
  photos,
  index,
  onIndexChange,
  onClose,
}: {
  photos: Photo[]
  index: number
  onIndexChange: (i: number) => void
  onClose: () => void
}) {
  const photo = photos[index]
  const [liked, setLiked] = useState(false)

  const prev = () => onIndexChange((index - 1 + photos.length) % photos.length)
  const next = () => onIndexChange((index + 1) % photos.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onIndexChange((index - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, photos.length, onClose, onIndexChange])

  const share = async () => {
    const url = window.location.href
    if (navigator.share) {
      await navigator.share({ title: photo.title, url })
    } else {
      await navigator.clipboard.writeText(url)
      alert('Ссылка скопирована')
    }
  }

  const ActionBar = ({ className }: { className: string }) => (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        onClick={() => setLiked((v) => !v)}
        className={`rounded-lg border px-4 py-2 text-sm ${
          liked ? 'border-white bg-white text-black' : 'border-gray-700 text-gray-300'
        }`}
      >
        {liked ? '♥ Нравится' : '♡ Нравится'}
      </button>
      <button onClick={share} className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300">
        Поделиться
      </button>
    </div>
  )

  const Author = () => (
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2a2a2a] text-lg font-medium text-white">
        {photo.author.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-white">@{photo.author}</p>
        <p className="break-words text-sm leading-snug text-gray-400">{photo.region}</p>
      </div>
      <button
        disabled
        title="Подписки появятся позже"
        className="shrink-0 whitespace-nowrap rounded-lg border border-gray-700 px-3 py-1.5 text-sm text-gray-500"
      >
        Подписаться
      </button>
    </div>
  )

  return (
    // Затемнённый фон: клик по нему закрывает окно
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
    >
      {/* Само окно: на телефоне во весь экран, на компьютере 80% ширины и высоты */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full flex-col overflow-y-auto bg-[#111111] md:h-[80vh] md:w-[80vw] md:flex-row md:overflow-hidden md:rounded-2xl"
      >
                <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-lg text-white hover:bg-black/80"
        >
          ×
        </button>

        {/* Кадр */}
        <div className="relative md:flex md:flex-1 md:items-center md:justify-center md:bg-black">
          <div
            className="aspect-[4/3] w-full md:aspect-auto md:h-full"
            style={{ background: photo.background }}
          />
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-white md:block"
          >
            ←
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-white md:block"
          >
            →
          </button>
        </div>

        {/* На телефоне: действия сразу под кадром */}
        <ActionBar className="px-4 pt-4 md:hidden" />

        {/* Информация */}
        <div className="flex flex-col gap-5 p-4 md:w-[380px] md:shrink-0 md:overflow-y-auto md:border-l md:border-gray-800 md:bg-[#161616] md:p-6">
          <Author />

          <div>
            <h2 className="text-lg font-semibold text-white">{photo.title}</h2>
            {photo.description && <p className="mt-2 text-gray-400">{photo.description}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              {photo.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#262626] px-2.5 py-0.5 text-xs text-gray-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* На компьютере: действия внизу блока информации */}
          <ActionBar className="hidden md:flex" />

          <div>
            <p className="mb-2 text-sm text-gray-500">Комментарии</p>
            <textarea
              disabled
              placeholder="Комментарии появятся позже"
              className="w-full rounded-lg border border-gray-800 bg-[#1b1b1b] p-3 text-sm text-gray-500"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}