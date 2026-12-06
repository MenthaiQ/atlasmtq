import FeedTabs from '@/components/FeedTabs'
import UploadButton from '@/components/UploadButton'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] px-4 pb-[calc(env(safe-area-inset-bottom)+6rem)] pt-[calc(env(safe-area-inset-top)+1rem)] text-gray-200">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-xl font-bold text-white">Атлас русской хтони</h1>
        <button
          title="Вход появится позже"
          className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-200 hover:border-gray-500"
        >
          Войти
        </button>
      </header>

      <FeedTabs />

      <UploadButton />
    </main>
  )
}