'use client'

import { keyframes } from '@emotion/react'
import styled from '@emotion/styled'
import { Application, CheckboxChecked, Code, Connect, Deploy, type CarbonIconType } from '@carbon/icons-react'
import { useRef, useState } from 'react'
import type { MethodStage, StageIcon } from '@/data/story'
import useScrollFrame, { clamp01, prefersReducedMotion } from '@/hooks/useScrollFrame'
import {
  breakpointDown, breakpointUp, duration, motion, spacing, token, transition, typeStyle,
} from '@/styles/tokens'

const icons: Record<StageIcon, CarbonIconType> = {
  code: Code,
  unit: CheckboxChecked,
  integration: Connect,
  e2e: Application,
  production: Deploy,
}

const stageSize = spacing('10')

const Track = styled.div({ position: 'relative' })

const Stages = styled.ol({
  display: 'grid',
  rowGap: spacing('07'),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  [breakpointUp('md')]: { gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' },
})

// Connector between the stages; its filled part follows the scroll.
const Connector = styled.span({
  position: 'absolute',
  insetInline: '10%',
  insetBlockStart: `calc(${stageSize} / 2 - 1px)`,
  blockSize: '2px',
  backgroundColor: token('border-subtle-01'),
  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    backgroundColor: token('link-primary'),
    transformOrigin: 'left',
    transform: 'scaleX(var(--progress, 0))',
  },
  [breakpointDown('md')]: { display: 'none' },
})

const Stage = styled.li({
  display: 'flex',
  alignItems: 'center',
  gap: spacing('05'),
  [breakpointUp('md')]: { flexDirection: 'column', textAlign: 'center', gap: 0 },
})

const StageButton = styled.button({
  position: 'relative',
  display: 'grid',
  placeItems: 'center',
  flex: 'none',
  inlineSize: stageSize,
  blockSize: stageSize,
  padding: 0,
  border: `1px solid ${token('border-strong-01')}`,
  backgroundColor: token('background'),
  color: token('text-secondary'),
  cursor: 'pointer',
  transition: ['background-color', 'border-color', 'color', 'box-shadow']
    .map((property) => transition(property, 'moderate-02'))
    .concat(transition('transform', 'fast-02'))
    .join(', '),
  '& svg': { fill: 'currentColor' },
  '&:hover': { transform: `translateY(calc(-1 * ${spacing('01')}))` },
  '&:focus-visible': { outline: `2px solid ${token('focus')}`, outlineOffset: '2px' },
  '[data-reached] > &': {
    borderColor: token('link-primary'),
    backgroundColor: token('link-primary'),
    color: token('text-on-color'),
  },
  '&[aria-pressed="true"]': {
    boxShadow: `0 0 0 ${spacing('02')} ${token('background')}, 0 0 0 calc(${spacing('02')} + 1px) ${token('link-primary')}`,
  },
})

const StageName = styled.p({
  margin: 0,
  ...typeStyle('heading-02'),
  [breakpointUp('md')]: { margin: `${spacing('05')} 0 ${spacing('02')}` },
})

const StageTools = styled.p({ margin: 0, color: token('text-helper'), ...typeStyle('body-01') })

const swapIn = keyframes({ from: { opacity: 0, transform: `translateY(${spacing('02')})` } })

const Detail = styled.div({
  minBlockSize: '7rem',
  marginBlockStart: spacing('09'),
  padding: `${spacing('06')} ${spacing('07')}`,
  borderInlineStart: `3px solid ${token('link-primary')}`,
  backgroundColor: token('layer-01'),
  '& > *': { animation: `${swapIn} ${duration('fast-02')} ${motion('entrance')} both` },
})

const DetailTitle = styled.h3({ margin: `0 0 ${spacing('03')}`, ...typeStyle('heading-03') })

const DetailText = styled.p({ maxInlineSize: '72ch', margin: 0, color: token('text-secondary') })

// Delivery pipeline: stages light up as the section scrolls into view, and
// hovering, focusing or pressing a stage shows what happens there.
export default function Pipeline({ stages }: { stages: MethodStage[] }) {
  const [selected, setSelected] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const current = stages[selected]

  useScrollFrame(() => {
    const element = track.current
    if (!element) return
    const box = element.getBoundingClientRect()
    const progress = prefersReducedMotion() ? 1 : clamp01((innerHeight * 0.85 - box.top) / (innerHeight * 0.5))
    element.style.setProperty('--progress', String(progress))
    element.querySelectorAll(':scope > ol > li').forEach((stage, index) => {
      stage.toggleAttribute('data-reached', progress >= index / (stages.length - 1) - 0.001)
    })
  })

  return (
    <div>
      <Track ref={track}>
        <Connector aria-hidden="true" />
        <Stages>
          {stages.map((stage, index) => {
            const Icon = icons[stage.icon]
            return (
              <Stage key={stage.icon} onMouseEnter={() => setSelected(index)}>
                <StageButton
                  type="button"
                  aria-label={stage.name}
                  aria-pressed={index === selected}
                  aria-controls="pipeline-detail"
                  onFocus={() => setSelected(index)}
                  onClick={() => setSelected(index)}
                >
                  <Icon size={24} aria-hidden="true" />
                </StageButton>
                <div>
                  <StageName>{stage.name}</StageName>
                  <StageTools>{stage.tools}</StageTools>
                </div>
              </Stage>
            )
          })}
        </Stages>
      </Track>
      <Detail id="pipeline-detail" aria-live="polite">
        <div key={selected}>
          <DetailTitle>{current.title}</DetailTitle>
          <DetailText>{current.description}</DetailText>
        </div>
      </Detail>
    </div>
  )
}
