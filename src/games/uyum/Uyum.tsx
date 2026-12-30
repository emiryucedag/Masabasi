import { Handoff, Shell } from '../../shared/ui'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { matches, reducer, restoreUyum, type Choice } from './logic'
import { QUESTIONS } from './questions'

export function Uyum({ themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.uyum.v1', reducer, restoreUyum)
  const { phase, first, second } = state
  const total = QUESTIONS.length
  const player = first.length < total ? 1 : 2
  const index = player === 1 ? first.length : second.length
  const same = matches(state)
  const start = () => dispatch({ type: 'start' })

  return (
    <Shell themeSwitch={themeSwitch} step={`${phase}-${player}-${index}`}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' && (
        <section>
          <h1>Ne Kadar Uyumluyuz?</h1>
          <p className="lead">Önce 1. oyuncu {total} “şu mu bu mu” sorusunu cevaplar, sonra 2. oyuncu.</p>
          <p>Diğeri ekrana bakmasın. Sonda kaçında aynı düşündüğünüz çıkar.</p>
          <button className="button primary" onClick={start}>Başlat</button>
        </section>
      )}
      {phase === 'pick' && (
        <section>
          <p className="category">{player}. Oyuncu · {index + 1}/{total}</p>
          <h1>Hangisi?</h1>
          {QUESTIONS[index].map((option, choice) => (
            <button key={option} className="button pick"
              onClick={() => dispatch({ type: 'pick', choice: choice as Choice })}>{option}</button>
          ))}
        </section>
      )}
      {phase === 'pass' && (
        <Handoff progress="1. Oyuncu bitirdi" name="2. Oyuncu" button="Sorulara başla"
          onOpen={() => dispatch({ type: 'open' })} />
      )}
      {phase === 'ready' && (
        <section>
          <h1>İkiniz de bitirdiniz</h1>
          <p className="lead">Telefonu ortaya koyun, sonuca birlikte bakın.</p>
          <button className="button primary" onClick={() => dispatch({ type: 'reveal' })}>Sonucu göster</button>
        </section>
      )}
      {phase === 'result' && (
        <section>
          <div className="stamp calm" role="status">
            <span>Uyumunuz</span>
            <strong>%{Math.round((same / total) * 100)}</strong>
          </div>
          <p className="lead">{total} sorunun {same} tanesinde aynı şeyi seçtiniz.</p>
          <details className="answers">
            <summary className="button">Kim ne dedi?</summary>
            <ol>
              {QUESTIONS.map((q, i) => (
                <li key={i} className={first[i] === second[i] ? 'same' : undefined}>
                  <strong>{q.join(' / ')} · {first[i] === second[i] ? 'Aynı' : 'Farklı'}</strong>
                  <span>1. Oyuncu: {q[first[i]]}</span>
                  <span>2. Oyuncu: {q[second[i]]}</span>
                </li>
              ))}
            </ol>
          </details>
          <button className="button primary" onClick={start}>Yeniden oyna</button>
        </section>
      )}
    </Shell>
  )
}
