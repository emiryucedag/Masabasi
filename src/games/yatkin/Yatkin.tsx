import { Choice } from '../../screens/Choice'
import { Players } from '../../screens/Players'
import { Shell, StartButton } from '../../shared/ui'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { MIN_PLAYERS, questionText, reducer, restoreYatkin } from './logic'

export function Yatkin({ roster, themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.yatkin.v1', reducer, restoreYatkin)
  const { phase, players } = state

  return (
    <Shell themeSwitch={themeSwitch} step={`${phase}-${state.count}`}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' && (
        <section>
          <h1>Kim Daha Yatkın?</h1>
          <Players roster={roster} />
          <Choice legend="+18 sorular" value={state.adult} onChange={adult => dispatch({ type: 'setAdult', adult })}
            options={[[false, 'Kapalı'], [true, 'Açık']]} />
          <StartButton count={roster.players.length} min={MIN_PLAYERS}
            onStart={() => dispatch({ type: 'start', players: roster.players })} />
        </section>
      )}
      {phase === 'question' && (
        <section>
          <p className="category">{state.count}. soru</p>
          <h2 className="question">{questionText(state.current)}</h2>
          <p className="lead">Üç deyince herkes birini göstersin. En çok gösterilene dokun.</p>
          <div className="picks">
            {players.map(p => (
              <button key={p.id} className="button" onClick={() => dispatch({ type: 'pick', id: p.id })}>{p.name}</button>
            ))}
          </div>
          <button className="button ghost" onClick={() => dispatch({ type: 'next' })}>Bu soruyu geç</button>
        </section>
      )}
      {phase === 'result' && (
        <section>
          <p className="lead">{questionText(state.current)}</p>
          <div className="stamp" role="status">
            <span>Masanın seçimi</span>
            <strong>{players.find(p => p.id === state.chosen)?.name}</strong>
          </div>
          <button className="button primary" onClick={() => dispatch({ type: 'next' })}>Sonraki soru</button>
        </section>
      )}
    </Shell>
  )
}
