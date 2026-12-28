import { useRef, type ReactNode } from 'react'

/**
 * Botão que aceita vários dedos ao mesmo tempo. O navegador só gera `click` para um dedo por vez,
 * então o toque age em `pointerup`; mouse, teclado e leitor de tela continuam usando `click`.
 */
export function BotaoToque({ aoAcionar, disabled, className, rotulo, children }: {
  aoAcionar: () => void; disabled?: boolean; className?: string; rotulo?: string; children: ReactNode
}) {
  const ultimoToque = useRef(-Infinity)
  return (
    <button
      type="button" className={className} aria-label={rotulo} disabled={disabled}
      onPointerUp={(e) => {
        if (e.pointerType !== 'touch' || disabled) return
        const r = e.currentTarget.getBoundingClientRect()
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return
        ultimoToque.current = performance.now()
        aoAcionar()
      }}
      // Sem isto, o clique que o navegador gera depois do toque cairia no que acabou de abrir sob o
      // dedo, por exemplo em "Encerrar partida" no aviso de meta.
      onTouchEnd={(e) => { if (e.cancelable) e.preventDefault() }}
      onClick={() => {
        if (performance.now() - ultimoToque.current < 700) return
        aoAcionar()
      }}
    >
      {children}
    </button>
  )
}
