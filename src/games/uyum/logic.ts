import { restore } from '../../shared/restore'
import { QUESTIONS } from './questions'

export type Choice = 0 | 1
const PHASES = ['setup', 'pick', 'pass', 'ready', 'result'] as const

export type State = { v: 1; phase: (typeof PHASES)[number]; first: Choice[]; second: Choice[] }
export type Action =
  | { type: 'start' }
  | { type: 'pick'; choice: Choice }
  | { type: 'open' }
  | { type: 'reveal' }
  | { type: 'end' }

export const initialState = (): State => ({ v: 1, phase: 'setup', first: [], second: [] })

export const matches = (s: State) => s.first.filter((choice, i) => choice === s.second[i]).length

export function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'start':
      return { ...initialState(), phase: 'pick' }
    case 'pick': {
      if (s.phase !== 'pick') return s
      if (s.first.length < QUESTIONS.length) {
        const first = [...s.first, a.choice]
        return { ...s, first, phase: first.length < QUESTIONS.length ? 'pick' : 'pass' }
      }
      const second = [...s.second, a.choice]
      return { ...s, second, phase: second.length < QUESTIONS.length ? 'pick' : 'ready' }
    }
    case 'open':
      return s.phase === 'pass' ? { ...s, phase: 'pick' } : s
    case 'reveal':
      return s.phase === 'ready' ? { ...s, phase: 'result' } : s
    case 'end':
      return initialState()
  }
}

export const restoreUyum = (raw: string | null) => restore<State>(raw, initialState(), PHASES)
