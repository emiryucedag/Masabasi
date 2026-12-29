import { draw, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'
import { CATEGORIES } from './categories'

export const TURN_MS = 10_000
const PHASES = ['setup', 'running', 'over'] as const

export type State = { v: 1; phase: (typeof PHASES)[number]; deck: number[]; current: number; endsAt: number }
export type Action =
  | { type: 'start'; now: number }
  | { type: 'pass'; now: number }
  | { type: 'timeUp'; now: number }
  | { type: 'end' }

export const initialState = (): State => ({ v: 1, phase: 'setup', deck: [], current: -1, endsAt: 0 })

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  switch (a.type) {
    case 'start': {
      if (s.phase === 'running') return s
      const { card, deck } = draw(s.deck, CATEGORIES.map((_, i) => i), rng, s.current)
      return { ...s, phase: 'running', deck, current: card, endsAt: a.now + TURN_MS }
    }
    case 'pass':
      if (s.phase !== 'running') return s
      return a.now < s.endsAt ? { ...s, endsAt: a.now + TURN_MS } : { ...s, phase: 'over' }
    case 'timeUp':
      return s.phase === 'running' && a.now >= s.endsAt ? { ...s, phase: 'over' } : s
    case 'end':
      return { ...s, phase: 'setup' } // deste korunur: aynı kategoriler hemen dönmesin
  }
}

export const restoreSaniye = (raw: string | null) => restore<State>(raw, initialState(), PHASES)
