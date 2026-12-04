'use client'

import styled from '@emotion/styled'
import { ArrowRight } from '@carbon/icons-react'
import Image from 'next/image'
import { useState } from 'react'
import TagList from '@/components/ui/TagList/TagList'
import { breakpointDown, breakpointUp, fontFamily, spacing, token, transition, typeStyle } from '@/styles/tokens'
import ProjectPreview, { noFloatingPreview, usePreviewFollow } from './ProjectPreview'
import type { IndexEntry } from './types'

const List = styled.ul({
  margin: 0,
  padding: 0,
  borderBlockStart: `1px solid ${token('border-subtle-01')}`,
  listStyle: 'none',
})

const Row = styled.a({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  rowGap: spacing('03'),
  columnGap: spacing('07'),
  alignItems: 'center',
  padding: `${spacing('07')} ${spacing('05')}`,
  borderBlockEnd: `1px solid ${token('border-subtle-01')}`,
  color: token('text-primary'),
  textDecoration: 'none',
  transition: transition('background-color', 'fast-02'),
  '&:hover': { backgroundColor: token('layer-hover-01') },
  '&:focus-visible': { outline: `2px solid ${token('focus')}`, outlineOffset: '-2px' },
  [breakpointUp('lg')]: { gridTemplateColumns: '5fr 4fr 5fr auto' },
})

const Thumbnail = styled(Image)({
  display: 'none',
  gridColumn: '1 / -1',
  inlineSize: '100%',
  blockSize: 'auto',
  aspectRatio: '16 / 10',
  objectFit: 'cover',
  [noFloatingPreview]: { display: 'block' },
})

const Name = styled.span({ ...fontFamily('serif'), ...typeStyle('heading-05') })

const Meta = styled.span({
  display: 'flex',
  flexDirection: 'column',
  gridColumn: '1 / -1',
  color: token('text-secondary'),
  ...typeStyle('body-01'),
  '& > :first-of-type': { color: token('text-primary') },
  [breakpointUp('lg')]: { gridColumn: 'auto' },
})

const Tags = styled(TagList)({
  gridColumn: '1 / -1',
  [breakpointUp('lg')]: { gridColumn: 'auto' },
})

const Arrow = styled(ArrowRight)({
  gridColumn: 2,
  gridRow: 1,
  fill: token('link-primary'),
  transition: transition('transform', 'moderate-02'),
  'a:hover > &': { transform: `translateX(${spacing('02')})` },
  [breakpointUp('lg')]: { gridColumn: 'auto', gridRow: 'auto' },
  [breakpointDown('lg')]: { alignSelf: 'start' },
  // Beside the name, below the inline thumbnail.
  [noFloatingPreview]: { gridRow: 2 },
})

// Index of projects; on pointer devices a preview follows the cursor.
export default function ProjectIndex({ entries }: { entries: IndexEntry[] }) {
  const [active, setActive] = useState<number | null>(null)
  const { previewRef, jump, move } = usePreviewFollow()

  return (
    <>
      <List>
        {entries.map((entry, index) => (
          <li key={entry.name}>
            <Row
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(event) => { jump(event); setActive(index) }}
              onMouseMove={move}
              onMouseLeave={() => setActive(null)}
            >
              <Thumbnail src={entry.image} alt="" sizes="100vw" />
              <Name>{entry.name}</Name>
              <Meta>
                <span>{entry.kind}</span>
                {entry.role && <span>{entry.role}</span>}
              </Meta>
              <Tags tags={entry.stack} />
              <Arrow size={20} aria-hidden="true" />
            </Row>
          </li>
        ))}
      </List>
      <ProjectPreview ref={previewRef} images={entries.map((entry) => entry.image)} active={active} />
    </>
  )
}
