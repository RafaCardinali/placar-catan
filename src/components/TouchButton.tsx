import { useRef, type ReactNode } from 'react'

/**
 * Button that accepts several fingers at once. Browsers only fire `click` for one finger at a time,
 * so touch acts on `pointerup`; mouse, keyboard and screen readers keep using `click`.
 */
export function TouchButton({ onPress, disabled, className, label, children }: {
  onPress: () => void; disabled?: boolean; className?: string; label?: string; children: ReactNode
}) {
  const lastTouch = useRef(-Infinity)
  return (
    <button
      type="button" className={className} aria-label={label} disabled={disabled}
      onPointerUp={(e) => {
        if (e.pointerType !== 'touch' || disabled) return
        const r = e.currentTarget.getBoundingClientRect()
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return
        lastTouch.current = performance.now()
        onPress()
      }}
      // Without this, the click the browser fires after the touch would land on whatever just opened
      // under the finger, such as the button that ends the match in the goal announcement.
      onTouchEnd={(e) => { if (e.cancelable) e.preventDefault() }}
      onClick={() => {
        if (performance.now() - lastTouch.current < 700) return
        onPress()
      }}
    >
      {children}
    </button>
  )
}
