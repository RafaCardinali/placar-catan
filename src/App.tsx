import { useEffect, useLayoutEffect, useState } from 'react'
import { Icon } from './components/Icon'
import type { Dispatch } from './components/Panel'
import { ThemePicker } from './components/ThemePicker'
import { TouchButton } from './components/TouchButton'
import { ViewPicker } from './components/ViewPicker'
import { useIsLandscape, useLayout } from './hooks'
import { loadPreferences, rotate, savePreferences } from './preferences'
import { load, save } from './rules/storage'
import type { Match, Mode } from './rules/types'
import { Final } from './screens/Final'
import { Home } from './screens/Home'
import { NewMatch } from './screens/NewMatch'
import { Play } from './screens/Play'

type Screen = { name: 'home' } | { name: 'new'; mode: Mode } | { name: 'match' }

// Read once, before the first render: loading clears unreadable data.
const stored = load()

export function App() {
  const [match, setMatch] = useState<Match | null>(stored.match)
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [prefs, setPrefs] = useState(loadPreferences)
  const [discarded, setDiscarded] = useState(stored.discarded)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => setSaveFailed(!save(match)), [match])

  const layout = useLayout(prefs.view)
  const orientation = useIsLandscape() ? 'landscape' : 'portrait'
  const rotation = layout === 'tablet' ? prefs.rotation[orientation] : 0
  const rotateScreen = () => setPrefs((p) => rotate(p, orientation))

  useEffect(() => savePreferences(prefs), [prefs])
  // Set on the root element so it also reaches dialogs, which the browser draws outside the stage.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = prefs.theme
    root.dataset.rotation = String(rotation)
    root.dataset.layout = layout
    document.querySelector('meta[name=theme-color]')
      ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--background').trim())
  }, [prefs.theme, rotation, layout])

  const settings = (
    <>
      <ThemePicker theme={prefs.theme} onChange={(theme) => setPrefs((p) => ({ ...p, theme }))} />
      {layout !== 'phone' && (
        <ViewPicker view={prefs.view} onChange={(view) => setPrefs((p) => ({ ...p, view }))} />
      )}
    </>
  )
  const dispatch: Dispatch = (action) => setMatch((m) => m && action(m))
  const goHome = () => setScreen({ name: 'home' })
  const isPlaying = screen.name === 'match' && match && !match.finished

  return (
    <div className="stage">
      {layout === 'tablet' && !isPlaying && (
        <TouchButton className="rotate-button" label="Girar a tela" onPress={rotateScreen}><Icon name="rotate" /> Girar</TouchButton>
      )}
      {discarded && (
        <p className="alert" role="alert">
          A partida salva não pôde ser lida e foi descartada.
          <button type="button" onClick={() => setDiscarded(false)}>Fechar</button>
        </p>
      )}
      {saveFailed && (
        <p className="alert" role="alert">Este aparelho não está deixando salvar. Não feche o app até o fim da partida.</p>
      )}
      {screen.name === 'home' && (
        <Home
          ongoing={match && !match.finished ? match : null} settings={settings}
          onResume={() => setScreen({ name: 'match' })} onCreate={(mode) => setScreen({ name: 'new', mode })}
        />
      )}
      {screen.name === 'new' && (
        <NewMatch
          mode={screen.mode} onBack={goHome}
          onStart={(m) => { setMatch(m); setScreen({ name: 'match' }) }}
        />
      )}
      {screen.name === 'match' && match && (match.finished
        ? <Final match={match} dispatch={dispatch} onExit={goHome} />
        : (
          <Play
            match={match} dispatch={dispatch} onExit={goHome} settings={settings} onRotate={rotateScreen}
            layout={layout} faceToFace={prefs.faceToFace}
            onFaceToFaceChange={(faceToFace) => setPrefs((p) => ({ ...p, faceToFace }))}
          />
        ))}
    </div>
  )
}
