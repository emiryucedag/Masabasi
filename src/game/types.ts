import type { CategoryId } from './categories'

export type Vote = 'yes' | 'no'
export type Outcome = 'defendant' | 'claimant' | 'none'
export type VoteMethod = 'hands' | 'secret'
export type Phase = 'setup' | 'claim' | 'vote' | 'handoff' | 'ballot' | 'result'
export type Player = { id: string; name: string }
export type Settings = { categoryMode: boolean; categories: CategoryId[]; voteMethod: VoteMethod; tooEasyRule: boolean }
export type Round = {
  claimantId: string
  defendantId: string
  category: CategoryId | null
  claimNo: number
  votes: Record<string, Vote>
  outcome: Outcome | null
}
export type GameState = {
  version: 1
  phase: Phase
  players: Player[]
  settings: Settings
  round: Round | null
  roundNo: number
}
export type Action =
  | { type: 'addPlayer'; name: string }
  | { type: 'removePlayer'; id: string }
  | { type: 'syncPlayers'; players: Player[] }
  | { type: 'updateSettings'; patch: Partial<Settings> }
  | { type: 'start' }
  | { type: 'tooEasy' }
  | { type: 'toVote' }
  | { type: 'setVoteMethod'; method: VoteMethod }
  | { type: 'handsResult'; outcome: Outcome }
  | { type: 'openBallot' }
  | { type: 'castVote'; voterId: string; vote: Vote }
  | { type: 'nextRound' }
  | { type: 'endGame' }
