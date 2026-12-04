'use client'

import styled from '@emotion/styled'
import { useRef } from 'react'
import useScrollFrame from '@/hooks/useScrollFrame'
import { token } from '@/styles/tokens'

const Bar = styled.div({
  position: 'absolute',
  insetInline: 0,
  insetBlockEnd: '-1px',
  blockSize: '2px',
  backgroundColor: token('link-primary'),
  transformOrigin: 'left',
  transform: 'scaleX(var(--read, 0))',
})

// How far the page has been read, as a line under the header.
export default function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null)

  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight
    bar.current?.style.setProperty('--read', String(max > 0 ? scrollY / max : 0))
  })

  return <Bar ref={bar} aria-hidden="true" />
}
