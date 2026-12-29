import { initialState } from './reducer'
import type { GameState } from './types'

export const KEY = 'parti.algi.v1'

const PHASES = ['setup', 'claim', 'vote', 'handoff', 'ballot', 'result']

const isValid = (s: GameState) =>
  s?.version === 1 &&
  PHASES.includes(s.phase) &&
  Array.isArray(s.players) &&
  Array.isArray(s.settings?.categories) &&
  (s.phase === 'setup' ||
    [s.round?.claimantId, s.round?.defendantId].every(id => s.players.some(p => p.id === id)))

export function load(): GameState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as GameState
    if (!isValid(s)) return initialState()
    // yenilemede açık oy pusulası gösterilmez
    return s.phase === 'ballot' ? { ...s, phase: 'handoff' } : s
  } catch {
    return initialState()
  }
}

export function save(state: GameState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // depolama kapalı veya dolu: oyun bellekte devam eder
  }
}
