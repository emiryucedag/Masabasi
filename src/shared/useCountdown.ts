import { useEffect, useState } from 'react'

// Kalan saniye duvar saatinden hesaplanır; sayfa yenilense de süre doğru kalır.
export function useCountdown(endsAt: number | null, onExpire: (now: number) => void) {
  const [, setTick] = useState(0)
  useEffect(() => {
    if (endsAt === null) return
    const check = () => {
      setTick(t => t + 1)
      if (Date.now() >= endsAt) onExpire(Date.now())
    }
    check()
    const id = setInterval(check, 200)
    return () => clearInterval(id)
  }, [endsAt]) // onExpire her çizimde yenilenir ama davranışı sabittir
  return endsAt === null ? 0 : Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
}
