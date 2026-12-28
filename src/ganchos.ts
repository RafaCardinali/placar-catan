import { useEffect, useSyncExternalStore } from 'react'

function useConsulta(consulta: string): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const m = matchMedia(consulta)
      m.addEventListener('change', avisar)
      return () => m.removeEventListener('change', avisar)
    },
    () => matchMedia(consulta).matches,
  )
}

/** Verdadeiro no celular, em pé ou deitado: menor lado abaixo de 600 px ou maior lado abaixo de 768 px. */
export const useFormatoCelular = () =>
  useConsulta('(max-width: 599px), (max-height: 599px), (max-width: 767px) and (max-height: 767px)')

export const useDeitada = () => useConsulta('(orientation: landscape)')

/** Mantém a tela acesa enquanto a partida está aberta, quando o aparelho permite. */
export function useTelaAcesa() {
  useEffect(() => {
    let trava: WakeLockSentinel | null = null
    let ativo = true
    const pedir = async () => {
      if (document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return
      try {
        const nova = await navigator.wakeLock.request('screen')
        if (ativo) trava = nova
        else void nova.release()
      } catch { /* recusado, por exemplo com bateria fraca: a partida segue normalmente */ }
    }
    void pedir()
    // O sistema solta a trava ao trocar de app; é preciso pedir de novo na volta.
    document.addEventListener('visibilitychange', pedir)
    return () => {
      ativo = false
      document.removeEventListener('visibilitychange', pedir)
      void trava?.release()
    }
  }, [])
}
