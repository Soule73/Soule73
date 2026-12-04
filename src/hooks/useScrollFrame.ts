'use client'

import { useEffect, useRef } from 'react'

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Calls `onFrame` at most once per animation frame while the page scrolls or
// resizes, and once on mount. Every scroll-linked component goes through it.
export default function useScrollFrame(onFrame: () => void) {
  const latest = useRef(onFrame)

  useEffect(() => {
    latest.current = onFrame
  })

  useEffect(() => {
    let frame = 0
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0
        latest.current()
      })
    }
    schedule()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [])
}
