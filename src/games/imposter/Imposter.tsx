import { useState } from 'react'
import { Players } from '../../screens/Players'
import { Popup } from '../../shared/Popup'
import { Handoff, Shell, StartButton } from '../../shared/ui'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { isTaken, MAX_CELEB, MIN_PLAYERS, nameFor, reducer, restoreImposter } from './logic'

function WriteName({ player, names, onSubmit }: { player: string; names: string[]; onSubmit: (name: string) => void }) {
  const [name, setName] = useState('')
  const [warn, setWarn] = useState(false)
  return (
    <section>
      <h1 className="turn">{player}</h1>
      <form className="add" onSubmit={e => {
        e.preventDefault()
        if (!name.trim()) return
        if (isTaken(names, name)) setWarn(true)
        else onSubmit(name)
      }}>
        <label htmlFor="celeb">Bir ünlü ismi yaz</label>
        <div>
          <input id="celeb" value={name} maxLength={MAX_CELEB} autoComplete="off" autoFocus enterKeyHint="done"
            onChange={e => setName(e.target.value)} />
          <button className="button">Kaydet</button>
        </div>
      </form>
      {warn && (
        <Popup title="Bu isim yazıldı" onClose={() => setWarn(false)}
          actions={close => <button type="button" className="button primary" onClick={close}>Tamam</button>}>
          <p>Başka bir isim yaz.</p>
        </Popup>
      )}
      <p className="hint">Yazdığını kimseye söyleme.</p>
    </section>
  )
}

export function Imposter({ roster, themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.imposter.v1', reducer, restoreImposter)
  const { phase, players, index, names, round } = state
  const player = players[index]
  const playerName = (id: string) => players.find(p => p.id === id)?.name
  const progress = `${index + 1}. kişi / ${players.length}`

  return (
    <Shell themeSwitch={themeSwitch} step={`${phase}-${index}-${state.roundNo}`}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' && (
        <section>
          <h1>Imposter</h1>
          <p className="lead">Herkes gizlice bir ünlü ismi yazacak.</p>
          <Players roster={roster} />
          <StartButton count={roster.players.length} min={MIN_PLAYERS}
            onStart={() => dispatch({ type: 'start', players: roster.players })} />
        </section>
      )}
      {phase === 'pass' && (
        <Handoff progress={progress} name={player.name} button="İsim yazacağım" onOpen={() => dispatch({ type: 'open' })} />
      )}
      {phase === 'write' && (
        <WriteName player={player.name} names={names} onSubmit={name => dispatch({ type: 'submit', name })} />
      )}
      {phase === 'deal' && (
        <Handoff progress={`Tur ${state.roundNo} · ${progress}`} name={player.name} button="İsmimi göster"
          onOpen={() => dispatch({ type: 'open' })} />
      )}
      {phase === 'show' && (
        <section>
          <p className="category">{player.name}, bu turdaki ismin:</p>
          <div className="secret"><strong>{nameFor(state, player.id)}</strong></div>
          <p className="lead">Söyleme, aklında tut.</p>
          <button className="button primary" onClick={() => dispatch({ type: 'hide' })}>
            {index + 1 < players.length ? 'Gizle ve telefonu ver' : 'Gizle ve masaya koy'}
          </button>
        </section>
      )}
      {phase === 'talk' && (
        <section>
          <h1 className="turn">Telefon masaya</h1>
          <p className="lead">
            Herkes sırayla ismiyle ilgili bir kelime söylesin. {playerName(round!.starterId)} başlar.
          </p>
          <button className="button primary" onClick={() => dispatch({ type: 'found' })}>Imposter bulundu</button>
        </section>
      )}
      {phase === 'reveal' && (
        <section>
          <div className="stamp" role="status">
            <span>Imposter</span>
            <strong>{playerName(round!.imposterId)}</strong>
          </div>
          <dl className="roles celebs">
            <div><dt>Herkesin ismi</dt><dd>{names[round!.real]}</dd></div>
            <div><dt>Imposter'ın ismi</dt><dd>{names[round!.fake]}</dd></div>
          </dl>
          <button className="button primary" onClick={() => dispatch({ type: 'next' })}>Yeni tur</button>
        </section>
      )}
    </Shell>
  )
}
