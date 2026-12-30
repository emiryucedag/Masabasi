import { describe, expect, test } from 'vitest'
import { initialState, matches, reducer, restoreUyum, type Action, type Choice, type State } from './logic'
import { QUESTIONS } from './questions'

const run = (s: State, ...actions: Action[]) => actions.reduce(reducer, s)
const picks = (choice: Choice, count = QUESTIONS.length): Action[] => Array(count).fill({ type: 'pick', choice })
const started = () => run(initialState(), { type: 'start' })
const firstDone = () => run(started(), ...picks(0))
const bothDone = (second: Action[]) => run(firstDone(), { type: 'open' }, ...second)

describe('ne kadar uyumluyuz', () => {
  test('30 farklı soru var, her birinin iki farklı seçeneği var', () => {
    expect(QUESTIONS).toHaveLength(30)
    expect(new Set(QUESTIONS.map(q => q.join('/'))).size).toBe(30)
    expect(QUESTIONS.every(([a, b]) => a !== b)).toBe(true)
  })
  test('önce 1. oyuncunun cevapları toplanır', () => {
    const s = run(started(), ...picks(1, 3))
    expect([s.phase, s.first, s.second]).toEqual(['pick', [1, 1, 1], []])
  })
  test('1. oyuncu bitince telefon devredilir, devir ekranında cevap sayılmaz', () => {
    const s = firstDone()
    expect(s.phase).toBe('pass')
    expect(run(s, ...picks(1, 1))).toBe(s)
  })
  test('2. oyuncu bitince sonuç hemen açılmaz, istenince açılır', () => {
    const s = bothDone(picks(1))
    expect([s.phase, s.first.length, s.second.length]).toEqual(['ready', 30, 30])
    expect(run(s, { type: 'reveal' }).phase).toBe('result')
  })
  test('aynı seçilen sorular sayılır', () => {
    expect(matches(bothDone(picks(0)))).toBe(30)
    expect(matches(bothDone([...picks(0, 12), ...picks(1, 18)]))).toBe(12)
  })
  test('yeniden başlamak ve oyunu bitirmek cevapları siler', () => {
    const done = run(bothDone(picks(1)), { type: 'reveal' })
    expect(run(done, { type: 'start' })).toEqual(started())
    expect(run(done, { type: 'end' })).toEqual(initialState())
  })
  test('yenilemede kayıt aynen döner', () => {
    const s = run(firstDone(), { type: 'open' }, ...picks(1, 7))
    expect(restoreUyum(JSON.stringify(s))).toEqual(s)
    expect(restoreUyum(null)).toEqual(initialState())
  })
})
