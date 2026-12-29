import type { ScreenProps } from '../App'
import { voters } from '../game/reducer'
import { MethodSwitch } from './MethodSwitch'
import { nameOf, Roles } from './Roles'

export function VoteSecret({ state, dispatch }: ScreenProps) {
  const round = state.round!
  const all = voters(state)
  const voter = all.find(p => !(p.id in round.votes))
  if (!voter) return null
  const progress = `${all.filter(p => p.id in round.votes).length + 1}. oy / ${all.length}`

  if (state.phase === 'handoff') {
    return (
      <section>
        <p className="category">{progress}</p>
        <h1 className="turn">Sıra sende,<br />{voter.name}</h1>
        <p className="lead">Telefonu al. Ekranı kimseye gösterme.</p>
        <button className="button primary" onClick={() => dispatch({ type: 'openBallot' })}>
          Ben {voter.name}, oy vereceğim
        </button>
        <MethodSwitch state={state} dispatch={dispatch} />
      </section>
    )
  }

  const cast = (vote: 'yes' | 'no') => dispatch({ type: 'castVote', voterId: voter.id, vote })
  return (
    <section>
      <Roles state={state} />
      <p className="lead">{voter.name}, {nameOf(state, round.claimantId)} haklı mı?</p>
      {/* key: aynı düğmeye art arda dokunuş bir sonraki seçmenin oyu olmasın */}
      <button key={`y${voter.id}`} className="button agree" onClick={() => cast('yes')}>Katılıyorum</button>
      <button key={`n${voter.id}`} className="button disagree" onClick={() => cast('no')}>Katılmıyorum</button>
    </section>
  )
}
