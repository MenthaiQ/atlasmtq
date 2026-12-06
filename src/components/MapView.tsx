'use client'

import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { PhotoViewer } from '@/components/PhotoFeed'
import { mockPhotos } from '@/lib/mock-photos'
import { useNow } from '@/lib/time'
import { createPortal } from 'react-dom'

// Снимки «только в ленте» на карту не попадают
const mapPhotos = mockPhotos.filter((p) => p.geo !== 'feed')

// Ниже этого масштаба снимки группируются по регионам, выше показываются точки и круги
const ZOOM_SPLIT = 7

export default function MapView() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const now = useNow()

  useEffect(() => {
    if (!containerRef.current) return

    const map = L.map(containerRef.current).setView([58, 60], 3)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 18,
    }).addTo(map)

    const layer = L.layerGroup().addTo(map)

    const draw = () => {
      layer.clearLayers()

      if (map.getZoom() < ZOOM_SPLIT) {
        const groups = new Map<string, { count: number; points: [number, number][] }>()
        mapPhotos.forEach((p) => {
          const g = groups.get(p.region) ?? { count: 0, points: [] }
          g.points.push([p.lat, p.lng])
          g.count += 1
          groups.set(p.region, g)
        })

        groups.forEach((g, region) => {
          const lat = g.points.reduce((s, pt) => s + pt[0], 0) / g.points.length
          const lng = g.points.reduce((s, pt) => s + pt[1], 0) / g.points.length
          const marker = L.marker([lat, lng], {
            icon: L.divIcon({
              html: `<div class="atlas-cluster"><span>${g.count}</span></div>`,
              className: '',
              iconSize: [40, 40],
              iconAnchor: [20, 20],
            }),
            title: region,
          })
          marker.on('click', () => {
            map.fitBounds(L.latLngBounds(g.points), { maxZoom: 9, padding: [60, 60] })
          })
          layer.addLayer(marker)
        })
      } else {
        mapPhotos.forEach((photo) => {
          const index = mockPhotos.indexOf(photo)

          if (photo.geo === 'radius' && photo.radiusKm) {
            // Круг: место известно примерно, точки нет
            const circle = L.circle([photo.lat, photo.lng], {
              radius: photo.radiusKm * 1000,
              color: '#ffffff',
              weight: 1,
              dashArray: '4 4',
              fillColor: '#ffffff',
              fillOpacity: 0.12,
            })
            circle.on('click', () => setOpenIndex(index))
            layer.addLayer(circle)
          } else {
            // Точная геометка
            const marker = L.marker([photo.lat, photo.lng], {
              icon: L.divIcon({
                html: '<div class="atlas-dot"></div>',
                className: '',
                iconSize: [14, 14],
                iconAnchor: [7, 7],
              }),
              title: photo.title,
            })
            marker.on('click', () => setOpenIndex(index))
            layer.addLayer(marker)
          }
        })
      }
    }

    map.on('zoomend', draw)
    draw()
    map.fitBounds(
      L.latLngBounds(mapPhotos.map((p) => [p.lat, p.lng] as [number, number])),
      { padding: [40, 40] }
    )

    return () => {
      map.off('zoomend', draw)
      map.remove()
    }
  }, [])

  return (
    // isolate: слои карты остаются внутри этого блока и не перекрывают окно просмотра
    <div className="isolate relative z-0 mx-auto mt-4 max-w-6xl">
      <div ref={containerRef} className="atlas-map h-[65vh] w-full overflow-hidden rounded-xl" />
      <p className="mt-3 text-sm text-gray-500">
        Цифры показывают количество снимков в регионе. Приблизьте карту или нажмите на кружок, чтобы увидеть отдельные места.
      </p>

      {openIndex !== null &&
        createPortal(
          <PhotoViewer
            photos={mockPhotos}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
            now={now}
          />,
          document.body
        )}
    </div>
  )
}