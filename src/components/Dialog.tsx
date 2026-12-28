import { useEffect, useId, useRef, type ReactNode } from 'react'

export function Dialog({ title, onClose, flipped, children }: {
  title: string; onClose: () => void; flipped?: boolean; children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const d = ref.current!
    if (!d.open) d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref} aria-labelledby={id} className={flipped ? 'dialog flipped' : 'dialog'}
      onCancel={(e) => { e.preventDefault(); onClose() }}
    >
      <h2 id={id}>{title}</h2>
      {children}
    </dialog>
  )
}
