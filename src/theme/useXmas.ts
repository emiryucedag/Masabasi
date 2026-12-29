import { useLayoutEffect, useState } from 'react'

const KEY = 'parti.theme'

const stored = () => {
  try {
    return localStorage.getItem(KEY) === 'xmas'
  } catch {
    return false
  }
}

export function useXmas() {
  const [xmas, setXmas] = useState(stored)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = xmas ? 'xmas' : ''
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', xmas ? '#102B21' : '#EDE6D6')
    try {
      localStorage.setItem(KEY, xmas ? 'xmas' : '')
    } catch {
      // gizli sekme: tema yalnızca bu oturumda kalır
    }
  }, [xmas])
  return [xmas, () => setXmas(x => !x)] as const
}
