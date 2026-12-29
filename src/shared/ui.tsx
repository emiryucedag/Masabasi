import { useEffect, useRef, type ReactNode } from 'react'

// Ekran değişince yerine gelen düğmeye çift dokunuş gitmesin: ilk 400 ms yutulur. key ile her adımda yenilenir.
export function Guard({ children }: { children: ReactNode }) {
  const born = useRef(performance.now())
  return (
    <div onClickCapture={e => {
      if (performance.now() - born.current < 400) {
        e.preventDefault()
        e.stopPropagation()
      }
    }}>
      {children}
    </div>
  )
}

type ShellProps = { themeSwitch: ReactNode; step: string; onEnd?: () => void; children: ReactNode }

export function Shell({ themeSwitch, step, onEnd, children }: ShellProps) {
  useEffect(() => {
    scrollTo(0, 0)
  }, [step])
  return (
    <div className="page">
      <header className="bar">
        <a href="#/">Oyunlar</a>
        {onEnd && (
          <button className="link" onClick={() => confirm('Oyun bitsin mi? Oyuncu listesi kalır.') && onEnd()}>
            Oyunu bitir
          </button>
        )}
        {themeSwitch}
      </header>
      <main>
        <Guard key={step}>{children}</Guard>
      </main>
    </div>
  )
}

type HandoffProps = { progress: string; name: string; button: string; onOpen: () => void }

export function Handoff({ progress, name, button, onOpen }: HandoffProps) {
  return (
    <section>
      <p className="category">{progress}</p>
      <h1 className="turn">Sıra sende,<br />{name}</h1>
      <p className="lead">Telefonu al. Ekranı kimseye gösterme.</p>
      <button className="button primary" onClick={onOpen}>{button}</button>
    </section>
  )
}

export function StartButton({ count, min, blocker, onStart }: { count: number; min: number; blocker?: string; onStart: () => void }) {
  const reason = count < min ? `${min - count} oyuncu daha ekle` : blocker
  return (
    <button className="button primary" disabled={!!reason} onClick={onStart}>
      {reason ?? 'Başlat'}
    </button>
  )
}
