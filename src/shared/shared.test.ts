import { describe, expect, test } from 'vitest'
import { draw, shuffle } from './random'
import { restore } from './restore'
import { addName, restoreRoster } from './roster'

const names = (raw: string | null, legacy: string | null = null) => restoreRoster(raw, legacy).map(p => p.name)

describe('ortak oyuncu listesi', () => {
  test('kayıtlı liste okunur', () => {
    expect(names('[{"id":"1","name":"Ali"}]')).toEqual(['Ali'])
  })
  test('liste yoksa eski Algı Operasyonu kaydındaki oyuncular alınır', () => {
    expect(names(null, '{"players":[{"id":"1","name":"Ece"}]}')).toEqual(['Ece'])
  })
  test('bozuk kayıt boş liste verir', () => {
    expect(names('{', '{')).toEqual([])
    expect(names('[{"id":1}]')).toEqual([])
  })
  test('boş ve tekrar eden isim eklenmez', () => {
    const one = addName([], '  Ali  ')
    expect(one.map(p => p.name)).toEqual(['Ali'])
    expect(addName(one, 'ALİ')).toBe(one)
    expect(addName(one, '  ')).toBe(one)
  })
})

describe('karma ve deste', () => {
  test('shuffle aynı elemanları verir', () => {
    expect(shuffle([1, 2, 3, 4], Math.random).sort()).toEqual([1, 2, 3, 4])
  })
  test('havuz bitmeden kart tekrar etmez, deste bitince yeniden karılır ve üst üste gelmez', () => {
    let deck: number[] = []
    let last = -1
    for (let round = 0; round < 200; round++) {
      const seen = new Set<number>()
      for (let i = 0; i < 5; i++) {
        const next = draw(deck, [0, 1, 2, 3, 4], Math.random, last)
        expect(next.card).not.toBe(last)
        seen.add(next.card)
        deck = next.deck
        last = next.card
      }
      expect(seen.size).toBe(5)
    }
  })
})

describe('kayıttan geri yükleme', () => {
  const initial: { v: 1; phase: 'setup' | 'play' } = { v: 1, phase: 'setup' }
  test('geçerli kayıt aynen döner', () => {
    expect(restore('{"v":1,"phase":"play"}', initial, ['setup', 'play'])).toEqual({ v: 1, phase: 'play' })
  })
  test('boş, bozuk, eski sürüm veya bilinmeyen ekran baştan başlatır', () => {
    for (const raw of [null, '{', '{"v":2,"phase":"play"}', '{"v":1,"phase":"x"}', '7'])
      expect(restore(raw, initial, ['setup', 'play'])).toBe(initial)
  })
})
