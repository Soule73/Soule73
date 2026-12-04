import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cx } from '@/lib/cx'
import styles from './Button.module.scss'

type ButtonLinkProps = ComponentProps<typeof Link> & {
  kind?: 'primary' | 'tertiary'
}

// Carbon button rendered as a link (navigation, not an action).
export default function ButtonLink({ kind = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link className={cx(styles[kind], className)} {...props} />
}
