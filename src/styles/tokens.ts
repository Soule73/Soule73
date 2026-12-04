// Typed access to the design system from Emotion styles (client components).
// Every helper returns a reference to a `--cds-*` custom property emitted by
// `_design-system.scss`, so Sass stays the single source of the values.
// Only the breakpoint widths are mirrored here: media queries cannot read
// custom properties. Keep them in sync with `tokens/_layout.scss`.

type ThemeToken =
  | 'background' | 'background-hover' | 'layer-01' | 'layer-02' | 'layer-hover-01'
  | 'field-01' | 'border-subtle-00' | 'border-subtle-01' | 'border-strong-01'
  | 'border-interactive' | 'text-primary' | 'text-secondary' | 'text-helper'
  | 'text-placeholder' | 'text-on-color' | 'text-error' | 'link-primary'
  | 'link-primary-hover' | 'icon-primary' | 'support-success' | 'support-error'
  | 'focus' | 'overlay' | 'skeleton-background' | 'button-primary'
  | 'button-primary-hover' | 'button-primary-active' | 'button-tertiary'
  | 'button-tertiary-hover' | 'button-tertiary-active' | 'tag-background-gray'
  | 'tag-color-gray' | 'tag-hover-gray'

type SpacingStep =
  | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12' | '13'

type Duration = 'fast-01' | 'fast-02' | 'moderate-01' | 'moderate-02' | 'slow-01' | 'slow-02'

type Curve = 'standard' | 'entrance' | 'exit'

type MotionMode = 'productive' | 'expressive'

type TypeStyle =
  | 'label-01' | 'helper-text-01' | 'body-compact-01' | 'body-01' | 'body-compact-02'
  | 'body-02' | 'code-01' | 'heading-compact-01' | 'heading-02' | 'heading-03'
  | 'heading-04' | 'heading-05' | 'fluid-heading-05' | 'fluid-display-04'

type FontFamily = 'sans' | 'serif' | 'mono'

const breakpoints = { md: '42rem', lg: '66rem', xlg: '82rem', max: '99rem' } as const

type Breakpoint = keyof typeof breakpoints

export const token = (name: ThemeToken) => `var(--cds-${name})`

export const spacing = (step: SpacingStep) => `var(--cds-spacing-${step})`

export const duration = (name: Duration) => `var(--cds-duration-${name})`

export const motion = (curve: Curve, mode: MotionMode = 'productive') =>
  `var(--cds-ease-${curve}-${mode})`

export const transition = (property: string, name: Duration, curve: Curve = 'standard', mode: MotionMode = 'productive') =>
  `${property} ${duration(name)} ${motion(curve, mode)}`

export const fontFamily = (name: FontFamily) => ({ fontFamily: `var(--cds-font-${name})` })

export const typeStyle = (name: TypeStyle) => ({
  fontSize: `var(--cds-${name}-font-size)`,
  fontWeight: `var(--cds-${name}-font-weight)`,
  lineHeight: `var(--cds-${name}-line-height)`,
  letterSpacing: `var(--cds-${name}-letter-spacing)`,
})

export const breakpointUp = (name: Breakpoint) => `@media (min-width: ${breakpoints[name]})`

/** Bare query, to combine with others in one media rule. */
export const below = (name: Breakpoint) => `(max-width: calc(${breakpoints[name]} - 0.02px))`

export const breakpointDown = (name: Breakpoint) => `@media ${below(name)}`

export const reducedMotion = '@media (prefers-reduced-motion: reduce)'
