import type { ReactNode } from 'react'
import type { GameState } from '../game/types'

export function Home({ state, themeButton }: { state: GameState; themeButton: ReactNode }) {
  return (
    <div className="page">
      <header className="topbar">{themeButton}</header>
      <main>
        <h1 className="masthead">Parti<br />Oyunları</h1>
        <h2 className="label">Tek telefon</h2>
        <a className="file" href="#/algi">
          <strong>Algı Operasyonu</strong>
          <span>Biri iddia eder, masa karar verir, biri cezayı yer. En az 3 kişi.</span>
          <em>{state.phase === 'setup' ? 'Oyunu kur' : `Devam et: ${state.roundNo}. tur`}</em>
        </a>
        <h2 className="label">Çok telefon</h2>
        <p className="soon">Yakında: oda kur, herkes kendi telefonundan katılsın.</p>
      </main>
    </div>
  )
}
