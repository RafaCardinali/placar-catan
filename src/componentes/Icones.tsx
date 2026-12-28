import type { Contador } from '../regras/tipos'

/** Desenhos próprios em uma grade de 24 × 24. */
export const DESENHOS: Record<Contador | 'desfazer' | 'menu' | 'girar', string> = {
  aldeias: 'M4 11.5 12 4l8 7.5V20H4z',
  cidades: 'M3 20V8.5L7.5 4 12 8.5V12h9v8z',
  estrada: 'M2.5 16.5 16.5 2.5l5 5-14 14z',
  cavaleiros: 'M12 2.5 20 5.500v6c0 5-3.300 8.300-8 10-4.700-1.700-8-5-8-10v-6z',
  cartas: 'M5.500 3h13v18h-13zM12 7.500 8.800 12l3.200 4.500 3.200-4.500z',
  comercio: 'M14 3.500 21 8l-7 4.500V10H4V6h10zM10 11.500V14h10v4H10v2.500L3 16z',
  forca: 'M21 3v4l-9 9 2 2-2 2-2.500-2.500L5.500 21.500l-3-3 4-4L4 12l2-2 2 2 9-9z',
  habilidade: 'M12 2l2.600 7.400L22 12l-7.400 2.600L12 22l-2.600-7.400L2 12l7.400-2.600z',
  progresso: 'M3 4.500h7.500L12 6l1.500-1.500H21V19h-7.500L12 20.500 10.500 19H3z',
  desfazer: 'M9 4v4h5a6 6 0 0 1 0 12H7v-3h7a3 3 0 0 0 0-6H9v4L2.500 9.500z',
  girar: 'M12 1.500 17.500 6 12 10.500V7.500a5.500 5.500 0 1 0 5.500 5.500h3A8.500 8.500 0 1 1 12 4.500z',
  menu: 'M3 5h18v3H3zM3 10.500h18v3H3zM3 16h18v3H3z',
}

export const Icone = ({ nome }: { nome: keyof typeof DESENHOS }) => (
  <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">
    <path d={DESENHOS[nome]} fillRule="evenodd" fill="currentColor" />
  </svg>
)
