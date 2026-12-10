import FeedTabs from '@/components/FeedTabs'

export default function HomeSections() {
  return (
    <div className="mx-auto mt-4 max-w-6xl">
      <section id="feed" className="scroll-mt-6 border-t border-gray-800 pt-10">
        <FeedTabs />
      </section>

      <section id="about" className="scroll-mt-6 border-t border-gray-800 pt-16 mt-16">
        <div className="max-w-2xl space-y-4 text-gray-300">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">О проекте</p>
          <h2 className="text-2xl font-bold text-white">Исследование русской тоски</h2>
          <p>
            Коллективный архив русского сумрачного ощущения: панельные массивы, тихие деревни,
            заброшенные остановки. Каждый снимок сделан людьми, которые почувствовали место.
          </p>
          <p>Полный текст о проекте появится здесь позже.</p>
        </div>
      </section>
    </div>
  )
}