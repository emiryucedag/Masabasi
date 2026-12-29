import type { Player } from '../../game/types'
import { shuffle, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'

export const MIN_PLAYERS = 5
const PHASES = ['setup', 'pass', 'act', 'seen', 'morning', 'day', 'verdict', 'over'] as const

export type Role = 'vampir' | 'doktor' | 'kahin' | 'koylu'
export type State = {
  v: 1
  phase: (typeof PHASES)[number]
  players: Player[]
  roles: Record<string, Role>
  dead: string[]
  index: number // gece sırası: yaşayanlar listesindeki yer
  choices: Record<string, string>
  night: number
  lastDeath: string | null
  winner: 'vampir' | 'koylu' | null
}
export type Action =
  | { type: 'start'; players: Player[] }
  | { type: 'open' }
  | { type: 'choose'; target: string }
  | { type: 'hide' }
  | { type: 'proceed' }
  | { type: 'eliminate'; id: string | null }
  | { type: 'again' }
  | { type: 'end' }

export const initialState = (): State => ({
  v: 1, phase: 'setup', players: [], roles: {}, dead: [], index: 0, choices: {}, night: 0, lastDeath: null, winner: null,
})

export function roleDeck(count: number): Role[] {
  const vampires = count >= 11 ? 3 : count >= 7 ? 2 : 1
  return [
    ...Array<Role>(vampires).fill('vampir'),
    'doktor',
    'kahin',
    ...Array<Role>(count - vampires - 2).fill('koylu'),
  ]
}

export const alive = (s: State) => s.players.filter(p => !s.dead.includes(p.id))

export function targets(s: State, actorId: string) {
  const role = s.roles[actorId]
  return alive(s).filter(p => (role === 'vampir' ? s.roles[p.id] !== 'vampir' : role === 'doktor' || p.id !== actorId))
}

function deal(players: Player[], rng: Rng): State {
  const deck = shuffle(roleDeck(players.length), rng)
  const roles = Object.fromEntries(players.map((p, i) => [p.id, deck[i]]))
  return { ...initialState(), phase: 'pass', players, roles, night: 1 }
}

function kill(s: State, id: string | null): State {
  const next = { ...s, dead: id ? [...s.dead, id] : s.dead, lastDeath: id }
  const living = alive(next)
  const vampires = living.filter(p => next.roles[p.id] === 'vampir').length
  return { ...next, winner: vampires === 0 ? 'koylu' : vampires >= living.length - vampires ? 'vampir' : null }
}

function resolveNight(s: State, rng: Rng): State {
  const living = alive(s)
  const votes: Record<string, number> = {}
  for (const p of living) {
    if (s.roles[p.id] === 'vampir') votes[s.choices[p.id]] = (votes[s.choices[p.id]] ?? 0) + 1
  }
  const top = Math.max(...Object.values(votes))
  const tied = Object.keys(votes).filter(id => votes[id] === top)
  const victim = tied[Math.floor(rng() * tied.length)]
  const saved = living.some(p => s.roles[p.id] === 'doktor' && s.choices[p.id] === victim)
  return { ...kill(s, saved ? null : victim), phase: 'morning' }
}

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  const actor = alive(s)[s.index]
  switch (a.type) {
    case 'start':
      return s.phase === 'setup' && a.players.length >= MIN_PLAYERS ? deal(a.players, rng) : s
    case 'open':
      return s.phase === 'pass' ? { ...s, phase: s.choices[actor.id] ? 'seen' : 'act' } : s
    case 'choose':
      if (s.phase !== 'act' || !targets(s, actor.id).some(p => p.id === a.target)) return s
      return { ...s, phase: 'seen', choices: { ...s.choices, [actor.id]: a.target } }
    case 'hide':
      if (s.phase !== 'seen') return s
      return s.index + 1 < alive(s).length ? { ...s, phase: 'pass', index: s.index + 1 } : resolveNight(s, rng)
    case 'proceed':
      if (s.phase !== 'morning' && s.phase !== 'verdict') return s
      if (s.winner) return { ...s, phase: 'over' }
      if (s.phase === 'morning') return { ...s, phase: 'day' }
      return { ...s, phase: 'pass', index: 0, choices: {}, night: s.night + 1 }
    case 'eliminate':
      if (s.phase !== 'day' || (a.id !== null && !alive(s).some(p => p.id === a.id))) return s
      return { ...kill(s, a.id), phase: 'verdict' }
    case 'again':
      return s.phase === 'over' ? deal(s.players, rng) : s
    case 'end':
      return initialState()
  }
}

export function restoreVampir(raw: string | null): State {
  const s = restore<State>(raw, initialState(), PHASES)
  // yenilemede rol gösterilmez; yapılan seçim kayıtlıdır, değiştirilemez
  return s.phase === 'act' || s.phase === 'seen' ? { ...s, phase: 'pass' } : s
}
