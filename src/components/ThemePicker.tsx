import { THEMES, type Theme } from '../preferences'

export function ThemePicker({ theme, onChange }: { theme: Theme; onChange: (t: Theme) => void }) {
  return (
    <fieldset className="themes">
      <legend>Tema</legend>
      {(Object.keys(THEMES) as Theme[]).map((t) => (
        // data-theme here makes the swatch use that theme's own colors.
        <label key={t} data-theme={t}>
          <input type="radio" name="theme" checked={theme === t} onChange={() => onChange(t)} />
          <span className="swatch">
            <span className="tones" aria-hidden="true"><i /><i /><i /><i /></span>
            {THEMES[t]}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
