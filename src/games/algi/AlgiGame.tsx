import { useCallback, useEffect, useState } from 'react'
import { reducer } from '../../game/reducer'
import { load, save } from '../../game/storage'
import type { Action } from '../../game/types'
import { Claim } from '../../screens/Claim'
import { Players } from '../../screens/Players'
import { Result } from '../../screens/Result'
import { Setup } from '../../screens/Setup'
import { VoteHands } from '../../screens/VoteHands'
import { VoteSecret } from '../../screens/VoteSecret'
import { Guard } from '../../shared/ui'
import type { GameProps } from '../types'

export function AlgiGame({ roster, themeSwitch }: GameProps) {
  const [state, setState] = useState(load)
  const [menuOpen, setMenuOpen] = useState(false)
  const dispatch = useCallback((action: Action) => setState(s => reducer(s, action)), [])

  useEffect(() => save(state), [state])
  useEffect(() => {
    dispatch({ type: 'syncPlayers', players: roster.players })
  }, [roster.players, dispatch])
  useEffect(() => {
    scrollTo(0, 0) // yeni Chrome'da Promise döner, efektten geri verilmemeli
  }, [state.phase])
  useEffect(() => {
    if (state.phase === 'setup') setMenuOpen(false)
  }, [state.phase])

  const inGame = state.phase !== 'setup'
  const endGame = () => {
    if (!confirm('Oyun bitsin mi? Oyuncu listesi kalır.')) return
    setMenuOpen(false)
    dispatch({ type: 'endGame' })
  }
  const props = { state, dispatch }
  // her ekran ve her yeni oy ayrı bir adım: çift dokunuş sonraki adıma geçmesin
  const step = `${state.phase}-${Object.keys(state.round?.votes ?? {}).length}`

  return (
    <div className="page">
      <header className="bar">
        <a href="#/">Oyunlar</a>
        {inGame && (
          <button className="link" aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? 'Oyuna dön' : `Tur ${state.roundNo} · Oyuncular`}
          </button>
        )}
        {themeSwitch}
      </header>
      <main>
        {inGame && menuOpen ? (
          <section>
            <h1>Oyuncular</h1>
            <Players roster={roster} />
            <button className="button ghost" onClick={endGame}>Oyunu bitir</button>
          </section>
        ) : (
          <Guard key={step}>
            {{
              setup: <Setup {...props} roster={roster} />,
              claim: <Claim {...props} />,
              vote: <VoteHands {...props} />,
              handoff: <VoteSecret {...props} />,
              ballot: <VoteSecret {...props} />,
              result: <Result {...props} />,
            }[state.phase]}
          </Guard>
        )}
      </main>
    </div>
  )
}
