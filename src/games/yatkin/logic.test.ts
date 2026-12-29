import { describe, expect, test } from 'vitest'
import { initialState, reducer, restoreYatkin, type Action, type State } from './logic'
import { ADULT, QUESTIONS } from './questions'

const players = ['Ali', 'Ayşe', 'Mert'].map((name, i) => ({ id: `p${i}`, name }))
const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a), s)
const started = () => run(initialState(), { type: 'start', players })

describe('kim daha yatkın', () => {
  test('en az 150 genel ve 20 yetişkin sorusu var, hepsi farklı ve soru', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(150)
    expect(ADULT.length).toBeGreaterThanOrEqual(20)
    const all = [...QUESTIONS, ...ADULT]
    expect(new Set(all).size).toBe(all.length)
    expect(all.filter(q => !q.endsWith('?'))).toEqual([])
  })
  test('3 kişiden az başlamaz', () => {
    expect(run(initialState(), { type: 'start', players: players.slice(1) }).phase).toBe('setup')
  })
  test('seçilen kişi sonuca yazılır, listede olmayan yok sayılır', () => {
    expect(run(started(), { type: 'pick', id: 'yok' }).phase).toBe('question')
    const s = run(started(), { type: 'pick', id: 'p1' })
    expect([s.phase, s.chosen]).toEqual(['result', 'p1'])
  })
  test('+18 kapalıyken yetişkin sorusu gelmez, sorular tükenmeden tekrar etmez', () => {
    let s = started()
    const seen = new Set([s.current])
    for (let i = 1; i < QUESTIONS.length; i++) {
      s = run(s, { type: 'next' })
      seen.add(s.current)
    }
    expect(seen.size).toBe(QUESTIONS.length)
    expect(Math.max(...seen)).toBeLessThan(QUESTIONS.length)
  })
  test('+18 açılınca yetişkin soruları da desteye girer', () => {
    let s = run(initialState(), { type: 'setAdult', adult: true }, { type: 'start', players })
    let adult = s.current >= QUESTIONS.length
    for (let i = 1; i < QUESTIONS.length + ADULT.length; i++) {
      s = run(s, { type: 'next' })
      adult ||= s.current >= QUESTIONS.length
    }
    expect(adult).toBe(true)
  })
  test('sonraki soru seçimi temizler; bitirince ayar korunur', () => {
    const s = run(started(), { type: 'pick', id: 'p0' }, { type: 'next' })
    expect([s.phase, s.chosen, s.count]).toEqual(['question', null, 2])
    const end = run(run(initialState(), { type: 'setAdult', adult: true }, { type: 'start', players }), { type: 'end' })
    expect([end.phase, end.adult]).toEqual(['setup', true])
  })
  test('yenilemede kayıt aynen döner', () => {
    const s = started()
    expect(restoreYatkin(JSON.stringify(s))).toEqual(s)
    expect(restoreYatkin('x')).toEqual(initialState())
  })
})
