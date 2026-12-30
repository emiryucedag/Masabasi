import { describe, expect, test } from 'vitest'
import { BANK_MS, initialState, reducer, restoreDuello, type Action, type State } from './logic'

const first = () => 0 // ilk turu Kırmızı (0) başlatır
const run = (s: State, ...actions: Action[]) => actions.reduce((acc, a) => reducer(acc, a, first), s)
const ready = () => run(initialState(), { type: 'open' })
const playing = () => run(ready(), { type: 'go', now: 1000 })

describe('kategori düellosu', () => {
  test('açılınca kategori çıkar, iki tarafa 30 saniye verilir, saat henüz işlemez', () => {
    const s = ready()
    expect([s.phase, s.turn, s.left]).toEqual(['ready', 0, [BANK_MS, BANK_MS]])
    expect(s.current).toBeGreaterThanOrEqual(0)
    expect(run(s, { type: 'timeUp', now: 999_999 })).toEqual(s)
  })
  test('sırası gelen kendi yarısına basınca kalan süresi saklanır, saat karşıya geçer', () => {
    const s = run(playing(), { type: 'tap', side: 0, now: 8000 })
    expect([s.phase, s.turn, s.left, s.since]).toEqual(['playing', 1, [23_000, 30_000], 8000])
  })
  test('sırası olmayanın basması sayılmaz', () => {
    const s = playing()
    expect(run(s, { type: 'tap', side: 1, now: 5000 })).toBe(s)
  })
  test('süre dolunca sırası gelen kaybeder, puan rakibe yazılır', () => {
    expect(run(playing(), { type: 'timeUp', now: 30_999 }).phase).toBe('playing')
    const s = run(playing(), { type: 'timeUp', now: 31_000 })
    expect([s.phase, s.turn, s.left[0], s.wins]).toEqual(['over', 0, 0, [0, 1]])
  })
  test('süre bittikten sonra basmak kurtarmaz', () => {
    const s = run(playing(), { type: 'tap', side: 0, now: 31_000 })
    expect([s.phase, s.wins]).toEqual(['over', [0, 1]])
  })
  test('yeni turda kaybeden başlar, süreler yenilenir, puan kalır', () => {
    const lost = run(playing(), { type: 'tap', side: 0, now: 2000 }, { type: 'timeUp', now: 99_000 })
    const s = run(lost, { type: 'open' })
    expect([s.phase, s.turn, s.left, s.wins]).toEqual(['ready', 1, [BANK_MS, BANK_MS], [1, 0]])
    expect(s.current).not.toBe(lost.current)
  })
  test('oyunu bitirmek puanları sıfırlar', () => {
    const s = run(playing(), { type: 'timeUp', now: 99_000 }, { type: 'end' })
    expect([s.phase, s.wins]).toEqual(['setup', [0, 0]])
  })
  test('yenilemede kayıt aynen döner', () => {
    const s = run(playing(), { type: 'tap', side: 0, now: 4000 })
    expect(restoreDuello(JSON.stringify(s))).toEqual(s)
    expect(restoreDuello(null)).toEqual(initialState())
  })
})
