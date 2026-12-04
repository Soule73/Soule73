'use client'

import createCache from '@emotion/cache'
import { CacheProvider } from '@emotion/react'
import { useServerInsertedHTML } from 'next/navigation'
import { useState, type ReactNode } from 'react'

// Collects the Emotion styles rendered on the server and streams them into
// the HTML, so animated client components are styled before hydration.
export default function EmotionRegistry({ children }: { children: ReactNode }) {
  const [registry] = useState(() => {
    const cache = createCache({ key: 'cds' })
    cache.compat = true
    const insert = cache.insert
    let pending: string[] = []
    cache.insert = (...args) => {
      const [, serialized] = args
      if (cache.inserted[serialized.name] === undefined) pending.push(serialized.name)
      return insert(...args)
    }
    const flush = () => {
      const names = pending
      pending = []
      return names
    }
    return { cache, flush }
  })

  useServerInsertedHTML(() => {
    const names = registry.flush()
    if (names.length === 0) return null
    const styles = names.map((name) => registry.cache.inserted[name]).join('')
    return (
      <style
        key={names.join(' ')}
        data-emotion={`${registry.cache.key} ${names.join(' ')}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    )
  })

  return <CacheProvider value={registry.cache}>{children}</CacheProvider>
}
