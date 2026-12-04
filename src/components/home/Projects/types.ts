import type { StaticImageData } from 'next/image'

// What one row of the projects index needs, nothing more.
export interface IndexEntry {
  name: string
  kind: string
  role?: string
  stack: string[]
  href: string
  image: StaticImageData
}
