import { describe, expect, test } from 'vitest'
import { CARDS } from './cards'
import { explainerOf, initialState, members, reducer, restoreYasak, split, type Action, type State } from './logic'

const players = ['a', 'b', 'c', 'd'].map(name => ({ id: name, name }))
const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a), s)
const ready = () => run(initialState(), { type: 'start', players })
const playing = () => run(ready(), { type: 'go', now: 0 })
const upper = (text: string) => text.toLocaleUpperCase('tr')

describe('kartlar', () => {
  test('300 farklı kelime, her birinde kendisi olmayan 5 farklı yasak kelime', () => {
    expect(CARDS).toHaveLength(300)
    expect(new Set(CARDS.map(c => upper(c.word))).size).toBe(300)
    const bad = CARDS.filter(c => new Set(c.banned.map(upper)).size !== 5 || c.banned.map(upper).includes(upper(c.word)))
    expect(bad.map(c => c.word)).toEqual([])
  })
})

describe('takımlar', () => {
  test('varsayılan dağılım dengeli, isme dokununca takım değişir', () => {
    const teams = split(players, {})
    expect([members(players, teams, 0).length, members(players, teams, 1).length]).toEqual([2, 2])
    expect(run(initialState(), { type: 'toggleTeam', id: 'a', players }).teams.a).toBe(1 - teams.a)
  })
  test('karıştırınca da dengeli kalır', () => {
    const s = run(initialState(), { type: 'shuffleTeams', players })
    expect(members(players, s.teams, 0)).toHaveLength(2)
  })
  test('4 kişiden az veya bir takımda 2 kişiden az ise başlamaz', () => {
    expect(run(initialState(), { type: 'start', players: players.slice(1) }).phase).toBe('setup')
    expect(run(initialState(), { type: 'toggleTeam', id: 'a', players }, { type: 'start', players }).phase).toBe('setup')
  })
})

describe('tur', () => {
  test('süre başlayınca kart, 3 pas ve 60 saniye verilir', () => {
    const s = playing()
    expect([s.phase, s.passes, s.endsAt]).toEqual(['playing', 3, 60000])
    expect(CARDS[s.card]).toBeDefined()
  })
  test('doğru +1, yasak −1, her ikisi de yeni kart açar', () => {
    const first = playing()
    const right = run(first, { type: 'correct', now: 1 })
    expect([right.scores[0], right.points]).toEqual([1, 1])
    expect(right.card).not.toBe(first.card)
    expect(run(right, { type: 'taboo', now: 2 }, { type: 'taboo', now: 3 }).scores[0]).toBe(-1)
  })
  test('en fazla 3 pas', () => {
    let s = playing()
    for (let i = 0; i < 3; i++) s = run(s, { type: 'pass', now: 1 })
    expect(s.passes).toBe(0)
    expect(run(s, { type: 'pass', now: 2 })).toBe(s)
  })
  test('süre bittikten sonraki dokunuş puan getirmez', () => {
    const s = run(playing(), { type: 'correct', now: 60000 })
    expect([s.phase, s.scores[0]]).toEqual(['summary', 0])
    expect(run(playing(), { type: 'timeUp', now: 59999 }).phase).toBe('playing')
  })
  test('sıra öteki takıma geçer, anlatan takım içinde döner', () => {
    const turn = (s: State) => run(s, { type: 'go', now: 0 }, { type: 'timeUp', now: 60000 }, { type: 'next' })
    const first = ready()
    const second = turn(first)
    expect([second.phase, second.turn]).toEqual(['ready', 1])
    const third = turn(second)
    expect(third.turn).toBe(0)
    expect(explainerOf(third).id).not.toBe(explainerOf(first).id)
  })
  test('30 puana ulaşan takım kazanır; yeni oyunda takımlar kalır', () => {
    let s = playing()
    for (let i = 0; i < 30; i++) s = run(s, { type: 'correct', now: 1 })
    expect([s.phase, s.turn, s.scores[0]]).toEqual(['over', 0, 30])
    const again = run(s, { type: 'end' })
    expect([again.phase, again.teams]).toEqual(['setup', s.teams])
  })
  test('yenilemede kayıt aynen döner', () => {
    const s = playing()
    expect(restoreYasak(JSON.stringify(s))).toEqual(s)
    expect(restoreYasak('[]')).toEqual(initialState())
  })
})
