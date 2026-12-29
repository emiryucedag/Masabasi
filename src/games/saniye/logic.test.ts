import { describe, expect, test } from 'vitest'
import { CATEGORIES } from './categories'
import { initialState, reducer, restoreSaniye, type Action, type State } from './logic'

const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a), s)
const started = () => run(initialState(), { type: 'start', now: 1000 })

describe('10 saniye', () => {
  test('30 farklı kategori var', () => {
    expect(new Set(CATEGORIES).size).toBe(30)
  })
  test('başlayınca kategori çıkar ve 10 saniye verilir', () => {
    const s = started()
    expect([s.phase, s.endsAt]).toEqual(['running', 11000])
    expect(CATEGORIES[s.current]).toBeDefined()
  })
  test('Geç süreyi 10 saniyeye döndürür, kategori aynı kalır', () => {
    const before = started()
    const s = run(before, { type: 'pass', now: 9000 })
    expect([s.phase, s.endsAt, s.current]).toEqual(['running', 19000, before.current])
  })
  test('süre bittikten sonra basılan Geç kurtarmaz', () => {
    expect(run(started(), { type: 'pass', now: 11000 }).phase).toBe('over')
  })
  test('süre dolmadan bitmez, dolunca biter', () => {
    expect(run(started(), { type: 'timeUp', now: 10999 }).phase).toBe('running')
    expect(run(started(), { type: 'timeUp', now: 11000 }).phase).toBe('over')
  })
  test('30 kategori bitmeden tekrar etmez, oyunu bitirmek desteyi sıfırlamaz', () => {
    let s = initialState()
    const seen = new Set<number>()
    for (let i = 0; i < CATEGORIES.length; i++) {
      s = run(s, { type: 'start', now: 0 })
      seen.add(s.current)
      s = run(s, i % 2 ? { type: 'end' } : { type: 'timeUp', now: 10000 })
    }
    expect(seen.size).toBe(CATEGORIES.length)
  })
  test('yenilemede kayıt aynen döner', () => {
    const s = started()
    expect(restoreSaniye(JSON.stringify(s))).toEqual(s)
    expect(restoreSaniye(null)).toEqual(initialState())
  })
})
