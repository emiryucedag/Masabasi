import { useEffect, useState } from 'react'
import { GAMES } from './games/registry'
import type { Action, GameState } from './game/types'
import { Home } from './screens/Home'
import { Boundary } from './shared/Boundary'
import { useRoster } from './shared/roster'
import { Garland, Scene, Snow } from './theme/Decor'
import { ThemeSwitch } from './theme/ThemeSwitch'
import { useXmas } from './theme/useXmas'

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
  const roster = useRoster()
  const [xmas, toggleXmas] = useXmas()
  useEffect(() => {
    scrollTo(0, 0)
  }, [hash])

  const themeSwitch = <ThemeSwitch on={xmas} onToggle={toggleXmas} />
  const game = GAMES.find(g => g.hash === hash)

  return (
    <>
      {xmas && <><Snow /><Garland /></>}
      {game ? (
        <Boundary key={game.hash} storageKey={game.storageKey}>
          <game.Screen roster={roster} themeSwitch={themeSwitch} />
        </Boundary>
      ) : (
        <Home themeSwitch={themeSwitch} />
      )}
      {xmas && <Scene />}
    </>
  )
}
