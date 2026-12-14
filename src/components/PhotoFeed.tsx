'use client'

import { useEffect, useRef, useState } from 'react'
import { relativeTime, useNow } from '@/lib/time'
import PhotoMenu from '@/components/PhotoMenu'

// Общий тип для снимков из базы и из моков
export type FeedPhoto = {
  id: string
  title: string
  description?: string
  region: string
  author: string
  tags: string[]
  publishedAt: string
  background?: string
  imageUrl?: string | null
}

// Карточка: фото заполняет ячейку и обрезается (cover)
export function photoCoverStyle(p: FeedPhoto): React.CSSProperties {
  if (p.imageUrl) {
    return {
      backgroundImage: `url(${p.imageUrl})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  }
  return { background: p.background }
}

// Окно просмотра: фото показывается целиком (contain), без обрезки
export function photoViewerStyle(p: FeedPhoto): React.CSSProperties {
  if (p.imageUrl) {
    return {
      backgroundImage: `url(${p.imageUrl})`,
      backgroundSize: 'contain',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }
  }
  return { background: p.background }
}

export default function PhotoFeed({
  photos,
  currentUser = null,
}: {
  photos: FeedPhoto[]
  currentUser?: string | null
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const now = useNow()

  return (
    <>
      <section className="mx-auto mt-6 grid max-w-6xl grid-cols-3 gap-px sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => {
          const isOwn = currentUser !== null && photo.author === currentUser
          return (
            <div
              key={photo.id}
              className="group relative flex flex-col bg-[#16171b] transition hover:bg-[#1c1d22]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="flex flex-1 flex-col text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <div
                    className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
                    style={photoCoverStyle(photo)}
                  />
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <span className="block truncate text-sm font-bold text-white sm:text-base">
                    {photo.title}
                  </span>
                  <span className="mt-1 hidden truncate text-xs text-gray-400 sm:block">
                    {photo.region} · @{photo.author}
                  </span>

                  <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                    {photo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-gray-700 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="mt-auto hidden pt-3 text-[10px] uppercase tracking-widest text-gray-600 sm:block">
                    {relativeTime(photo.publishedAt, now)}
                  </span>
                </div>
              </button>

            {isOwn && (
              <PhotoMenu photoId={photo.id} className="absolute right-1.5 top-1.5 z-10 sm:right-3 sm:top-3" />
            )}
            </div>
          )
        })}
      </section>

      {activeIndex !== null && (
        <PhotoViewer
          photos={photos}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
          now={now}
          currentUser={currentUser}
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
  currentUser = null,
}: {
  photos: FeedPhoto[]
  index: number
  onIndexChange: (i: number) => void
  onClose: () => void
  now: number | null
  currentUser?: string | null
}) {
  const photo = photos[index]
  const [direction, setDirection] = useState<1 | -1>(1)
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({})
  const [ratio, setRatio] = useState(4 / 3)
  const liked = !!likedIds[photo.id]
  const touchStartX = useRef<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

// При смене фото окно прокручивается наверх, чтобы не оставаться на комментариях
useEffect(() => {
  scrollRef.current?.scrollTo({ top: 0 })
}, [photo.id])
  const isOwn = currentUser !== null && photo.author === currentUser

  // Узнаём пропорции снимка, чтобы рамка под них и подстраивалась
  useEffect(() => {
    setRatio(4 / 3)
    if (!photo.imageUrl) return
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (!cancelled && img.naturalWidth && img.naturalHeight) {
        setRatio(img.naturalWidth / img.naturalHeight)
      }
    }
    img.src = photo.imageUrl
    return () => {
      cancelled = true
    }
  }, [photo.imageUrl])

  // Переменные для CSS: пропорция и высота кадра на компьютере.
  // Высота не больше 80vh, а ширина кадра + панель не больше 80vw.
  const viewerVars = {
    '--r': String(ratio),
    '--h': `min(80vh, calc((80vw - 380px) / ${ratio}))`,
  } as React.CSSProperties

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
        className={`border px-4 py-2 text-xs uppercase tracking-widest transition ${
          liked ? 'border-white bg-white text-black' : 'border-gray-700 text-gray-300 hover:border-gray-500'
        }`}
      >
        {liked ? '♥ Нравится' : '♡ Нравится'}
      </button>
      <button
        onClick={share}
        className="border border-gray-700 px-4 py-2 text-xs uppercase tracking-widest text-gray-300 transition hover:border-gray-500"
      >
        Поделиться
      </button>
    </div>
  )

  const authorBlock = (
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-gray-700 bg-[#1b1b1b] text-lg font-medium text-white">
        {photo.author.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-white">@{photo.author}</p>
        <p className="text-sm leading-snug text-gray-400">{photo.region}</p>
      </div>
      {isOwn ? (
        <PhotoMenu photoId={photo.id} onDeleted={onClose} className="shrink-0" />
      ) : (
        <button
          disabled
          title="Подписки появятся позже"
          className="shrink-0 whitespace-nowrap border border-gray-700 px-3 py-1.5 text-xs uppercase tracking-widest text-gray-500"
        >
          Подписаться
        </button>
      )}
    </div>
  )

  return (
    <div
      onClick={onClose}
      className="zoom-in fixed inset-0 z-50 flex items-center justify-center bg-black/85 md:p-6"
    >
      <div
        ref={scrollRef}
        onClick={(e) => e.stopPropagation()}
        style={viewerVars}
        className="relative flex h-full w-full flex-col overflow-y-auto overscroll-contain bg-black md:h-auto md:w-auto md:max-w-[96vw] md:flex-row md:overflow-hidden md:border md:border-gray-800"
      >
        {/* Полоса сверху только на телефоне: сдвигает кадр вниз */}
        <div className="h-[max(env(safe-area-inset-top),2.5rem)] w-full shrink-0 bg-black md:hidden" />

        {/* На компьютере кнопку закрытия переносим на кадр слева, чтобы она не мешала панели автора */}
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-gray-700 bg-black/70 text-lg text-white hover:border-gray-500 md:left-3 md:right-auto"
        >
          ×
        </button>

        {/* Кадр: на телефоне по ширине с пропорциями снимка, на компьютере по высоте */}
        <div
          className="relative shrink-0 overflow-hidden aspect-[var(--r)] w-full md:aspect-auto md:h-[var(--h)] md:w-[calc(var(--h)*var(--r))]"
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
            className={`h-full w-full ${direction > 0 ? 'slide-from-right' : 'slide-from-left'}`}
            style={photoViewerStyle(photo)}
          />
          <button
            onClick={() => step(-1)}
            className="absolute left-4 top-1/2 hidden -translate-y-1/2 border border-gray-700 bg-black/70 px-3 py-2 text-white hover:border-gray-500 md:block"
          >
            ←
          </button>
          <button
            onClick={() => step(1)}
            className="absolute right-4 top-1/2 hidden -translate-y-1/2 border border-gray-700 bg-black/70 px-3 py-2 text-white hover:border-gray-500 md:block"
          >
            →
          </button>
        </div>

        {/*
          Блок информации. На телефоне он «растворяется» (contents), и его части
          становятся элементами общей колонки, которые расставляются через order.
          На компьютере это правая панель высотой с кадр.
        */}
        <div className="contents md:flex md:h-[var(--h)] md:w-[380px] md:shrink-0 md:flex-col md:gap-5 md:overflow-y-auto md:border-l md:border-gray-800 md:bg-[#16171b] md:p-6">
          <div className="order-2 shrink-0 md:hidden">{actionBar('px-4 pt-4')}</div>

          <div className="order-3 shrink-0 px-4 pt-4 md:order-none md:px-0 md:pt-0">
            {authorBlock}
          </div>

          <div className="order-4 shrink-0 px-4 md:order-none md:px-0">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="min-w-0 text-lg font-bold text-white">{photo.title}</h2>
              <span className="shrink-0 whitespace-nowrap text-[10px] uppercase tracking-widest text-gray-600">
                {relativeTime(photo.publishedAt, now)}
              </span>
            </div>
            {photo.description && <p className="mt-2 text-sm leading-relaxed text-gray-400">{photo.description}</p>}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {photo.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-gray-700 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gray-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="order-6 hidden shrink-0 md:order-none md:block">{actionBar('')}</div>

          <div className="order-5 shrink-0 px-4 pb-6 md:order-none md:px-0 md:pb-0">
            <p className="mb-2 text-xs uppercase tracking-widest text-gray-500">Комментарии</p>
            <textarea
              disabled
              placeholder="Комментарии появятся позже"
              className="w-full border border-gray-800 bg-[#1b1b1b] p-3 text-sm text-gray-500"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}