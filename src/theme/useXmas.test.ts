import { afterEach, describe, expect, test, vi } from 'vitest'
import { startsXmas } from './useXmas'

const withStored = (value: string | null) => {
  vi.stubGlobal('localStorage', { getItem: () => value })
  return startsXmas()
}

describe('yılbaşı teması varsayılanı', () => {
  afterEach(() => vi.unstubAllGlobals())

  test('ilk girişte açık gelir', () => expect(withStored(null)).toBe(true))
  test('eskiden kendiliğinden yazılan boş kayıt kapalı sayılmaz', () => expect(withStored('')).toBe(true))
  test('kapatan kişide kapalı kalır', () => expect(withStored('off')).toBe(false))
  test('açık bırakanda açık kalır', () => expect(withStored('xmas')).toBe(true))
  test('depolama kapalıysa açık gelir', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('kapalı') } })
    expect(startsXmas()).toBe(true)
  })
})
