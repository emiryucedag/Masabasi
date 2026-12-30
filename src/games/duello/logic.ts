import { draw, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'
import { CATEGORIES } from '../saniye/categories'

export const BANK_MS = 30_000
export type Side = 0 | 1 // 0: Kırmızı (altta), 1: Yeşil (üstte)
const PHASES = ['setup', 'ready', 'playing', 'over'] as const

export type State = {
  v: 1
  phase: (typeof PHASES)[number]
  deck: number[]
  current: number
  turn: Side // sırası gelen; oyun bitince süresi dolan
  left: [number, number] // kalan süre (ms)
  since: number // sırası gelenin saati ne zaman işlemeye başladı
  wins: [number, number]
}
export type Action =
  | { type: 'open' }
  | { type: 'go'; now: number }
  | { type: 'tap'; side: Side; now: number }
  | { type: 'timeUp'; now: number }
  | { type: 'end' }

export const initialState = (): State =>
  ({ v: 1, phase: 'setup', deck: [], current: -1, turn: 0, left: [BANK_MS, BANK_MS], since: 0, wins: [0, 0] })

export const deadline = (s: State) => s.since + s.left[s.turn]

const other = (side: Side): Side => (side === 0 ? 1 : 0)

function lose(s: State): State {
  const left: State['left'] = [...s.left]
  const wins: State['wins'] = [...s.wins]
  left[s.turn] = 0
  wins[other(s.turn)] += 1
  return { ...s, phase: 'over', left, wins }
}

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  switch (a.type) {
    case 'open': {
      if (s.phase === 'ready' || s.phase === 'playing') return s
      const { card, deck } = draw(s.deck, CATEGORIES.map((_, i) => i), rng, s.current)
      const turn: Side = s.phase === 'over' ? s.turn : rng() < 0.5 ? 0 : 1 // kaybeden başlar
      return { ...s, phase: 'ready', deck, current: card, turn, left: [BANK_MS, BANK_MS] }
    }
    case 'go':
      return s.phase === 'ready' ? { ...s, phase: 'playing', since: a.now } : s
    case 'tap': {
      if (s.phase !== 'playing' || a.side !== s.turn) return s
      if (a.now >= deadline(s)) return lose(s)
      const left: State['left'] = [...s.left]
      left[s.turn] = deadline(s) - a.now
      return { ...s, left, turn: other(s.turn), since: a.now }
    }
    case 'timeUp':
      return s.phase === 'playing' && a.now >= deadline(s) ? lose(s) : s
    case 'end':
      return { ...s, phase: 'setup', wins: [0, 0] } // deste korunur
  }
}

export const restoreDuello = (raw: string | null) => restore<State>(raw, initialState(), PHASES)
