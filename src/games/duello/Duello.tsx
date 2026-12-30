import { Shell } from '../../shared/ui'
import { useCountdown } from '../../shared/useCountdown'
import { useGame } from '../../shared/useGame'
import { CATEGORIES } from '../saniye/categories'
import type { GameProps } from '../types'
import { deadline, reducer, restoreDuello, type Side } from './logic'

export function Duello({ themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.duello.v1', reducer, restoreDuello)
  const { phase, turn, left, wins } = state
  const live = useCountdown(phase === 'playing' ? deadline(state) : null, now => dispatch({ type: 'timeUp', now }))
  const open = () => dispatch({ type: 'open' })

  // Her oyuncu kendi yarısını okur: üstteki yarı ters çevrili.
  const half = (side: Side) => {
    const mine = turn === side
    const active = phase === 'playing' && mine
    return (
      <div className={side === 1 ? 'half top' : 'half'}>
        <button type="button" disabled={!active}
          onClick={() => dispatch({ type: 'tap', side, now: Date.now() })}>
          <span className="subject">{CATEGORIES[state.current]}</span>
          {phase === 'over' ? (
            <>
              <strong>{wins[side]} – {wins[side === 0 ? 1 : 0]}</strong>
              <span>{mine ? 'Süren doldu' : 'Kazandın!'}</span>
            </>
          ) : (
            <>
              <strong role={active ? 'timer' : undefined}>{active ? live : Math.ceil(left[side] / 1000)}</strong>
              <span>
                {phase === 'ready' ? (mine ? 'Sen başlıyorsun' : 'Rakip başlıyor') : mine ? 'Söyle ve bas' : 'Sıra rakipte'}
              </span>
            </>
          )}
        </button>
      </div>
    )
  }

  return (
    <Shell themeSwitch={themeSwitch} step={phase}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' ? (
        <section>
          <h1>Kategori Düellosu</h1>
          <p className="lead">Telefonu masaya, aranıza koyun. Üst yarı Yeşil’in, alt yarı Kırmızı’nın.</p>
          <p>Sırası gelen kategoriden bir şey söyleyip kendi yarısına basar; saat karşıya geçer. Süresi biten kaybeder.</p>
          <button className="button primary" onClick={open}>Başlat</button>
        </section>
      ) : (
        <section className={`duel ${phase}`}>
          {half(1)}
          {phase === 'ready' && (
            <button className="button primary" onClick={() => dispatch({ type: 'go', now: Date.now() })}>Süreyi başlat</button>
          )}
          {phase === 'over' && <button className="button primary" onClick={open}>Yeni tur</button>}
          {phase === 'playing' && <hr />}
          {half(0)}
        </section>
      )}
    </Shell>
  )
}
