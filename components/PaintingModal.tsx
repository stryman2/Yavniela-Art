'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

import type { Painting } from '@/app/data/paintings'

interface PaintingModalProps {
  painting: Painting
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
}

export default function PaintingModal({ painting, onClose, onPrev, onNext }: PaintingModalProps) {
  const router = useRouter()

  const close = useCallback(() => {
    onClose()
    router.push('/paintings', { scroll: false })
  }, [router, onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [close, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/80 backdrop-blur-sm p-6 md:p-12"
      onClick={close}
    >
    {/* Close — outside the white box, top-right of screen */}
      <button
        onClick={close}
        aria-label="Close"
        className="fixed top-6 right-8 text-stone-200 hover:text-stone-000 transition-colors duration-200 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={0.7} stroke="currentColor" className="w-14 h-14">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Prev arrow — outside the white box, left side */}
      {onPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); onPrev() }}
          aria-label="Previous painting"
          className="fixed left-4 md:left-8 text-stone-400 text-[60px] hover:text-stone-200 transition-colors duration-200 z-10 select-none"
        >
          ‹
        </button>
      )}

      {/* Next arrow — outside the white box, right side */}
      {onNext && (
        <button
          onClick={(e) => { e.stopPropagation(); onNext() }}
          aria-label="Next painting"
          className="fixed right-4 md:right-8 text-stone-400 text-[60px] hover:text-stone-200 transition-colors duration-200 z-10 select-none"
        >
          ›
        </button>
      )}

      {/* White container */}
      <div
        className="relative bg-white w-full max-w-6xl rounded-lg shadow-2xl flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image column */}
        <div className="md:w-3/5 flex-shrink-0 p-6 md:p-8 flex items-center justify-center">
          <Image
            src={painting.src}
            alt={painting.alt}
            width={800}
            height={1000}
            className="w-full h-auto object-contain max-h-[82vh]"
          />
        </div>

        {/* Details column */}
        <div className="md:w-2/5 p-10 md:p-12 flex flex-col justify-center gap-6 border-t md:border-t-0 md:border-l border-stone-100">
          <h2 className="text-[28px] tracking-widest uppercase font-light">
            {painting.title}
          </h2>

          <dl className="flex flex-col gap-4 text-base">
            <div>
              <dt className="italic tracking-widest opacity-50">Technique</dt>
              <dd className="mt-0.5">{painting.technique}</dd>
            </div>
            {painting.dimensions && (
              <div>
                <dt className="italic tracking-widest opacity-50">Dimensions</dt>
                <dd className="mt-0.5">{painting.dimensions}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  )
}