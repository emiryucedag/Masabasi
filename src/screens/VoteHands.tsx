import type { ScreenProps } from '../App'
import { MethodSwitch } from './MethodSwitch'
import { Roles } from './Roles'

export function VoteHands({ state, dispatch }: ScreenProps) {
  const result = (outcome: 'defendant' | 'claimant' | 'none') => dispatch({ type: 'handsResult', outcome })
  return (
    <section>
      <Roles state={state} />
      <p className="lead">Üç deyince el kaldırın. Çoğunluk ne dedi?</p>
      <button className="button agree" onClick={() => result('defendant')}>Katılıyoruz</button>
      <button className="button disagree" onClick={() => result('claimant')}>Katılmıyoruz</button>
      <button className="button ghost" onClick={() => result('none')}>Berabere</button>
      <MethodSwitch state={state} dispatch={dispatch} />
    </section>
  )
}
