import { useEffect, useState, type ReactNode } from 'react'
import { Popup } from './Popup'
import { useGuard } from './useGuard'

// key ile her adımda yenilenir; yeni ekran ilk anda dokunuş almaz.
export function Guard({ children }: { children: ReactNode }) {
  return <div onClickCapture={useGuard()}>{children}</div>
}

export function EndGame({ className, onEnd }: { className: string; onEnd: () => void }) {
  const [asking, setAsking] = useState(false)
  return (
    <>
      <button type="button" className={className} onClick={() => setAsking(true)}>Oyunu bitir</button>
      {asking && (
        <Popup title="Oyun bitsin mi?" onClose={() => setAsking(false)} actions={close => (
          <div className="duo">
            <button type="button" className="button ghost" onClick={close}>Vazgeç</button>
            <button type="button" className="button primary" onClick={() => {
              close()
              onEnd()
            }}>Oyunu bitir</button>
          </div>
        )}>
          <p>Oyuncu listesi kalır.</p>
        </Popup>
      )}
    </>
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
        <a href="#/">Ana menü</a>
        {onEnd && <EndGame className="link" onEnd={onEnd} />}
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
