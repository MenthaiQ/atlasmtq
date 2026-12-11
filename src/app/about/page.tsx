import Link from 'next/link'

const cards = [
  {
    num: '01 / ЭСТЕТИКА',
    title: 'Постсоветская уединенность',
    text: 'Осмысление пространства через тишину спальных окраин, монохромные горизонты и поэтику типовых кварталов, застывших вне времени.',
  },
  {
    num: '02 / АРХИВ',
    title: 'Тихий свет меланхолии',
    text: 'Фиксация ускользающего состояния: от одиноких изб в глубинке до заиндевевших промышленных остановок и незримых северных дорог.',
  },
  {
    num: '03 / СООБЩЕСТВО',
    title: 'Коллективный архив',
    text: 'Совместное наполнение ленты фотографий и карты живыми снимками мест, где время будто приостановило свой привычный ход.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0d0e11] px-4 py-16 text-gray-200">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>

        <p className="mt-10 text-xs uppercase tracking-[0.3em] text-gray-500">Концепт</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
          Исследование локального пейзажа и русской тоски
        </h1>
        <p className="mt-6 max-w-2xl text-gray-400">
          «Атлас русской тоски» — это пользовательская платформа и интерактивный архив, посвящённые документированию
          светлой печали региональных ландшафтов, панельной архитектуры, тихих деревянных строений и затерянных
          поселков по всей России.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="border border-gray-800 bg-[#16171b] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500">{c.num}</p>
              <h2 className="mt-4 text-lg font-bold text-white">{c.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}