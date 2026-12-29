import type { ScreenProps } from '../App'
import { nameOf } from './Roles'

const VERDICT = {
  defendant: 'Masa iddiaya katıldı.',
  claimant: 'Masa iddiaya katılmadı.',
  none: 'Oylar eşit.',
}

export function Result({ state, dispatch }: ScreenProps) {
  const round = state.round!
  const outcome = round.outcome!
  const loser = outcome === 'defendant' ? round.defendantId : outcome === 'claimant' ? round.claimantId : null
  const votes = Object.values(round.votes)
  const yes = votes.filter(v => v === 'yes').length

  return (
    <section>
      <p className="lead">{VERDICT[outcome]}</p>
      {votes.length > 0 && <p className="category">{yes} katılıyor · {votes.length - yes} katılmıyor</p>}
      <div className={loser ? 'stamp' : 'stamp calm'} role="status">
        <span>{loser ? 'Cezayı yiyen' : 'Berabere'}</span>
        <strong>{loser ? nameOf(state, loser) : 'Ceza yok'}</strong>
      </div>
      <button className="button primary" onClick={() => dispatch({ type: 'nextRound' })}>Sonraki tur</button>
    </section>
  )
}
