'use client'

import styled from '@emotion/styled'
import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef, type MouseEvent, type RefObject } from 'react'
import { below, token, transition } from '@/styles/tokens'

// Inline thumbnails replace the floating preview on touch and small screens.
export const noFloatingPreview = `@media (hover: none), ${below('md')}`

const width = '22.5rem'
// Pointer coordinates are pixels: offset from the cursor, and the gap kept
// from the viewport edge (spacing-05).
const offset = { x: 24, y: -120 }
const edgeGap = 16
const smoothing = 0.18

const Frame = styled.div({
  position: 'fixed',
  insetBlockStart: 0,
  insetInlineStart: 0,
  zIndex: 20,
  display: 'grid',
  inlineSize: width,
  border: `1px solid ${token('border-subtle-01')}`,
  backgroundColor: token('background'),
  pointerEvents: 'none',
  opacity: 0,
  transition: transition('opacity', 'fast-02'),
  '&[data-on]': { opacity: 1 },
  '& > img': {
    gridArea: '1 / 1',
    inlineSize: '100%',
    blockSize: 'auto',
    aspectRatio: '16 / 10',
    objectFit: 'cover',
    opacity: 0,
    transition: transition('opacity', 'fast-02'),
  },
  '& > img[data-active]': { opacity: 1 },
  [noFloatingPreview]: { display: 'none' },
})

// Moves the preview towards the cursor with a little inertia.
export function usePreviewFollow() {
  const preview = useRef<HTMLDivElement>(null)
  const state = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, frame: 0 })

  useEffect(() => () => cancelAnimationFrame(state.current.frame), [])

  const place = () => {
    const s = state.current
    if (preview.current) preview.current.style.transform = `translate(${s.x}px, ${s.y}px)`
  }

  const step = () => {
    const s = state.current
    s.x += (s.targetX - s.x) * smoothing
    s.y += (s.targetY - s.y) * smoothing
    place()
    s.frame = Math.abs(s.targetX - s.x) + Math.abs(s.targetY - s.y) > 0.5 ? requestAnimationFrame(step) : 0
  }

  const target = (event: MouseEvent) => {
    const maxX = innerWidth - (preview.current?.offsetWidth ?? 0) - edgeGap
    state.current.targetX = Math.min(event.clientX + offset.x, maxX)
    state.current.targetY = event.clientY + offset.y
  }

  return {
    previewRef: preview,
    jump(event: MouseEvent) {
      target(event)
      state.current.x = state.current.targetX
      state.current.y = state.current.targetY
      place()
    },
    move(event: MouseEvent) {
      target(event)
      if (!state.current.frame) state.current.frame = requestAnimationFrame(step)
    },
  }
}

interface ProjectPreviewProps {
  ref: RefObject<HTMLDivElement | null>
  images: StaticImageData[]
  active: number | null
}

// Every image is rendered once and stacked, so switching rows never flickers.
export default function ProjectPreview({ ref, images, active }: ProjectPreviewProps) {
  return (
    <Frame ref={ref} aria-hidden="true" data-on={active === null ? undefined : ''}>
      {images.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          sizes={width}
          data-active={index === active ? '' : undefined}
        />
      ))}
    </Frame>
  )
}
