import { Shell } from '../../shared/ui'
import { useCountdown } from '../../shared/useCountdown'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { CATEGORIES } from './categories'
import { reducer, restoreSaniye } from './logic'

export function Saniye({ themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.saniye.v1', reducer, restoreSaniye)
  const { phase } = state
  const left = useCountdown(phase === 'running' ? state.endsAt : null, now => dispatch({ type: 'timeUp', now }))
  const start = () => dispatch({ type: 'start', now: Date.now() })

  return (
    <Shell themeSwitch={themeSwitch} step={phase}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' && (
        <section>
          <h1>10 Saniye</h1>
          <p className="lead">
            Kategoriden daha önce söylenmemiş bir şey söyle, Geç’e bas ve telefonu ver.
            Süre dolduğunda telefon kimdeyse yanar.
          </p>
          <button className="button primary" onClick={start}>Başlat</button>
        </section>
      )}
      {phase === 'running' && (
        <section>
          <h1 className="topic">{CATEGORIES[state.current]}</h1>
          <div className={left <= 3 ? 'timer low' : 'timer'} role="timer">{left}</div>
          <button className="button primary giant" onClick={() => dispatch({ type: 'pass', now: Date.now() })}>Geç</button>
        </section>
      )}
      {phase === 'over' && (
        <section>
          <div className="stamp" role="status">
            <span>Süre doldu</span>
            <strong>Yandın!</strong>
          </div>
          <p className="lead">Telefon kimin elindeyse ceza onun.</p>
          <p className="category">Kategori: <strong>{CATEGORIES[state.current]}</strong></p>
          <button className="button primary" onClick={start}>Yeni kategori</button>
        </section>
      )}
    </Shell>
  )
}
