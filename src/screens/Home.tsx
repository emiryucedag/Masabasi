import type { ReactNode } from 'react'
import { GAMES } from '../games/registry'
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
  return (
    <div className="page">
      <header className="topbar">{themeSwitch}</header>
      <main>
        <h1 className="masthead">Masabaşı</h1>
        <ul className="index">
          {GAMES.map(g => (
            <li key={g.hash}>
              <a href={g.hash}>
                <strong>{g.name}</strong>
                <span>{g.blurb}</span>
                <small>
                  {g.players}
                  {inProgress(g.storageKey) && <em>Devam et</em>}
                </small>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
