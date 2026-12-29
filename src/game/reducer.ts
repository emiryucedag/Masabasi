import { addName, MAX_NAME } from '../shared/roster'
import { CATEGORIES } from './categories'
import { drawRound, tally, voters, type Rng } from './rules'
import type { Action, GameState, Round } from './types'

export { MAX_NAME, tally, voters }

export const MIN_PLAYERS = 3

export const initialState = (): GameState => ({
  version: 1,
  phase: 'setup',
  players: [],
  settings: {
    categoryMode: false,
    categories: CATEGORIES.map(c => c.id).filter(id => id !== 'yetiskin'),
    voteMethod: 'hands',
    tooEasyRule: true,
  },
  round: null,
  roundNo: 0,
})

export const canStart = ({ players, settings }: GameState) =>
  players.length >= MIN_PLAYERS && (!settings.categoryMode || settings.categories.length >= 2)

const finishIfAllVoted = (state: GameState, round: Round): GameState =>
  voters({ ...state, round }).every(p => p.id in round.votes)
    ? { ...state, phase: 'result', round: { ...round, outcome: tally(round.votes) } }
    : { ...state, phase: 'handoff', round }

export function reducer(state: GameState, action: Action, rng: Rng = Math.random): GameState {
  const { phase, round, settings } = state
  const voting = phase === 'vote' || phase === 'handoff' || phase === 'ballot'

  switch (action.type) {
    case 'addPlayer': {
      const players = addName(state.players, action.name)
      return players === state.players ? state : { ...state, players }
    }
    case 'syncPlayers': {
      const removed = state.players.filter(p => !action.players.some(q => q.id === p.id))
      if (!removed.length && state.players.length === action.players.length) return state
      // önce yeniler eklenir ki yer değiştirme sırasında oyun 3 kişinin altına düşmüş sayılmasın
      const added = action.players.filter(p => !state.players.some(q => q.id === p.id))
      const merged = { ...state, players: [...state.players, ...added] }
      const trimmed = removed.reduce((s, p) => reducer(s, { type: 'removePlayer', id: p.id }, rng), merged)
      return { ...trimmed, players: action.players }
    }
    case 'removePlayer': {
      const next = { ...state, players: state.players.filter(p => p.id !== action.id) }
      if (!round) return next
      if (next.players.length < MIN_PLAYERS) return { ...next, phase: 'setup', round: null, roundNo: 0 }
      if (action.id === round.claimantId || action.id === round.defendantId) {
        return { ...next, phase: 'claim', round: drawRound(next, rng) }
      }
      const { [action.id]: _, ...votes } = round.votes
      const trimmed = { ...round, votes }
      if (phase === 'handoff' || phase === 'ballot') return finishIfAllVoted(next, trimmed)
      return { ...next, round: trimmed }
    }
    case 'updateSettings':
      return phase === 'setup' ? { ...state, settings: { ...settings, ...action.patch } } : state
    case 'start':
      if (phase !== 'setup' || !canStart(state)) return state
      return { ...state, phase: 'claim', round: drawRound(state, rng), roundNo: 1 }
    case 'tooEasy':
      if (phase !== 'claim' || !round || !settings.tooEasyRule) return state
      return { ...state, round: { ...round, claimNo: round.claimNo + 1 } }
    case 'toVote':
      if (phase !== 'claim') return state
      return { ...state, phase: settings.voteMethod === 'hands' ? 'vote' : 'handoff' }
    case 'setVoteMethod': {
      if (settings.voteMethod === action.method) return state
      const next = { ...state, settings: { ...settings, voteMethod: action.method } }
      if (!voting || !round) return next
      return { ...next, phase: action.method === 'hands' ? 'vote' : 'handoff', round: { ...round, votes: {} } }
    }
    case 'handsResult':
      if (phase !== 'vote' || !round) return state
      return { ...state, phase: 'result', round: { ...round, outcome: action.outcome } }
    case 'openBallot':
      return phase === 'handoff' ? { ...state, phase: 'ballot' } : state
    case 'castVote': {
      if (phase !== 'ballot' || !round) return state
      if (action.voterId in round.votes || !voters(state).some(p => p.id === action.voterId)) return state
      return finishIfAllVoted(state, { ...round, votes: { ...round.votes, [action.voterId]: action.vote } })
    }
    case 'nextRound':
      if (phase !== 'result') return state
      return { ...state, phase: 'claim', round: drawRound(state, rng), roundNo: state.roundNo + 1 }
    case 'endGame':
      return { ...state, phase: 'setup', round: null, roundNo: 0 }
  }
}
