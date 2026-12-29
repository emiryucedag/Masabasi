import { useRef, type SyntheticEvent } from 'react'

// Yeni açılan ekran veya karta çift dokunuşun ikincisi gitmesin: ilk 400 ms yutulur.
export function useGuard() {
  const born = useRef(performance.now())
  return (e: SyntheticEvent) => {
    if (performance.now() - born.current < 400) {
      e.preventDefault()
      e.stopPropagation()
    }
  }
}
