'use client'

import styled from '@emotion/styled'
import Link from 'next/link'
import { useRef } from 'react'
import { chapterOrder, chapters } from '@/data/story'
import useScrollFrame from '@/hooks/useScrollFrame'
import { breakpointDown, motion, duration, spacing, token, transition, typeStyle } from '@/styles/tokens'

const Nav = styled.nav({ display: 'flex', blockSize: '100%' })

const Item = styled(Link)({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  blockSize: '100%',
  paddingInline: spacing('05'),
  color: token('text-secondary'),
  ...typeStyle('body-compact-01'),
  textDecoration: 'none',
  transition: transition('color', 'fast-02'),

  // Current chapter: Carbon's 3px underline, drawn from the center.
  '&::after': {
    content: '""',
    position: 'absolute',
    insetInline: spacing('05'),
    insetBlockEnd: 0,
    blockSize: '3px',
    backgroundColor: token('link-primary'),
    transform: 'scaleX(0)',
    transition: `transform ${duration('moderate-02')} ${motion('standard')}`,
  },
  '&:hover': { backgroundColor: token('layer-hover-01'), color: token('text-primary') },
  '&[aria-current]': { color: token('text-primary') },
  '&[aria-current]::after': { transform: 'scaleX(1)' },

  // Small screens keep the last link (Contact) only.
  [breakpointDown('md')]: { '&:not(:last-child)': { display: 'none' } },
})

// Chapter links; the chapter being read is marked with aria-current.
export default function ChapterNav() {
  const links = useRef<(HTMLAnchorElement | null)[]>([])

  useScrollFrame(() => {
    let current = -1
    chapterOrder.forEach((id, index) => {
      const section = document.getElementById(id)
      if (section && section.getBoundingClientRect().top < innerHeight * 0.4) current = index
    })
    links.current.forEach((link, index) => {
      if (index === current) link?.setAttribute('aria-current', 'location')
      else link?.removeAttribute('aria-current')
    })
  })

  return (
    <Nav aria-label="Chapitres">
      {chapterOrder.map((id, index) => (
        <Item key={id} href={`/#${id}`} ref={(link) => { links.current[index] = link }}>
          {chapters[id].navLabel}
        </Item>
      ))}
    </Nav>
  )
}
