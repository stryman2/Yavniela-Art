'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { paintings } from '@/app/data/paintings'
import type { Painting } from '@/app/data/paintings'
import PaintingModal from './PaintingModal'

export default function Gallery({ initialId }: { initialId?: string }) {
  const router = useRouter()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    () => {
      const idx = paintings.findIndex((p) => p.id === initialId)
      return idx >= 0 ? idx : null
    }
  )

  const open = useCallback(
    (index: number) => {
      setSelectedIndex(index)
      router.push(`/painting/${paintings[index].id}`, { scroll: false })
    },
    [router]
  )

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return
    const next = (selectedIndex - 1 + paintings.length) % paintings.length
    open(next)
  }, [selectedIndex, open])

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return
    const next = (selectedIndex + 1) % paintings.length
    open(next)
  }, [selectedIndex, open])

  const selected = selectedIndex !== null ? paintings[selectedIndex] : null

  return (
    <main className="flex-1 px-6 pb-16 max-w-6xl mx-auto w-full">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {paintings.map((painting, index) => (
          <button
            key={painting.id}
            onClick={() => open(index)}
            className="group block break-inside-avoid w-full text-left"
          >
            <div className="overflow-hidden">
              <Image
                src={painting.src}
                alt={painting.alt}
                width={800}
                height={1000}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-auto object-cover transition-opacity duration-300 group-hover:opacity-80"
              />
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <PaintingModal
          painting={selected}
          onClose={() => setSelectedIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </main>
  )
}
