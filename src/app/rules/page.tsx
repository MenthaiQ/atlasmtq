import Link from 'next/link'

const rules = [
  {
    num: '01 / СВОИ СНИМКИ',
    title: 'Публикуйте своё',
    text: 'Загружайте только то, что сняли сами, или то, на что есть разрешение автора.',
  },
  {
    num: '02 / ЛЮДИ',
    title: 'Бережно к людям',
    text: 'Не выкладывайте узнаваемые лица и частную жизнь без согласия тех, кто на снимке.',
  },
  {
    num: '03 / ГЕОМЕТКА',
    title: 'Честное место',
    text: 'Указывайте место честно. Если не хотите раскрывать точку, выберите круг или «только в ленте».',
  },
  {
    num: '04 / ТОН',
    title: 'Без травли',
    text: 'Никаких оскорблений, призывов к ненависти и травли, никаких призывов к противоправным действиям.',
  },
  {
    num: '05 / РЕКЛАМА',
    title: 'Без спама',
    text: 'Коммерческие объявления и повторные публикации одного кадра удаляются.',
  },
  {
    num: '06 / ПОДПИСИ',
    title: 'По делу',
    text: 'Название и описание должны относиться к снимку и месту.',
  },
]

export default function RulesPage() {
  return (
    <main className="min-h-screen bg-[#0d0e11] px-4 py-16 text-gray-200">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>

        <p className="mt-10 text-xs uppercase tracking-[0.3em] text-gray-500">Правила</p>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-5xl">Как мы публикуем снимки</h1>
        <p className="mt-6 max-w-2xl text-gray-400">
          Атлас держится на тех, кто его наполняет. Эти правила помогают сохранить уважение к людям и местам.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {rules.map((r) => (
            <div key={r.title} className="border border-gray-800 bg-[#16171b] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500">{r.num}</p>
              <h2 className="mt-4 text-lg font-bold text-white">{r.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}