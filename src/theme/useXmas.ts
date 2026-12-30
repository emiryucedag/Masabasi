import { useLayoutEffect, useState } from 'react'

const KEY = 'parti.theme'

// Tema açık gelir; 'off' yalnızca anahtarla kapatan kişide kayıtlıdır.
export const startsXmas = () => {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

export function useXmas() {
  const [xmas, setXmas] = useState(startsXmas)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = xmas ? 'xmas' : ''
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', xmas ? '#102B21' : '#EDE6D6')
    try {
      localStorage.setItem(KEY, xmas ? 'xmas' : 'off')
    } catch {
      // gizli sekme: tema yalnızca bu oturumda kalır
    }
  }, [xmas])
  return [xmas, () => setXmas(x => !x)] as const
}
