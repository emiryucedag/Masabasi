import { describe, expect, test } from 'vitest'
import { initialState, reducer, restoreGizli, TURNS, type Action, type Mark, type Side, type State } from './logic'
import { WORDS } from './words'

const seeded = (seed = 7) => () => (seed = (seed * 16807) % 2147483647) / 2147483647
const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a, seeded()), s)
const started = () => run(initialState(), { type: 'start' })
const guessing = (s: State = started()) => run(s, { type: 'peek' }, { type: 'hide' })

const spots = (s: State, side: Side, mark: Mark) =>
  s.keys[side].flatMap((m, pos) => (m === mark && !s.found.includes(pos) ? [pos] : []))
const open = (pos: number): Action => ({ type: 'open', pos })

describe('gizli kelimeler', () => {
  test('havuzda en az 150 farklı, kısa kelime var', () => {
    expect(new Set(WORDS).size).toBe(WORDS.length)
    expect(WORDS.length).toBeGreaterThanOrEqual(150)
    expect(WORDS.filter(w => w.length > 8)).toEqual([])
  })
  test('25 farklı kelime; her anahtarda 9 yeşil, 3 siyah, 13 boş; toplam 15 yeşil', () => {
    const s = started()
    expect(new Set(s.words).size).toBe(25)
    for (const key of s.keys) {
      expect(['g', 'x', 'n'].map(m => key.filter(k => k === m).length)).toEqual([9, 3, 13])
    }
    const pairs = s.keys[0].map((m, pos) => m + s.keys[1][pos])
    expect(pairs.filter(p => p.includes('g'))).toHaveLength(15)
    expect(pairs.filter(p => p === 'xx')).toHaveLength(1)
  })
  test('devir, anahtar, tahmin sırasıyla ilerler', () => {
    const s = started()
    expect([s.phase, s.giver, s.turns]).toEqual(['pass', 0, 0])
    expect(run(s, { type: 'peek' }).phase).toBe('clue')
    expect(guessing(s).phase).toBe('guess')
  })
  test('yeşil bulunca devam edilir; turu bitirince ipucu sırası karşıya geçer', () => {
    const s = guessing()
    const hit = run(s, open(spots(s, 0, 'g')[0]))
    expect([hit.phase, hit.found.length, hit.guessed]).toEqual(['guess', 1, 1])
    const next = run(hit, { type: 'stop' })
    expect([next.phase, next.giver, next.turns, next.guessed]).toEqual(['pass', 1, 1, 0])
  })
  test('hiç kart açmadan tur bitirilemez', () => {
    const s = guessing()
    expect(run(s, { type: 'stop' })).toBe(s)
  })
  test('boş kart turu bitirir; aynı anahtarda yeniden açılamaz, diğerinde açılabilir', () => {
    const s = guessing()
    const blank = spots(s, 0, 'n').find(pos => s.keys[1][pos] === 'g')!
    const next = run(s, open(blank))
    expect([next.phase, next.giver, next.turns]).toEqual(['pass', 1, 1])
    expect(run(guessing(next), open(blank)).found).toContain(blank)
    const back = guessing({ ...next, giver: 0 })
    expect(run(back, open(blank))).toBe(back)
  })
  test('siyah kart oyunu kaybettirir', () => {
    const s = guessing()
    const lost = run(s, open(spots(s, 0, 'x')[0]))
    expect([lost.phase, lost.outcome]).toEqual(['over', 'assassin'])
  })
  test('anahtardaki bütün yeşiller bulununca tur kendiliğinden biter', () => {
    const s = guessing()
    const done = run(s, ...spots(s, 0, 'g').map(open))
    expect([done.phase, done.giver, done.found.length]).toEqual(['pass', 1, 9])
  })
  test('15 yeşil bulununca kazanılır', () => {
    const s = guessing()
    const half = run(s, ...spots(s, 0, 'g').map(open))
    const second = guessing(half)
    const won = run(second, ...spots(second, 1, 'g').map(open))
    expect([won.phase, won.outcome, won.found.length]).toEqual(['over', 'win', 15])
  })
  test('karşı tarafın yeşili kalmadıysa ipucunu aynı kişi vermeye devam eder', () => {
    const s = guessing()
    const onlyMine = { ...s, found: spots(s, 1, 'g') }
    const next = run(onlyMine, open(spots(onlyMine, 0, 'n')[0]))
    expect([next.phase, next.giver]).toEqual(['pass', 0])
  })
  test('son turda da bulunamazsa kaybedilir', () => {
    const s = guessing({ ...started(), turns: TURNS - 1 })
    const lost = run(s, open(spots(s, 0, 'n')[0]))
    expect([lost.phase, lost.outcome]).toEqual(['over', 'time'])
  })
  test('bulunmuş karta ve tahmin dışında açmaya tepki verilmez', () => {
    const s = guessing()
    const pos = spots(s, 0, 'g')[0]
    const hit = run(s, open(pos))
    expect(run(hit, open(pos))).toBe(hit)
    const idle = started()
    expect(run(idle, open(pos))).toBe(idle)
  })
  test('oyunu bitirip yenisini kurunca önceki kelimeler hemen dönmez', () => {
    const first = started()
    const again = run(first, { type: 'end' }, { type: 'start' })
    expect(again.words.filter(w => first.words.includes(w))).toEqual([])
  })
  test('yenilemede kayıt döner; anahtar açıkken yenilenirse devir ekranına alınır', () => {
    const s = guessing()
    expect(restoreGizli(JSON.stringify(s))).toEqual(s)
    const peeking = run(started(), { type: 'peek' })
    expect(restoreGizli(JSON.stringify(peeking)).phase).toBe('pass')
    expect(restoreGizli(null)).toEqual(initialState())
  })
})
