import { useEffect, useSyncExternalStore } from 'react'
import { pickLayout, type Layout, type View } from './layout'

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const m = matchMedia(query)
      m.addEventListener('change', notify)
      return () => m.removeEventListener('change', notify)
    },
    () => matchMedia(query).matches,
  )
}

/** Follows the device and the window size, and changes as they do. */
export function useLayout(view: View): Layout {
  const hasMouse = useMediaQuery('(hover: hover) and (pointer: fine)')
  const isSmall = useMediaQuery('(max-width: 599px), (max-height: 599px), (max-width: 767px) and (max-height: 767px)')
  const isNarrow = useMediaQuery('(max-width: 799px)')
  return pickLayout(view, { hasMouse, isSmall, isNarrow })
}

export const useIsLandscape = () => useMediaQuery('(orientation: landscape)')

/** Keeps the screen on while a match is open, when the device allows it. */
export function useWakeLock() {
  useEffect(() => {
    let lock: WakeLockSentinel | null = null
    let active = true
    const request = async () => {
      if (document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return
      try {
        const next = await navigator.wakeLock.request('screen')
        if (active) lock = next
        else void next.release()
      } catch { /* refused, for example on low battery: the match goes on as usual */ }
    }
    void request()
    // The system drops the lock when the app is left, so ask again on the way back.
    document.addEventListener('visibilitychange', request)
    return () => {
      active = false
      document.removeEventListener('visibilitychange', request)
      void lock?.release()
    }
  }, [])
}
