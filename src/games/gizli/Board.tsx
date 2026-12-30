export type Tone = 'g' | 'x' | 'done' | 'miss' | undefined
const LABEL = { g: 'yeşil', x: 'siyah', done: 'bulundu', miss: 'boş çıktı' }

type Props = {
  words: string[]
  tone: (pos: number) => Tone
  selected?: number | null
  onSelect?: (pos: number) => void // verilirse kartlar dokunulabilir
}

export function Board({ words, tone, selected, onSelect }: Props) {
  return (
    <div className="board">
      {words.map((word, pos) => {
        const t = tone(pos)
        const label = t ? `${word}, ${LABEL[t]}` : word
        return onSelect ? (
          <button key={pos} type="button" className={t} aria-label={label} aria-pressed={selected === pos}
            disabled={t === 'g' || t === 'miss'} onClick={() => onSelect(pos)}>{word}</button>
        ) : (
          <div key={pos} className={t} role="img" aria-label={label}>{word}</div>
        )
      })}
    </div>
  )
}
