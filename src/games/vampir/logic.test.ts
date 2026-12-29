import { describe, expect, test } from 'vitest'
import { alive, initialState, reducer, restoreVampir, roleDeck, targets, type Action, type Role, type State } from './logic'

const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a), s)
const people = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `p${i}`, name: `p${i}` }))
// roller elle verilir: p0 vampir, p1 doktor, p2 kâhin, kalanlar köylü
const game = (n = 5, extra: Partial<Record<string, Role>> = {}): State => {
  const s = run(initialState(), { type: 'start', players: people(n) })
  const base: Role[] = ['vampir', 'doktor', 'kahin']
  const roles = Object.fromEntries(s.players.map((p, i) => [p.id, extra[p.id] ?? base[i] ?? 'koylu']))
  return { ...s, roles }
}
const night = (s: State, choices: Record<string, string>) => {
  let next = s
  while (next.phase === 'pass') {
    const actor = alive(next)[next.index]
    next = run(next, { type: 'open' }, { type: 'choose', target: choices[actor.id] ?? targets(next, actor.id)[0].id }, { type: 'hide' })
  }
  return next
}

describe('kurulum', () => {
  test('5 kişiden az başlamaz', () => {
    expect(run(initialState(), { type: 'start', players: people(4) }).phase).toBe('setup')
  })
  test.each([[5, 1], [6, 1], [7, 2], [10, 2], [11, 3]])('%i kişide %i vampir, birer doktor ve kâhin', (n, vampires) => {
    const roles = roleDeck(n)
    const count = (r: Role) => roles.filter(x => x === r).length
    expect([roles.length, count('vampir'), count('doktor'), count('kahin')]).toEqual([n, vampires, 1, 1])
  })
  test('herkese bir rol dağıtılır', () => {
    const s = run(initialState(), { type: 'start', players: people(6) })
    expect(s.players.map(p => s.roles[p.id]).sort()).toEqual(roleDeck(6).sort())
  })
})

describe('gece', () => {
  test('vampir vampiri, kimse (doktor hariç) kendini seçemez', () => {
    const s = game(7, { p3: 'vampir' })
    expect(targets(s, 'p0').map(p => p.id)).not.toContain('p3')
    expect(targets(s, 'p1').map(p => p.id)).toContain('p1')
    expect(targets(s, 'p2').map(p => p.id)).not.toContain('p2')
    expect(run(s, { type: 'open' }, { type: 'choose', target: 'p3' }).phase).toBe('act')
  })
  test('seçim yapıldıktan sonra yeniden açınca değiştirilemez', () => {
    const s = run(game(), { type: 'open' }, { type: 'choose', target: 'p3' })
    expect(s.phase).toBe('seen')
    const reloaded = restoreVampir(JSON.stringify(s))
    expect(reloaded.phase).toBe('pass')
    expect(run(reloaded, { type: 'open' }).phase).toBe('seen')
  })
  test('yaşayan herkesten sonra kurban ölür', () => {
    const s = night(game(), { p0: 'p3', p1: 'p1' })
    expect([s.phase, s.lastDeath, s.dead]).toEqual(['morning', 'p3', ['p3']])
  })
  test('doktor korursa kimse ölmez', () => {
    const s = night(game(), { p0: 'p3', p1: 'p3' })
    expect([s.lastDeath, s.dead]).toEqual([null, []])
  })
  test('vampirler anlaşamazsa seçilenlerden biri ölür', () => {
    for (let i = 0; i < 50; i++) {
      const s = night(game(7, { p3: 'vampir' }), { p0: 'p4', p3: 'p5', p1: 'p1' })
      expect(['p4', 'p5']).toContain(s.lastDeath)
    }
  })
})

describe('gündüz ve bitiş', () => {
  const morning = () => night(game(), { p0: 'p3', p1: 'p1' })
  test('sabahtan sonra gündüz; elenenin ardından yeni gece, ölü sıraya girmez', () => {
    let s = run(morning(), { type: 'proceed' })
    expect(s.phase).toBe('day')
    s = run(s, { type: 'eliminate', id: 'p4' })
    expect(s.phase).toBe('verdict')
    s = run(s, { type: 'proceed' })
    expect([s.phase, s.night, s.index, s.choices]).toEqual(['pass', 2, 0, {}])
    expect(alive(s).map(p => p.id)).toEqual(['p0', 'p1', 'p2'])
  })
  test('kimse elenmeyebilir', () => {
    const s = run(morning(), { type: 'proceed' }, { type: 'eliminate', id: null })
    expect([s.phase, s.dead]).toEqual(['verdict', ['p3']])
  })
  test('son vampir elenince köylüler kazanır', () => {
    const s = run(morning(), { type: 'proceed' }, { type: 'eliminate', id: 'p0' }, { type: 'proceed' })
    expect([s.phase, s.winner]).toEqual(['over', 'koylu'])
  })
  test('vampirler kalanlara eşitlenince kazanır', () => {
    let s = run(morning(), { type: 'proceed' }, { type: 'eliminate', id: 'p4' }, { type: 'proceed' })
    s = run(night(s, { p0: 'p2', p1: 'p1' }), { type: 'proceed' })
    expect([s.phase, s.winner]).toEqual(['over', 'vampir'])
  })
  test('yeni oyunda aynı oyuncular, temiz tahta', () => {
    const over = run(morning(), { type: 'proceed' }, { type: 'eliminate', id: 'p0' }, { type: 'proceed' })
    const s = run(over, { type: 'again' })
    expect([s.phase, s.dead, s.winner, s.night, s.players.length]).toEqual(['pass', [], null, 1, 5])
  })
  test('bozuk kayıt baştan başlatır', () => {
    expect(restoreVampir('{}')).toEqual(initialState())
  })
})
