import { useSyncExternalStore } from 'react'

const media = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (onChange: () => void) => {
  if (!media) return () => {}
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
export const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => media && media.matches,
    () => false,
  )
