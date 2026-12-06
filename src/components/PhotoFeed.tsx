'use client'

import { useEffect, useRef, useState } from 'react'
import type { Photo } from '@/lib/mock-photos'
import { relativeTime, useNow } from '@/lib/time'

export default function PhotoFeed({ photos }: { photos: Photo[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const now = useNow()

  return (
    <>
      <section className="mx-auto mt-6 grid max-w-6xl grid-cols-3 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            onClick={() => setActiveIndex(index)}
            className="relative overflow-hidden rounded-xl bg-[#1b1b1b] text-left"
          >
            <div className="aspect-[4/3] w-full" style={{ background: photo.background }} />
            <div className="p-2 sm:p-4">
              <span className="block truncate text-xs font-medium text-white sm:text-base">{photo.title}</span>
              <span className="mt-1 hidden truncate text-sm text-gray-400 sm:block">
                {photo.region} · @{photo.author}
              </span>
              <div className="mt-2 hidden flex-wrap gap-2 pr-16 sm:flex">
                {photo.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#262626] px-2.5 py-0.5 text-xs text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="absolute bottom-2 right-2 hidden text-[10px] text-gray-500 sm:bottom-4 sm:right-4 sm:block sm:text-xs">
              {relativeTime(photo.publishedAt, now)}
            </span>
          </button>
        ))}
      </section>

      {activeIndex !== null && (
        <PhotoViewer
          photos={photos}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
          now={now}
        />
      )}
    </>
  )
}

export function PhotoViewer({
  photos,
  index,
  onIndexChange,
  onClose,
  now,
}: {
  photos: Photo[]
  index: number
  onIndexChange: (i: number) => void
  onClose: () => void
  now: number | null
}) {
  const photo = photos[index]
  const [direction, setDirection] = useState<1 | -1>(1)
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({})
  const liked = !!likedIds[photo.id]
  const touchStartX = useRef<number | null>(null)

  const step = (s: 1 | -1) => {
    setDirection(s)
    onIndexChange((index + s + photos.length) % photos.length)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') {
        setDirection(-1)
        onIndexChange((index - 1 + photos.length) % photos.length)
      }
      if (e.key === 'ArrowRight') {
        setDirection(1)
        onIndexChange((index + 1) % photos.length)
      }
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

  const actionBar = (className: string) => (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        onClick={() => setLikedIds((v) => ({ ...v, [photo.id]: !v[photo.id] }))}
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

  const authorBlock = (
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
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 zoom-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full flex-col overflow-y-auto overscroll-contain bg-black md:h-[80vh] md:w-[80vw] md:flex-row md:overflow-hidden md:rounded-2xl"
      >
        {/* Полоса сверху только на телефоне: сдвигает кадр вниз */}
        <div className="h-[max(env(safe-area-inset-top),2.5rem)] w-full shrink-0 bg-black md:hidden" />

        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-lg text-white hover:bg-black/80"
        >
          ×
        </button>

        {/* Кадр: на телефоне сверху, на компьютере слева */}
        <div
          className="relative shrink-0 overflow-hidden md:flex md:flex-1 md:items-center md:justify-center md:bg-black"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return
            const dx = e.changedTouches[0].clientX - touchStartX.current
            touchStartX.current = null
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
          }}
        >
          <div
            key={photo.id}
            className={`aspect-[4/3] w-full md:aspect-auto md:h-full ${
              direction > 0 ? 'slide-from-right' : 'slide-from-left'
            }`}
            style={{ background: photo.background }}
          />
          <button
            onClick={() => step(-1)}
            className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-white md:block"
          >
            ←
          </button>
          <button
            onClick={() => step(1)}
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-white md:block"
          >
            →
          </button>
        </div>

        {/*
          Блок информации. На телефоне он «растворяется» (contents), и его части
          становятся элементами общей колонки, которые расставляются через order.
          На компьютере это обычная правая панель.
        */}
        <div className="contents md:flex md:w-[380px] md:shrink-0 md:flex-col md:gap-5 md:overflow-y-auto md:border-l md:border-gray-800 md:bg-[#161616] md:p-6">
          <div className="order-2 shrink-0 md:hidden">{actionBar('px-4 pt-4')}</div>

          <div className="order-3 shrink-0 px-4 pt-4 md:order-none md:px-0 md:pt-0 md:pr-14">
            {authorBlock}
          </div>

          <div className="order-4 shrink-0 px-4 md:order-none md:px-0">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="min-w-0 text-lg font-semibold text-white">{photo.title}</h2>
              <span className="shrink-0 whitespace-nowrap text-sm text-gray-500">
                {relativeTime(photo.publishedAt, now)}
              </span>
            </div>
            {photo.description && <p className="mt-2 text-gray-400">{photo.description}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              {photo.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-[#262626] px-2.5 py-0.5 text-xs text-gray-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="order-6 hidden shrink-0 md:order-none md:block">{actionBar('')}</div>

          <div className="order-5 shrink-0 px-4 pb-6 md:order-none md:px-0 md:pb-0">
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