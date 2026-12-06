import { mockPhotos } from '@/lib/mock-photos'

const tabs = ['Все', 'Сегодня', 'Рядом']

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] px-4 pb-[env(safe-area-inset-bottom)] pt-[calc(env(safe-area-inset-top)+1rem)] text-gray-200">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold text-white">Атлас русской хтони</h1>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black">
          + Снимок
        </button>
      </header>

      <nav className="mx-auto mt-5 flex max-w-6xl gap-2 overflow-x-auto pb-1">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm ${
              i === 0 ? 'bg-gray-200 text-black' : 'border border-gray-700 text-gray-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      <section className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockPhotos.map((photo) => (
          <article key={photo.id} className="overflow-hidden rounded-xl bg-[#1b1b1b]">
            <div className="aspect-[4/3] w-full" style={{ background: photo.background }} />
            <div className="p-4">
              <h2 className="font-medium text-white">{photo.title}</h2>
              <p className="mt-1 text-sm text-gray-400">
                {photo.region} · @{photo.author}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {photo.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#262626] px-2.5 py-0.5 text-xs text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}