import type { Player } from '../../game/types'
import { shuffle, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'
import { clean, sameName } from '../../shared/roster'

export const MIN_PLAYERS = 3
export const MAX_CELEB = 40
const PHASES = ['setup', 'pass', 'write', 'deal', 'show', 'talk', 'reveal'] as const

export type State = {
  v: 1
  phase: (typeof PHASES)[number]
  players: Player[]
  index: number
  names: string[]
  used: number[]
  round: { real: number; fake: number; imposterId: string; starterId: string } | null
  roundNo: number
}
export type Action =
  | { type: 'start'; players: Player[] }
  | { type: 'open' }
  | { type: 'submit'; name: string }
  | { type: 'hide' }
  | { type: 'found' }
  | { type: 'next' }
  | { type: 'end' }

export const initialState = (): State =>
  ({ v: 1, phase: 'setup', players: [], index: 0, names: [], used: [], round: null, roundNo: 0 })

export const isTaken = (names: string[], name: string) => names.some(n => sameName(n, name))

export const nameFor = (s: State, playerId: string) =>
  s.names[playerId === s.round!.imposterId ? s.round!.fake : s.round!.real]

function deal(s: State, rng: Rng): State {
  // en az kullanılan iki isim; hangisinin gerçek olacağı yazı tura
  const order = shuffle(s.names.map((_, i) => i), rng).sort((a, b) => s.used[a] - s.used[b])
  const [real, fake] = rng() < 0.5 ? [order[0], order[1]] : [order[1], order[0]]
  const pick = () => s.players[Math.floor(rng() * s.players.length)].id
  return {
    ...s,
    phase: 'deal',
    index: 0,
    used: s.used.map((count, i) => count + (i === real || i === fake ? 1 : 0)),
    round: { real, fake, imposterId: pick(), starterId: pick() },
    roundNo: s.roundNo + 1,
  }
}

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  switch (a.type) {
    case 'start':
      return s.phase === 'setup' && a.players.length >= MIN_PLAYERS
        ? { ...initialState(), phase: 'pass', players: a.players }
        : s
    case 'open':
      return s.phase === 'pass' ? { ...s, phase: 'write' } : s.phase === 'deal' ? { ...s, phase: 'show' } : s
    case 'submit': {
      const name = clean(a.name).slice(0, MAX_CELEB)
      if (s.phase !== 'write' || !name || isTaken(s.names, name)) return s
      const names = [...s.names, name]
      if (names.length < s.players.length) return { ...s, phase: 'pass', index: s.index + 1, names }
      return deal({ ...s, names, used: names.map(() => 0) }, rng)
    }
    case 'hide':
      if (s.phase !== 'show') return s
      return s.index + 1 < s.players.length ? { ...s, phase: 'deal', index: s.index + 1 } : { ...s, phase: 'talk' }
    case 'found':
      return s.phase === 'talk' ? { ...s, phase: 'reveal' } : s
    case 'next':
      return s.phase === 'reveal' ? deal(s, rng) : s
    case 'end':
      return initialState()
  }
}

export function restoreImposter(raw: string | null): State {
  const s = restore<State>(raw, initialState(), PHASES)
  // yenilemede açık isim gösterilmez
  return s.phase === 'show' ? { ...s, phase: 'deal' } : s
}
