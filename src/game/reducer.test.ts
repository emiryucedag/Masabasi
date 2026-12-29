import { describe, expect, test } from 'vitest'
import { canStart, initialState, reducer, tally, voters } from './reducer'
import type { Action, GameState } from './types'

const run = (s: GameState, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a), s)
const withPlayers = (...names: string[]) => run(initialState(), ...names.map(name => ({ type: 'addPlayer' as const, name })))
const started = (patch = {}, names = ['Ali', 'Ayşe', 'Mert', 'Ece']) =>
  run(withPlayers(...names), { type: 'updateSettings', patch }, { type: 'start' })
const secretVoting = () => run(started({ voteMethod: 'secret' }), { type: 'toVote' })
const castNext = (s: GameState, vote: 'yes' | 'no') => {
  const next = voters(s).find(p => !(p.id in s.round!.votes))!
  return run(s, { type: 'openBallot' }, { type: 'castVote', voterId: next.id, vote })
}

describe('varsayılanlar ve oyuncular', () => {
  test('varsayılan ayarlar', () => {
    const { settings } = initialState()
    expect(settings).toMatchObject({ categoryMode: false, voteMethod: 'hands', tooEasyRule: true })
    expect(settings.categories).toHaveLength(10)
    expect(settings.categories).not.toContain('yetiskin')
  })
  test('boş ve tekrar eden isim eklenmez (Türkçe büyük harf)', () => {
    expect(withPlayers('Ali', 'ALİ', ' ali ', '   ').players.map(p => p.name)).toEqual(['Ali'])
  })
  test('3 kişiden az veya 2 kategoriden azla başlamaz', () => {
    expect(run(withPlayers('a', 'b'), { type: 'start' }).phase).toBe('setup')
    const one = run(withPlayers('a', 'b', 'c'), { type: 'updateSettings', patch: { categoryMode: true, categories: ['okul'] } })
    expect(canStart(one)).toBe(false)
    expect(run(one, { type: 'start' }).phase).toBe('setup')
  })
})

describe('tur seçimi', () => {
  test('aynı ikili aynı rollerle üst üste gelmez, kategori her tur değişir', () => {
    let s = started({ categoryMode: true, categories: ['okul', 'yemek'] }, ['a', 'b', 'c'])
    let reversed = false
    for (let i = 0; i < 1000; i++) {
      const prev = s.round!
      s = run(s, { type: 'toVote' }, { type: 'handsResult', outcome: 'none' }, { type: 'nextRound' })
      const r = s.round!
      expect(r.claimantId).not.toBe(r.defendantId)
      expect([r.claimantId, r.defendantId]).not.toEqual([prev.claimantId, prev.defendantId])
      expect(r.category).not.toBe(prev.category)
      expect(['okul', 'yemek']).toContain(r.category)
      reversed ||= r.claimantId === prev.defendantId && r.defendantId === prev.claimantId
    }
    expect(reversed).toBe(true)
    expect(s.roundNo).toBe(1001)
  })
  test('kategorisiz modda kategori yok', () => {
    expect(started().round!.category).toBeNull()
  })
  test('çok kolay: ikili ve kategori aynı, iddia numarası artar', () => {
    const s = started({ categoryMode: true })
    const t = run(s, { type: 'tooEasy' })
    expect(t.round).toEqual({ ...s.round, claimNo: 2 })
  })
  test('kural kapalıysa çok kolay etkisiz', () => {
    const s = started({ tooEasyRule: false })
    expect(run(s, { type: 'tooEasy' })).toBe(s)
  })
})

