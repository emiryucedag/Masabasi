import type { CategoryId } from './categories'
import type { GameState, Outcome, Player, Round, Vote } from './types'

export type Rng = () => number

const pick = <T>(items: T[], rng: Rng): T => items[Math.floor(rng() * items.length)]

/** İddiacı + Sanık sırası ve kategori, önceki turunkiyle aynı gelmez. */
export function drawRound(state: GameState, rng: Rng): Round {
  const { players, settings, round: prev } = state
  const pairs = players.flatMap(a => players.filter(b => b.id !== a.id).map(b => [a.id, b.id]))
  const [claimantId, defendantId] = pick(
    pairs.filter(([a, b]) => a !== prev?.claimantId || b !== prev?.defendantId),
    rng,
  )
  let category: CategoryId | null = null
  if (settings.categoryMode) category = pick(settings.categories.filter(c => c !== prev?.category), rng)
  return { claimantId, defendantId, category, claimNo: 1, votes: {}, outcome: null }
}

export const voters = ({ players, round }: GameState): Player[] =>
  players.filter(p => p.id !== round?.claimantId && p.id !== round?.defendantId)

export function tally(votes: Record<string, Vote>): Outcome {
  const all = Object.values(votes)
  const yes = all.filter(v => v === 'yes').length
  const no = all.length - yes
  return yes > no ? 'defendant' : no > yes ? 'claimant' : 'none'
}
