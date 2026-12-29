import { Players } from '../../screens/Players'
import { Shell, StartButton } from '../../shared/ui'
import { useCountdown } from '../../shared/useCountdown'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { CARDS } from './cards'
import { canStart, explainerOf, members, MIN_PLAYERS, reducer, restoreYasak, split, TARGET } from './logic'

const TEAM = ['Kırmızı takım', 'Yeşil takım']
const TEAMS = [0, 1] as const

function Scores({ scores }: { scores: [number, number] }) {
  return (
    <dl className="roles scores">
      {TEAMS.map(t => (
        <div key={t}>
          <dt>{TEAM[t]}</dt>
          <dd>{scores[t]}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Yasak({ roster, themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.yasak.v1', reducer, restoreYasak)
  const { phase, turn, scores } = state
  const left = useCountdown(phase === 'playing' ? state.endsAt : null, now => dispatch({ type: 'timeUp', now }))
  const card = CARDS[state.card]
  const teams = split(roster.players, state.teams)
  const press = (type: 'correct' | 'taboo' | 'pass') => dispatch({ type, now: Date.now() })

  return (
    <Shell themeSwitch={themeSwitch} step={`${phase}-${turn}-${state.card}`}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' && (
        <section>
          <h1>Yasak Kelime</h1>
          <p className="lead">Kelimeyi yasaklıları kullanmadan takımına anlat. {TARGET} puana ulaşan kazanır.</p>
          <Players roster={roster} />
          {roster.players.length >= 2 && (
            <>
              <div className="teams">
                {TEAMS.map(t => (
                  <div key={t}>
                    <h2>{TEAM[t]}</h2>
                    {members(roster.players, teams, t).map(p => (
                      <button key={p.id} className="button" aria-label={`${p.name}: takımını değiştir`}
                        onClick={() => dispatch({ type: 'toggleTeam', id: p.id, players: roster.players })}>
                        {p.name}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              <p className="hint">Takım değiştirmek için isme dokun.</p>
              <button className="button ghost" onClick={() => dispatch({ type: 'shuffleTeams', players: roster.players })}>
                Takımları karıştır
              </button>
            </>
          )}
          <StartButton count={roster.players.length} min={MIN_PLAYERS}
            blocker={canStart(roster.players, teams) ? undefined : 'Her takımda 2 kişi olmalı'}
            onStart={() => dispatch({ type: 'start', players: roster.players })} />
        </section>
      )}
      {phase === 'ready' && (
        <section>
          <Scores scores={scores} />
          <h1 className="turn">Sıra {TEAM[turn]}da</h1>
          <p className="lead">{explainerOf(state).name} anlatacak, takımı tahmin edecek.</p>
          <p>Rakip takımdan biri ekranı görsün; yasak kelime söylenirse Yasak’a bassın.</p>
          <button className="button primary" onClick={() => dispatch({ type: 'go', now: Date.now() })}>Süreyi başlat</button>
        </section>
      )}
      {phase === 'playing' && (
        <section>
          <div className="clock">
            <span className={left <= 10 ? 'low' : undefined} role="timer">{left} sn</span>
            <span>{TEAM[turn]}: {scores[turn]}</span>
          </div>
          <div className="card">
            <strong>{card.word}</strong>
            <ul>{card.banned.map(word => <li key={word}>{word}</li>)}</ul>
          </div>
          <div className="duo">
            <button className="button disagree" onClick={() => press('taboo')}>Yasak!</button>
            <button className="button agree" onClick={() => press('correct')}>Doğru</button>
          </div>
          <button className="button ghost" disabled={!state.passes} onClick={() => press('pass')}>Pas ({state.passes})</button>
        </section>
      )}
      {phase === 'summary' && (
        <section>
          <h1 className="turn">Süre doldu</h1>
          <p className="lead">{TEAM[turn]} bu turda {state.points} puan aldı.</p>
          <Scores scores={scores} />
          <button className="button primary" onClick={() => dispatch({ type: 'next' })}>
            Sıra {TEAM[turn === 0 ? 1 : 0]}da
          </button>
        </section>
      )}
      {phase === 'over' && (
        <section>
          <div className="stamp" role="status">
            <span>Kazanan</span>
            <strong>{TEAM[turn]}</strong>
          </div>
          <Scores scores={scores} />
          <button className="button primary" onClick={() => dispatch({ type: 'end' })}>Yeni oyun</button>
        </section>
      )}
    </Shell>
  )
}
