'use client'

import { Asleep, Light } from '@carbon/icons-react'
import { useSyncExternalStore } from 'react'
import { applyTheme, readTheme, type Theme } from '@/lib/theme'
import styles from './ThemeToggle.module.scss'

// The theme lives on <html data-theme> (set before paint by the boot script).
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

const serverTheme = (): Theme => 'g10'

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme)
  const dark = theme === 'g100'

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label="Thème sombre"
      aria-pressed={dark}
      title={dark ? 'Passer au thème clair' : 'Passer au thème sombre'}
      onClick={() => applyTheme(dark ? 'g10' : 'g100')}
    >
      {dark ? <Light size={20} aria-hidden="true" /> : <Asleep size={20} aria-hidden="true" />}
    </button>
  )
}
