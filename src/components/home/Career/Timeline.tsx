'use client'

import styled from '@emotion/styled'
import { useRef } from 'react'
import type { CareerStep } from '@/data/story'
import useScrollFrame, { clamp01, prefersReducedMotion } from '@/hooks/useScrollFrame'
import { breakpointUp, spacing, token, transition, typeStyle } from '@/styles/tokens'

// Width of the period column; the line runs along its right edge.
const periodWidth = '12.5rem'
const lineOffset = `calc(${periodWidth} + ${spacing('09')})`

const Track = styled.div({
  position: 'relative',
  [breakpointUp('lg')]: { maxInlineSize: '75%' },
})

const List = styled.ol({ margin: 0, padding: 0, listStyle: 'none' })

const Line = styled.span({
  position: 'absolute',
  insetBlock: `${spacing('04')} 0`,
  insetInlineStart: 0,
  inlineSize: '1px',
  backgroundColor: token('border-subtle-01'),
  [breakpointUp('md')]: { insetInlineStart: lineOffset },

  // The drawn part grows as the reading point passes through the list.
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    backgroundColor: token('text-primary'),
    transformOrigin: 'top',
    transform: 'scaleY(var(--progress, 0))',
  },
})

const Step = styled.li({
  position: 'relative',
  display: 'grid',
  rowGap: spacing('03'),
  paddingBlockEnd: spacing('09'),
  [breakpointUp('md')]: {
    gridTemplateColumns: `${periodWidth} 1fr`,
    columnGap: spacing('09'),
  },
})

const Period = styled.p({
  margin: 0,
  paddingBlockStart: spacing('02'),
  paddingInlineStart: spacing('07'),
  color: token('text-helper'),
  ...typeStyle('body-01'),
  transition: transition('color', 'moderate-02'),
  [breakpointUp('md')]: { paddingInlineStart: 0 },
  '[data-reached] > &': { color: token('text-primary') },
})

const Body = styled.div({
  position: 'relative',
  paddingInlineStart: spacing('07'),

  // Square marker on the line, filled once reached.
  '&::before': {
    content: '""',
    position: 'absolute',
    insetInlineStart: '-4px',
    insetBlockStart: spacing('04'),
    inlineSize: '9px',
    blockSize: '9px',
    border: `1px solid ${token('border-strong-01')}`,
    backgroundColor: token('layer-01'),
    transition: `${transition('background-color', 'moderate-02')}, ${transition('border-color', 'moderate-02')}`,
  },
  '[data-reached] > &::before': {
    borderColor: token('link-primary'),
    backgroundColor: token('link-primary'),
  },

  // With JavaScript, steps not reached yet stay dimmed.
  '& > *': { transition: transition('opacity', 'moderate-02') },
  '.js li:not([data-reached]) > & > *': { opacity: 0.35 },
})

const Title = styled.h3({ margin: `0 0 ${spacing('02')}`, ...typeStyle('heading-03') })

const Organization = styled.p({
  margin: `0 0 ${spacing('04')}`,
  color: token('text-secondary'),
  ...typeStyle('body-01'),
})

const Highlights = styled.ul({
  maxInlineSize: '68ch',
  margin: 0,
  paddingInlineStart: spacing('05'),
  color: token('text-secondary'),
  '& li + li': { marginBlockStart: spacing('02') },
})

// Career line that draws itself as the reader scrolls through it.
export default function Timeline({ steps }: { steps: CareerStep[] }) {
  const track = useRef<HTMLDivElement>(null)

  useScrollFrame(() => {
    const element = track.current
    if (!element) return
    const reduce = prefersReducedMotion()
    const readingPoint = innerHeight * 0.6
    const box = element.getBoundingClientRect()
    element.style.setProperty('--progress', String(reduce ? 1 : clamp01((readingPoint - box.top) / box.height)))
    element.querySelectorAll(':scope > ol > li').forEach((step) => {
      step.toggleAttribute('data-reached', reduce || step.getBoundingClientRect().top + 12 < readingPoint)
    })
  })

  return (
    <Track ref={track}>
      <Line aria-hidden="true" />
      <List>
        {steps.map((step) => (
          <Step key={step.period}>
            <Period>{step.period}</Period>
            <Body>
              <Title>{step.title}</Title>
              <Organization>{step.organization}</Organization>
              {step.highlights && (
                <Highlights>
                  {step.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </Highlights>
              )}
            </Body>
          </Step>
        ))}
      </List>
    </Track>
  )
}