describe('oylama', () => {
  test('tally', () => {
    expect(tally({ a: 'yes', b: 'yes', c: 'no' })).toBe('defendant')
    expect(tally({ a: 'no' })).toBe('claimant')
    expect(tally({ a: 'yes', b: 'no' })).toBe('none')
  })
  test('İddiacı ve Sanık oy vermez', () => {
    const s = started()
    expect(voters(s).map(p => p.id)).not.toContain(s.round!.claimantId)
    expect(voters(s).map(p => p.id)).not.toContain(s.round!.defendantId)
    expect(voters(s)).toHaveLength(2)
  })
  test('gizli oy: handoff → ballot → sonuç', () => {
    let s = secretVoting()
    expect(s.phase).toBe('handoff')
    const first = voters(s)[0]
    expect(run(s, { type: 'castVote', voterId: first.id, vote: 'yes' })).toBe(s)
    s = castNext(s, 'yes')
    expect(s.phase).toBe('handoff')
    s = castNext(s, 'yes')
    expect(s.phase).toBe('result')
    expect(s.round!.outcome).toBe('defendant')
  })
  test('aynı seçmenin ikinci oyu yok sayılır', () => {
    const s = castNext(secretVoting(), 'yes')
    const voted = Object.keys(s.round!.votes)[0]
    const open = run(s, { type: 'openBallot' })
    expect(run(open, { type: 'castVote', voterId: voted, vote: 'no' })).toBe(open)
  })
  test('oylama şekli değişince toplanan oylar silinir', () => {
    const s = run(castNext(secretVoting(), 'yes'), { type: 'setVoteMethod', method: 'hands' })
    expect(s.phase).toBe('vote')
    expect(s.round!.votes).toEqual({})
  })
})

describe('oyuncu çıkarma', () => {
  const five = () => started({}, ['a', 'b', 'c', 'd', 'e'])
  test('rolü olan çıkarılınca yeni tur çekilir', () => {
    const s = five()
    const t = run(s, { type: 'removePlayer', id: s.round!.claimantId })
    expect(t.phase).toBe('claim')
    expect(t.players.map(p => p.id)).toContain(t.round!.claimantId)
    expect(t.players.map(p => p.id)).toContain(t.round!.defendantId)
  })
  test('3 kişinin altına inince kuruluma döner', () => {
    const s = started({}, ['a', 'b', 'c'])
    const t = run(s, { type: 'removePlayer', id: s.players[0].id })
    expect(t.phase).toBe('setup')
    expect(t.round).toBeNull()
  })
  test('son oy bekleyen seçmen çıkarılınca sonuç çıkar', () => {
    let s = run(five(), { type: 'setVoteMethod', method: 'secret' }, { type: 'toVote' })
    s = castNext(castNext(s, 'no'), 'no')
    const waiting = voters(s).find(p => !(p.id in s.round!.votes))!
    s = run(s, { type: 'removePlayer', id: waiting.id })
    expect(s.phase).toBe('result')
    expect(s.round!.outcome).toBe('claimant')
  })
})

describe('ortak listeden güncelleme', () => {
  test('aynı liste gelirse durum değişmez', () => {
    const s = started()
    expect(run(s, { type: 'syncPlayers', players: s.players })).toBe(s)
  })
  test('yeni oyuncu katılır, tur aynı kalır', () => {
    const s = started()
    const players = [...s.players, { id: 'yeni', name: 'Can' }]
    const next = run(s, { type: 'syncPlayers', players })
    expect(next.players).toEqual(players)
    expect(next.round).toEqual(s.round)
  })
  test('rolü olan çıkarılıp yerine biri eklenirse oyun sürer ve yeni ikili çekilir', () => {
    const s = started({}, ['a', 'b', 'c'])
    const players = [...s.players.filter(p => p.id !== s.round!.claimantId), { id: 'yeni', name: 'd' }]
    const next = run(s, { type: 'syncPlayers', players })
    expect(next.phase).toBe('claim')
    expect(next.players).toEqual(players)
    const ids = players.map(p => p.id)
    expect(ids).toContain(next.round!.claimantId)
    expect(ids).toContain(next.round!.defendantId)
  })
  test('3 kişinin altına düşerse kuruluma döner', () => {
    const s = started({}, ['a', 'b', 'c'])
    expect(run(s, { type: 'syncPlayers', players: s.players.slice(1) }).phase).toBe('setup')
  })
})
