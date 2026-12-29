import type { Player } from '../../game/types'
import { draw, shuffle, type Rng } from '../../shared/random'
import { restore } from '../../shared/restore'
import { CARDS } from './cards'

export const MIN_PLAYERS = 4
export const TURN_MS = 60_000
export const TARGET = 30
const PASSES = 3
const PHASES = ['setup', 'ready', 'playing', 'summary', 'over'] as const

export type Team = 0 | 1
export type Teams = Record<string, Team>
export type State = {
  v: 1
  phase: (typeof PHASES)[number]
  players: Player[]
  teams: Teams
  scores: [number, number]
  turn: Team
  explainer: [number, number]
  deck: number[]
  card: number
  passes: number
  points: number
  endsAt: number
}
export type Action =
  | { type: 'toggleTeam'; id: string; players: Player[] }
  | { type: 'shuffleTeams'; players: Player[] }
  | { type: 'start'; players: Player[] }
  | { type: 'go'; now: number }
  | { type: 'correct'; now: number }
  | { type: 'taboo'; now: number }
  | { type: 'pass'; now: number }
  | { type: 'timeUp'; now: number }
  | { type: 'next' }
  | { type: 'end' }

export const initialState = (): State => ({
  v: 1, phase: 'setup', players: [], teams: {}, scores: [0, 0], turn: 0, explainer: [0, 0],
  deck: [], card: -1, passes: PASSES, points: 0, endsAt: 0,
})

// Elle seçilmiş takımlar korunur; yeni gelen az kişili takıma girer.
export function split(players: Player[], teams: Teams): Teams {
  const out: Teams = {}
  const size = [0, 0]
  const join = (id: string, team: Team) => {
    out[id] = team
    size[team]++
  }
  for (const p of players) if (p.id in teams) join(p.id, teams[p.id])
  for (const p of players) if (!(p.id in out)) join(p.id, size[0] <= size[1] ? 0 : 1)
  return out
}

export const members = (players: Player[], teams: Teams, team: Team) => players.filter(p => teams[p.id] === team)

export const explainerOf = (s: State) => {
  const team = members(s.players, s.teams, s.turn)
  return team[s.explainer[s.turn] % team.length]
}

export const canStart = (players: Player[], teams: Teams) =>
  players.length >= MIN_PLAYERS && ([0, 1] as const).every(t => members(players, teams, t).length >= 2)

function nextCard(s: State, rng: Rng): State {
  const { card, deck } = draw(s.deck, CARDS.map((_, i) => i), rng, s.card)
  return { ...s, card, deck }
}

const score = (s: State, delta: number): State => {
  const scores: [number, number] = [...s.scores]
  scores[s.turn] += delta
  return { ...s, scores, points: s.points + delta }
}

export function reducer(s: State, a: Action, rng: Rng = Math.random): State {
  switch (a.type) {
    case 'toggleTeam': {
      if (s.phase !== 'setup') return s
      const teams = split(a.players, s.teams)
      return { ...s, teams: { ...teams, [a.id]: teams[a.id] === 0 ? 1 : 0 } }
    }
    case 'shuffleTeams':
      return s.phase === 'setup'
        ? { ...s, teams: Object.fromEntries(shuffle(a.players, rng).map((p, i) => [p.id, (i % 2) as Team])) }
        : s
    case 'start': {
      const teams = split(a.players, s.teams)
      if (s.phase !== 'setup' || !canStart(a.players, teams)) return s
      return { ...s, phase: 'ready', players: a.players, teams, scores: [0, 0], turn: 0, explainer: [0, 0] }
    }
    case 'go':
      if (s.phase !== 'ready') return s
      return nextCard({ ...s, phase: 'playing', passes: PASSES, points: 0, endsAt: a.now + TURN_MS }, rng)
    case 'correct':
    case 'taboo':
    case 'pass': {
      if (s.phase !== 'playing') return s
      if (a.now >= s.endsAt) return { ...s, phase: 'summary' }
      if (a.type === 'pass') return s.passes > 0 ? nextCard({ ...s, passes: s.passes - 1 }, rng) : s
      const next = score(s, a.type === 'correct' ? 1 : -1)
      return next.scores[s.turn] >= TARGET ? { ...next, phase: 'over' } : nextCard(next, rng)
    }
    case 'timeUp':
      return s.phase === 'playing' && a.now >= s.endsAt ? { ...s, phase: 'summary' } : s
    case 'next': {
      if (s.phase !== 'summary') return s
      const explainer: [number, number] = [...s.explainer]
      explainer[s.turn]++
      return { ...s, phase: 'ready', turn: s.turn === 0 ? 1 : 0, explainer }
    }
    case 'end':
      return { ...s, phase: 'setup' }
  }
}

export const restoreYasak = (raw: string | null) => restore<State>(raw, initialState(), PHASES)
