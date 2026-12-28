import { TEMAS, type Tema } from '../preferencias'

export function Temas({ tema, aoMudar }: { tema: Tema; aoMudar: (t: Tema) => void }) {
  return (
    <fieldset className="temas">
      <legend>Tema</legend>
      {(Object.keys(TEMAS) as Tema[]).map((t) => (
        // data-tema aqui faz a amostra usar as cores do próprio tema.
        <label key={t} data-tema={t}>
          <input type="radio" name="tema" checked={tema === t} onChange={() => aoMudar(t)} />
          <span className="amostra">
            <span className="tons" aria-hidden="true"><i /><i /><i /><i /></span>
            {TEMAS[t]}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
