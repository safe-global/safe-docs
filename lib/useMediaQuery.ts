import { useSyncExternalStore } from 'react'

// Whether a CSS media query matches. False on the server and on the first render.
export const useMediaQuery = (query: string): boolean =>
  useSyncExternalStore(
    onChange => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)
      return () => {
        media.removeEventListener('change', onChange)
      }
    },
    () => window.matchMedia(query).matches,
    () => false
  )
