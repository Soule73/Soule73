import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google'

// Each family is exposed as --font-plex-<name>, which the design system's
// --cds-font-<name> stacks pick up (see tokens/_typography.scss).
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-plex-sans',
  display: 'swap',
})

const plexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-plex-serif',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const fontVariables = [plexSans.variable, plexSerif.variable, plexMono.variable].join(' ')
