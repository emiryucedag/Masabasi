import type { ScreenProps } from '../App'
import { nameOf, Roles } from './Roles'

export function Claim({ state, dispatch }: ScreenProps) {
  const round = state.round!
  return (
    <section>
      <Roles state={state} />
      <p className="lead" role="status">
        {round.claimNo > 1 ? 'Çok kolaydı. ' : ''}
        {nameOf(state, round.claimantId)}, {nameOf(state, round.defendantId)} hakkında
        {round.claimNo > 1 ? ' yeni bir' : ' bir'} iddia söyle.
      </p>
      <button className="button primary" onClick={() => dispatch({ type: 'toVote' })}>Oylamaya geç</button>
      {state.settings.tooEasyRule && (
        <>
          <button className="button ghost" onClick={() => dispatch({ type: 'tooEasy' })}>Çok kolay!</button>
          <p className="hint">Masanın çoğu “bu çok garanti” diyorsa bas.</p>
        </>
      )}
    </section>
  )
}
