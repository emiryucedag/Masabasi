import { useCallback, useEffect, useState } from 'react'
import { read, write } from './storage'

// Her değişiklik kaydedilir; yenilemede oyun kaldığı yerden açılır.
export function useGame<S, A>(key: string, reducer: (state: S, action: A) => S, load: (raw: string | null) => S) {
  const [state, setState] = useState(() => load(read(key)))
  useEffect(() => write(key, state), [key, state])
  const dispatch = useCallback((action: A) => setState(s => reducer(s, action)), [reducer])
  return [state, dispatch] as const
}
