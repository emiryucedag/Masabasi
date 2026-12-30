import { shuffle, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'
import { WORDS } from './words'

export const TURNS = 9
export const GREENS = 15
export type Mark = 'g' | 'x' | 'n' // yeşil, siyah, boş
export type Side = 0 | 1
const PHASES = ['setup', 'pass', 'clue', 'guess', 'over'] as const

// [1. oyuncunun anahtarı, 2. oyuncunun anahtarı, kart sayısı]
const PAIRS: [Mark, Mark, number][] = [
  ['g', 'g', 3], ['g', 'n', 5], ['g', 'x', 1], ['n', 'g', 5], ['x', 'g', 1],
  ['x', 'x', 1], ['x', 'n', 1], ['n', 'x', 1], ['n', 'n', 7],
]

export type State = {
  v: 1
  phase: (typeof PHASES)[number]
  deck: number[]
  words: number[] // tahtadaki 25 kelime
  keys: [Mark[], Mark[]]
  found: number[] // bulunan yeşillerin yeri
  missed: [number[], number[]] // o anahtarla açılıp boş çıkanlar
  giver: Side // ipucunu veren; tahmin eden karşıdaki
  turns: number // biten tur
  guessed: number // bu turda bulunan
  last: number | null // son açılan kart
  outcome: 'win' | 'assassin' | 'time' | null
}
export type Action =
  | { type: 'start' }
  | { type: 'peek' }
  | { type: 'hide' }
  | { type: 'open'; pos: number }
  | { type: 'stop' }
  | { type: 'end' }

export const initialState = (): State => ({
  v: 1, phase: 'setup', deck: [], words: [], keys: [[], []], found: [], missed: [[], []],
  giver: 0, turns: 0, guessed: 0, last: null, outcome: null,
})

const other = (side: Side): Side => (side === 0 ? 1 : 0)

// Bu anahtarda bulunmayı bekleyen yeşil kaldı mı?
const hasGreens = (s: State, side: Side) => s.keys[side].some((m, pos) => m === 'g' && !s.found.includes(pos))

function endTurn(s: State): State {
  const turns = s.turns + 1
  if (turns >= TURNS) return { ...s, turns, phase: 'over', outcome: 'time' }
  const next = other(s.giver)
  return { ...s, turns, phase: 'pass', giver: hasGreens(s, next) ? next : s.giver, guessed: 0 }
}

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  switch (a.type) {
    case 'start': {
      const pool = s.deck.length >= 25 ? s.deck : shuffle(WORDS.map((_, i) => i), rng)
      const cells = shuffle(PAIRS.flatMap(([a, b, count]) => Array<[Mark, Mark]>(count).fill([a, b])), rng)
      return {
        ...initialState(), phase: 'pass', words: pool.slice(0, 25), deck: pool.slice(25),
        keys: [cells.map(c => c[0]), cells.map(c => c[1])],
      }
    }
    case 'peek':
      return s.phase === 'pass' ? { ...s, phase: 'clue' } : s
    case 'hide':
      return s.phase === 'clue' ? { ...s, phase: 'guess', last: null } : s
    case 'open': {
      const { pos } = a
      if (s.phase !== 'guess' || s.found.includes(pos) || s.missed[s.giver].includes(pos)) return s
      const mark = s.keys[s.giver][pos]
      if (mark === 'x') return { ...s, last: pos, phase: 'over', outcome: 'assassin' }
      if (mark === 'n') {
        const missed: State['missed'] = [...s.missed]
        missed[s.giver] = [...missed[s.giver], pos]
        return endTurn({ ...s, missed, last: pos })
      }
      const next = { ...s, found: [...s.found, pos], guessed: s.guessed + 1, last: pos }
      if (next.found.length === GREENS) return { ...next, phase: 'over', outcome: 'win' }
      return hasGreens(next, s.giver) ? next : endTurn(next)
    }
    case 'stop':
      return s.phase === 'guess' && s.guessed > 0 ? endTurn(s) : s
    case 'end':
      return { ...initialState(), deck: s.deck } // kelimeler hemen tekrar etmesin
  }
}

// Anahtar açıkken yenilenirse devir ekranına dön: karşıdaki görmesin.
export function restoreGizli(raw: string | null): State {
  const s = restore<State>(raw, initialState(), PHASES)
  return s.phase === 'clue' ? { ...s, phase: 'pass' } : s
}
