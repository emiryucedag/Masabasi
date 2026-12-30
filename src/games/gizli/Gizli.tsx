import { useState } from 'react'
import { Handoff, Shell } from '../../shared/ui'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { Board } from './Board'
import { Intro } from './Intro'
import { GREENS, TURNS, reducer, restoreGizli, type Side } from './logic'
import { WORDS } from './words'

export function Gizli({ themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.gizli.v1', reducer, restoreGizli)
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const { phase, giver, turns, found, missed, keys, guessed, last, outcome } = state
  const board = state.words.map(i => WORDS[i])
  const tur = `Tur ${turns + 1}/${TURNS}`
  const keyTone = (side: Side) => (pos: number) =>
    keys[side][pos] === 'g' ? 'g' : keys[side][pos] === 'x' ? 'x' : undefined

  const start = () => dispatch({ type: 'start' })
  const hide = () => {
    setSelected(null)
    dispatch({ type: 'hide' })
  }
  const open = () => {
    if (selected === null) return
    dispatch({ type: 'open', pos: selected })
    setSelected(null)
  }
  const end = () => {
    setPage(0)
    dispatch({ type: 'end' })
  }

  return (
    <Shell themeSwitch={themeSwitch} step={phase === 'setup' ? `setup-${page}` : `${phase}-${turns}`}
      onEnd={phase === 'setup' ? undefined : end}>
      {phase === 'setup' && <Intro page={page} onPage={setPage} onStart={start} />}

      {phase === 'pass' && (
        <>
          {last !== null && (
            <p className="lead note" role="status">
              {found.includes(last) ? 'Tur bitti.' : `“${board[last]}” boş çıktı, tur bitti.`}
            </p>
          )}
          <Handoff progress={`${tur} · Bulunan ${found.length}/${GREENS} · İpucu sırası`} name={`${giver + 1}. Oyuncu`}
            button="Anahtarımı göster" onOpen={() => dispatch({ type: 'peek' })} />
        </>
      )}

      {phase === 'clue' && (
        <section>
          <p className="category">{giver + 1}. Oyuncu’nun anahtarı · {tur}</p>
          <p className="lead">Yeşilleri buldur: tek kelime ve bir sayı söyle.</p>
          <Board words={board} tone={pos => (found.includes(pos) ? 'done' : keyTone(giver)(pos))} />
          <p className="hint">Yeşil: buldur. Siyah ✕: uzak tut. Üstü çizili: bulundu.</p>
          <button className="button primary" onClick={hide}>Anahtarı gizle</button>
        </section>
      )}

      {phase === 'guess' && (
        <section>
          <p className="category">{2 - giver}. Oyuncu tahmin ediyor · {tur} · Bulunan {found.length}/{GREENS}</p>
          <p className="lead" role="status">
            {guessed ? 'Doğru! Devam et ya da turu bitir.' : 'İpucunu dinle, bir karta dokun.'}
          </p>
          <Board words={board} selected={selected} onSelect={setSelected}
            tone={pos => (found.includes(pos) ? 'g' : missed[giver].includes(pos) ? 'miss' : undefined)} />
          <button className="button primary" disabled={selected === null} onClick={open}>
            {selected === null ? 'Kart seç' : `“${board[selected]}” kartını aç`}
          </button>
          <button className="button ghost" disabled={!guessed} onClick={() => dispatch({ type: 'stop' })}>Turu bitir</button>
        </section>
      )}

      {phase === 'over' && (
        <section>
          <div className={outcome === 'win' ? 'stamp calm' : 'stamp'} role="status">
            <span>
              {outcome === 'win' ? 'Birlikte' : outcome === 'assassin' && last !== null ? `Siyah kart: ${board[last]}` : 'Turlar bitti'}
            </span>
            <strong>{outcome === 'win' ? 'Kazandınız!' : 'Kaybettiniz'}</strong>
          </div>
          <p className="lead">{GREENS} yeşilin {found.length} tanesini buldunuz.</p>
          <details className="answers">
            <summary className="button">Anahtarları göster</summary>
            {([0, 1] as const).map(side => (
              <div key={side}>
                <p className="category">{side + 1}. Oyuncu’nun anahtarı</p>
                <Board words={board} tone={keyTone(side)} />
              </div>
            ))}
          </details>
          <button className="button primary" onClick={start}>Yeniden oyna</button>
        </section>
      )}
    </Shell>
  )
}
