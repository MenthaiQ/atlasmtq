'use client'

import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="mt-6 flex h-[60vh] items-center justify-center border border-gray-800 text-sm uppercase tracking-widest text-gray-500">
      Загрузка карты…
    </div>
  ),
})

export default function MapClient() {
  return <MapView />
}