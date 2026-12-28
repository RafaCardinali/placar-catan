import { useEffect, useId, useRef, type ReactNode } from 'react'

export function Dialogo({ titulo, aoFechar, virado, children }: {
  titulo: string; aoFechar: () => void; virado?: boolean; children: ReactNode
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
      ref={ref} aria-labelledby={id} className={virado ? 'dialogo virado' : 'dialogo'}
      onCancel={(e) => { e.preventDefault(); aoFechar() }}
    >
      <h2 id={id}>{titulo}</h2>
      {children}
    </dialog>
  )
}
