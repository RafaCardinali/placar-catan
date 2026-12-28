import { VIEWS, type View } from '../layout'

export function ViewPicker({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <fieldset className="options views">
      <legend>Formato da tela</legend>
      {(Object.keys(VIEWS) as View[]).map((v) => (
        <label key={v}>
          <input type="radio" name="view" checked={view === v} onChange={() => onChange(v)} />
          <span>{VIEWS[v]}</span>
        </label>
      ))}
    </fieldset>
  )
}
