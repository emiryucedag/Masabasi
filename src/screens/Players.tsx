import { useState } from 'react'
import type { ScreenProps } from '../App'
import { MAX_NAME } from '../game/reducer'

export function Players({ state, dispatch }: ScreenProps) {
  const [name, setName] = useState('')
  return (
    <>
      <form
        className="add"
        onSubmit={e => {
          e.preventDefault()
          dispatch({ type: 'addPlayer', name })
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
        {state.players.map(p => (
          <li key={p.id}>
            <span>{p.name}</span>
            <button className="link" aria-label={`${p.name} adlı oyuncuyu çıkar`}
              onClick={() => dispatch({ type: 'removePlayer', id: p.id })}>
              Çıkar
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
