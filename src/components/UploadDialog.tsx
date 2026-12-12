'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

// Пока короткий список для проверки. Полный список субъектов РФ добавим позже.
const regions = [
  'Вологодская область',
  'Калининградская область',
  'Приморский край',
  'Пермский край',
  'Псковская область',
  'Свердловская область',
  'Москва',
  'Санкт-Петербург',
]

export default function UploadDialog({ file, onClose }: { file: File; onClose: () => void }) {
  const router = useRouter()
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [previewFailed, setPreviewFailed] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [region, setRegion] = useState('')
  const [city, setCity] = useState('')
  const [geo, setGeo] = useState<'exact' | 'radius' | 'feed'>('exact')
  const [radiusKm, setRadiusKm] = useState(3)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Превью создаём и освобождаем вместе с файлом
  useEffect(() => {
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setPreviewFailed(false)
    return () => URL.revokeObjectURL(url)
  }, [file])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const canSubmit = title.trim().length > 0 && region.length > 0 && !submitting

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return

    setSubmitting(true)
    setError('')

    const data = new FormData()
    data.append('file', file)
    data.append('title', title.trim())
    data.append('description', description.trim())
    data.append('region', region)
    data.append('city', city.trim())
    data.append('geo', geo)
    data.append('radiusKm', String(radiusKm))

    try {
      const res = await fetch('/api/photos', { method: 'POST', body: data })
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(body.error ?? 'Не удалось опубликовать снимок. Попробуйте ещё раз.')
        setSubmitting(false)
        return
      }
      onClose()
      router.refresh()
    } catch {
      setError('Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.')
      setSubmitting(false)
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 zoom-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full overflow-y-auto overscroll-contain bg-[#111111] pt-12 md:h-auto md:max-h-[90vh] md:w-[min(90vw,900px)] md:rounded-2xl md:pt-0"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-lg text-white hover:bg-black/80"
        >
          ×
        </button>

        <form onSubmit={submit} className="flex flex-col gap-6 p-5 md:flex-row md:p-8">
          {/* Превью */}
          <div className="md:w-1/2">
            <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-[#1b1b1b]">
              {previewUrl && !previewFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt=""
                  onError={() => setPreviewFailed(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <p className="px-4 text-center text-sm text-gray-500">
                  Превью недоступно для этого формата. Снимок всё равно будет загружен.
                </p>
              )}
            </div>
            <p className="mt-2 text-xs text-gray-500">{file.name}</p>
          </div>

          {/* Поля */}
          <div className="flex flex-col gap-5 md:w-1/2">
            <h2 className="text-lg font-semibold text-white">Добавить снимок</h2>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm text-gray-300">Название *</span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={120}
                disabled={submitting}
                placeholder="Например: Панелька на закате"
                className="rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm text-gray-300">Описание</span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={300}
                rows={3}
                disabled={submitting}
                placeholder="Одна фраза о том, что вы почувствовали"
                className="rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="text-sm text-gray-300">Место</span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                disabled={submitting}
                className="rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white"
              >
                <option value="">Выберите регион *</option>
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                maxLength={80}
                disabled={submitting}
                placeholder="Город или населённый пункт"
                className="mt-2 rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white placeholder:text-gray-600"
              />
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-1 text-sm text-gray-300">Геометка</legend>
              {[
                { value: 'exact', label: 'Точная: место видно на карте' },
                { value: 'radius', label: 'Круг: место указано примерно' },
                { value: 'feed', label: 'Только в ленте: без карты' },
              ].map((o) => (
                <label key={o.value} className="flex items-center gap-2 text-sm text-gray-200">
                  <input
                    type="radio"
                    name="geo"
                    value={o.value}
                    checked={geo === o.value}
                    disabled={submitting}
                    onChange={() => setGeo(o.value as 'exact' | 'radius' | 'feed')}
                  />
                  {o.label}
                </label>
              ))}
              {geo === 'radius' && (
                <select
                  value={radiusKm}
                  onChange={(e) => setRadiusKm(Number(e.target.value))}
                  disabled={submitting}
                  className="mt-1 rounded-lg border border-gray-800 bg-[#1b1b1b] px-3 py-2 text-white"
                >
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      Радиус {r} км
                    </option>
                  ))}
                </select>
              )}
            </fieldset>

            {error && <p className="text-sm text-red-300">{error}</p>}

            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-2 rounded-lg bg-white px-5 py-3 font-medium text-black disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-400"
            >
              {submitting ? 'Публикуем…' : 'Опубликовать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}