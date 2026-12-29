import { useState, type ReactNode } from 'react'
import { GAMES, type Game } from '../games/registry'
import { Popup } from '../shared/Popup'
import { read } from '../shared/storage'

const inProgress = (key: string) => {
  try {
    const phase = JSON.parse(read(key) ?? 'null')?.phase
    return !!phase && phase !== 'setup'
  } catch {
    return false
  }
}

export function Home({ themeSwitch }: { themeSwitch: ReactNode }) {
  const [info, setInfo] = useState<Game | null>(null)
  return (
    <div className="page">
      <header className="topbar">{themeSwitch}</header>
      <main>
        <h1 className="masthead">Masabaşı</h1>
        <ul className="index">
          {GAMES.map(g => (
            <li key={g.hash}>
              <div className="index-title">
                <a href={g.hash}><strong>{g.name}</strong></a>
                <button type="button" className="info" aria-label={`${g.name} nasıl oynanır?`} onClick={() => setInfo(g)}>
                  <span aria-hidden="true">i</span>
                </button>
              </div>
              <span>{g.blurb}</span>
              <small>
                <span>
                  {g.players}
                  {g.original && <span className="ycdg" role="img" aria-label="YCDG özgün oyunu">YCDG</span>}
                </span>
                {inProgress(g.storageKey) && <em>Devam et</em>}
              </small>
            </li>
          ))}
        </ul>
        {info && (
          <Popup title={info.name} onClose={() => setInfo(null)}
            actions={close => <button type="button" className="button primary" onClick={close}>Anladım</button>}>
            <p className="lead">{info.players}</p>
            <ol>
              {info.rules.map(rule => <li key={rule}>{rule}</li>)}
            </ol>
          </Popup>
        )}
      </main>
    </div>
  )
}
