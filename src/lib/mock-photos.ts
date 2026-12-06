export type Photo = { 
  description?: string
  id: string
  title: string
  region: string
  author: string
  tags: string[]
  background: string
}

export const mockPhotos: Photo[] = [
  {
    id: '1',
    title: 'Панелька на закате',
    region: 'Пермский край',
    author: 'nightwalker',
    tags: ['панельки', 'закат'],
    background: 'linear-gradient(160deg, #3b2a4a 0%, #c0644a 60%, #f2b880 100%)',
  },
  {
    id: '2',
    title: 'Деревня, которая помнит лучшие времена',
    region: 'Вологодская область',
    author: 'dvina',
    tags: ['деревни'],
    background: 'linear-gradient(180deg, #1d2a2f 0%, #4a5a4d 70%, #9aa58a 100%)',
  },
  {
    id: '3',
    title: 'Церковь в тумане',
    region: 'Псковская область',
    author: 'fog_and_bells',
    tags: ['старые сооружения', 'пейзаж'],
    background: 'linear-gradient(200deg, #2b3340 0%, #6c7a89 55%, #c9d1d8 100%)',
  },
  {
    id: '4',
    title: 'Вокзал зимой',
    region: 'Свердловская область',
    author: 'platform_4',
    tags: ['старые сооружения'],
    background: 'linear-gradient(170deg, #0f1620 0%, #35404d 60%, #8a94a0 100%)',
  },
  {
    id: '5',
    title: 'Пустырь за гаражами',
    region: 'Калининградская область',
    author: 'grey_field',
    tags: ['пейзаж', 'другое'],
    background: 'linear-gradient(190deg, #1a1a1a 0%, #3d4b3a 65%, #7d8f6f 100%)',
  },
  {
    id: '6',
    title: 'Лес за последней остановкой',
    region: 'Приморский край',
    author: 'last_stop',
    tags: ['пейзаж'],
    background: 'linear-gradient(180deg, #101816 0%, #24382f 60%, #5a7a68 100%)',
  },
]