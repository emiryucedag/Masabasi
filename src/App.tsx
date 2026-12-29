import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { reducer } from './game/reducer'
import { load, save } from './game/storage'
import type { Action, GameState } from './game/types'
import { Garland, Scene, Snow } from './theme/Decor'
import { ThemeButton } from './theme/ThemeButton'
import { useXmas } from './theme/useXmas'
import { Claim } from './screens/Claim'
import { Home } from './screens/Home'
import { Players } from './screens/Players'
import { Result } from './screens/Result'
import { Setup } from './screens/Setup'
import { VoteHands } from './screens/VoteHands'
import { VoteSecret } from './screens/VoteSecret'

export type ScreenProps = { state: GameState; dispatch: (action: Action) => void }

const useHash = () => {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const onChange = () => setHash(location.hash)
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

export function App() {
  const hash = useHash()
  const [state, setState] = useState(load)
  const [xmas, toggleXmas] = useXmas()
  const [menuOpen, setMenuOpen] = useState(false)
  const dispatch = useCallback((action: Action) => setState(s => reducer(s, action)), [])

  useEffect(() => save(state), [state])
  useEffect(() => {
    scrollTo(0, 0) // yeni Chrome'da Promise döner, efektten geri verilmemeli
  }, [state.phase, hash])

  useEffect(() => {
    if (state.phase === 'setup') setMenuOpen(false)
  }, [state.phase])

  const themeButton = <ThemeButton on={xmas} onToggle={toggleXmas} />
  const decorate = (page: ReactNode) => (
    <>
      {xmas && <><Snow /><Garland /></>}
      {page}
      {xmas && <Scene />}
    </>
  )

  if (hash !== '#/algi') return decorate(<Home state={state} themeButton={themeButton} />)

  const inGame = state.phase !== 'setup'
  const endGame = () => {
    if (!confirm('Oyun bitsin mi? Oyuncu listesi kalır.')) return
    setMenuOpen(false)
    dispatch({ type: 'endGame' })
  }
  const props = { state, dispatch }

  return decorate(
    <div className="page">
      <header className="bar">
        <a href="#/">Oyunlar</a>
        {inGame && (
          <button className="link" aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? 'Oyuna dön' : `Tur ${state.roundNo} · Oyuncular`}
          </button>
        )}
        {themeButton}
      </header>
      <main>
        {inGame && menuOpen ? (
          <section>
            <h1>Oyuncular</h1>
            <Players {...props} />
            <button className="button ghost" onClick={endGame}>Oyunu bitir</button>
          </section>
        ) : (
          {
            setup: <Setup {...props} />,
            claim: <Claim {...props} />,
            vote: <VoteHands {...props} />,
            handoff: <VoteSecret {...props} />,
            ballot: <VoteSecret {...props} />,
            result: <Result {...props} />,
          }[state.phase]
        )}
      </main>
    </div>
  )
}
