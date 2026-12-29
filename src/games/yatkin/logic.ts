import type { Player } from '../../game/types'
import { draw, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'
import { ADULT, QUESTIONS } from './questions'

export const MIN_PLAYERS = 3
const PHASES = ['setup', 'question', 'result'] as const
const ALL = [...QUESTIONS, ...ADULT]

export type State = {
  v: 1
  phase: (typeof PHASES)[number]
  players: Player[]
  adult: boolean
  deck: number[]
  current: number
  chosen: string | null
  count: number
}
export type Action =
  | { type: 'setAdult'; adult: boolean }
  | { type: 'start'; players: Player[] }
  | { type: 'pick'; id: string }
  | { type: 'next' }
  | { type: 'end' }

export const initialState = (): State =>
  ({ v: 1, phase: 'setup', players: [], adult: false, deck: [], current: -1, chosen: null, count: 0 })

export const questionText = (index: number) => ALL[index]

function ask(s: State, rng: Rng): State {
  const pool = (s.adult ? ALL : QUESTIONS).map((_, i) => i)
  const { card, deck } = draw(s.deck, pool, rng, s.current)
  return { ...s, phase: 'question', deck, current: card, chosen: null, count: s.count + 1 }
}

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  switch (a.type) {
    case 'setAdult':
      // eski deste eski havuzdan; yeni ayarla yeniden karılır
      return s.phase === 'setup' && a.adult !== s.adult ? { ...s, adult: a.adult, deck: [] } : s
    case 'start':
      return s.phase === 'setup' && a.players.length >= MIN_PLAYERS ? ask({ ...s, players: a.players, count: 0 }, rng) : s
    case 'pick':
      return s.phase === 'question' && s.players.some(p => p.id === a.id) ? { ...s, phase: 'result', chosen: a.id } : s
    case 'next':
      return s.phase === 'setup' ? s : ask(s, rng)
    case 'end':
      return { ...s, phase: 'setup', chosen: null }
  }
}

export const restoreYatkin = (raw: string | null) => restore<State>(raw, initialState(), PHASES)
