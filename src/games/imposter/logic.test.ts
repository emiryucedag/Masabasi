import { describe, expect, test } from 'vitest'
import { initialState, nameFor, reducer, restoreImposter, type Action, type State } from './logic'

const players = ['Ali', 'Ayşe', 'Mert'].map((name, i) => ({ id: `p${i}`, name }))
const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a), s)
const collect = (...names: string[]) =>
  names.reduce((s, name) => run(s, { type: 'open' }, { type: 'submit', name }), run(initialState(), { type: 'start', players }))
const lookAll = (s: State) => players.reduce(acc => run(acc, { type: 'open' }, { type: 'hide' }), s)
const playRound = (s: State) => run(lookAll(s), { type: 'found' }, { type: 'next' })

describe('isim toplama', () => {
  test('3 kişiden az başlamaz', () => {
    expect(run(initialState(), { type: 'start', players: players.slice(0, 2) }).phase).toBe('setup')
  })
  test('herkes sırayla yazar; boş ve tekrar eden isim kabul edilmez', () => {
    let s = run(initialState(), { type: 'start', players }, { type: 'open' }, { type: 'submit', name: 'Tarkan' })
    expect([s.phase, s.index]).toEqual(['pass', 1])
    s = run(s, { type: 'open' })
    expect(run(s, { type: 'submit', name: ' tarkan ' })).toBe(s)
    expect(run(s, { type: 'submit', name: '  ' })).toBe(s)
  })
  test('son isimden sonra ilk tur dağıtılır', () => {
    const s = collect('A', 'B', 'C')
    expect([s.phase, s.index, s.roundNo]).toEqual(['deal', 0, 1])
  })
})

describe('tur', () => {
  test('iki farklı isim seçilir; yalnız Imposter diğerini görür', () => {
    for (let i = 0; i < 200; i++) {
      const s = collect('A', 'B', 'C')
      const { real, fake, imposterId } = s.round!
      expect(real).not.toBe(fake)
      for (const p of players) expect(nameFor(s, p.id)).toBe(s.names[p.id === imposterId ? fake : real])
    }
  })
  test('herkes bakınca konuşma, sonra açıklama, sonra aynı isimlerle yeni tur', () => {
    let s = lookAll(collect('A', 'B', 'C'))
    expect(s.phase).toBe('talk')
    s = run(s, { type: 'found' })
    expect(s.phase).toBe('reveal')
    s = run(s, { type: 'next' })
    expect([s.phase, s.index, s.roundNo, s.names.length]).toEqual(['deal', 0, 2, 3])
  })
  test('isimler olabildiğince eşit kullanılır', () => {
    let s = collect('A', 'B', 'C')
    for (let i = 0; i < 60; i++) {
      s = playRound(s)
      expect(Math.max(...s.used) - Math.min(...s.used)).toBeLessThanOrEqual(1)
    }
  })
})

describe('yenileme', () => {
  test('açık isim ekranı "sıra sende" ekranına döner', () => {
    const s = run(collect('A', 'B', 'C'), { type: 'open' })
    expect(s.phase).toBe('show')
    expect(restoreImposter(JSON.stringify(s))).toEqual({ ...s, phase: 'deal' })
  })
  test('bozuk kayıt baştan başlatır', () => {
    expect(restoreImposter('{')).toEqual(initialState())
  })
})
