import { categoryName } from '../game/categories'
import type { GameState } from '../game/types'

export const nameOf = (state: GameState, id: string) => state.players.find(p => p.id === id)?.name ?? ''

export function Roles({ state }: { state: GameState }) {
  const round = state.round!
  return (
    <>
      {round.category && <p className="category">Kategori: <strong>{categoryName(round.category)}</strong></p>}
      <dl className="roles">
        <div>
          <dt>İddiacı</dt>
          <dd>{nameOf(state, round.claimantId)}</dd>
        </div>
        <div>
          <dt>Sanık</dt>
          <dd>{nameOf(state, round.defendantId)}</dd>
        </div>
      </dl>
    </>
  )
}
