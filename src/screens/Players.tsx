import { useState } from 'react'
import { MAX_NAME, type Roster } from '../shared/roster'

export function Players({ roster }: { roster: Roster }) {
  const [name, setName] = useState('')
  return (
    <>
      <form
        className="add"
        onSubmit={e => {
          e.preventDefault()
          roster.add(name)
          setName('')
        }}
      >
        <label htmlFor="name">Oyuncu adı</label>
        <div>
          <input id="name" value={name} maxLength={MAX_NAME} autoComplete="off" enterKeyHint="done"
            onChange={e => setName(e.target.value)} />
          <button className="button">Ekle</button>
        </div>
      </form>
      <ul className="players">
        {roster.players.map(p => (
          <li key={p.id}>
            <span>{p.name}</span>
            <button className="link" aria-label={`${p.name} adlı oyuncuyu çıkar`}
              onClick={() => roster.remove(p.id)}>
              Çıkar
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
