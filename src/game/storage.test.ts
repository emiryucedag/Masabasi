import { beforeEach, expect, test, vi } from 'vitest'
import { initialState, reducer } from './reducer'
import { KEY, load, save } from './storage'
import type { Action, GameState } from './types'

let mem: Record<string, string>
beforeEach(() => {
  mem = {}
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => mem[k] ?? null,
    setItem: (k: string, v: string) => { mem[k] = v },
  })
})

const game = (...extra: Action[]): GameState =>
  [...['a', 'b', 'c', 'd'].map(name => ({ type: 'addPlayer', name }) as Action), { type: 'start' } as Action, ...extra]
    .reduce((s, a) => reducer(s, a), initialState())

test('kaydet ve yükle aynı durumu verir', () => {
  const s = game()
  save(s)
  expect(load()).toEqual(s)
})
test.each(['{bozuk', '{"version":0}', 'null', '{"version":1}', '{"version":1,"phase":"claim","players":[],"settings":{"categories":[]},"round":null}'])(
  'geçersiz kayıt boş kuruluma döner: %s',
  raw => {
    mem[KEY] = raw
    expect(load()).toEqual(initialState())
  },
)
test('açık oy pusulası yenilemede "Sıra sende" ekranına döner', () => {
  save(game({ type: 'setVoteMethod', method: 'secret' }, { type: 'toVote' }, { type: 'openBallot' }))
  expect(load().phase).toBe('handoff')
})
test('depolama hata verirse çökmez', () => {
  vi.stubGlobal('localStorage', {
    getItem: () => { throw new Error('kapalı') },
    setItem: () => { throw new Error('dolu') },
  })
  expect(() => save(initialState())).not.toThrow()
  expect(load()).toEqual(initialState())
})
