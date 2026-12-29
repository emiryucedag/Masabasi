import { useState } from 'react'
import type { Player } from '../../game/types'
import { Players } from '../../screens/Players'
import { Handoff, Shell, StartButton } from '../../shared/ui'
import { useGame } from '../../shared/useGame'
import type { GameProps } from '../types'
import { alive, MIN_PLAYERS, reducer, restoreVampir, roleDeck, targets, type Role } from './logic'

const ROLE: Record<Role, string> = { vampir: 'Vampir', doktor: 'Doktor', kahin: 'Kâhin', koylu: 'Köylü' }
const PROMPT: Record<Role, string> = {
  vampir: 'Bu gece kimi ısıracaksın?',
  doktor: 'Bu gece kimi koruyacaksın? Kendini de seçebilirsin.',
  kahin: 'Kimin vampir olup olmadığını öğrenmek istersin?',
  koylu: 'Belli olmasın diye sen de seç: en çok kimden şüpheleniyorsun?',
}

// önce işaretle, sonra onayla: yanlış dokunuş kimseyi öldürmesin
function Pick({ options, confirm, onPick }: { options: Player[]; confirm: (name: string) => string; onPick: (id: string) => void }) {
  const [chosen, setChosen] = useState<Player | null>(null)
  return (
    <>
      <div className="picks">
        {options.map(p => (
          <button key={p.id} className="button" aria-pressed={chosen?.id === p.id} onClick={() => setChosen(p)}>{p.name}</button>
        ))}
      </div>
      <button className="button primary" disabled={!chosen} onClick={() => onPick(chosen!.id)}>
        {chosen ? confirm(chosen.name) : 'Birini seç'}
      </button>
    </>
  )
}

export function Vampir({ roster, themeSwitch }: GameProps) {
  const [state, dispatch] = useGame('parti.vampir.v1', reducer, restoreVampir)
  const { phase, players, roles, index, choices, lastDeath } = state
  const living = alive(state)
  const actor = living[index]
  const role = actor && roles[actor.id]
  const nameOf = (id: string) => players.find(p => p.id === id)?.name ?? ''
  const count = roster.players.length
  const deck = count >= MIN_PLAYERS ? roleDeck(count) : []
  const verdict = (label: string) => (
    <div className={lastDeath ? 'stamp' : 'stamp calm'} role="status">
      <span>{lastDeath ? `${label} · ${ROLE[roles[lastDeath]]}` : label}</span>
      <strong>{lastDeath ? nameOf(lastDeath) : 'Kimse'}</strong>
    </div>
  )

  return (
    <Shell themeSwitch={themeSwitch} step={`${phase}-${state.night}-${index}`}
      onEnd={phase === 'setup' ? undefined : () => dispatch({ type: 'end' })}>
      {phase === 'setup' && (
        <section>
          <h1>Vampir Köylü</h1>
          <p className="lead">Anlatıcı telefon. Herkes rolünü gizlice görür.</p>
          <Players roster={roster} />
          {deck.length > 0 && (
            <p>
              {deck.filter(r => r === 'vampir').length} vampir, 1 doktor, 1 kâhin,{' '}
              {deck.filter(r => r === 'koylu').length} köylü.
            </p>
          )}
          <StartButton count={count} min={MIN_PLAYERS} onStart={() => dispatch({ type: 'start', players: roster.players })} />
        </section>
      )}
      {phase === 'pass' && (
        <Handoff progress={`Gece ${state.night} · ${index + 1}. kişi / ${living.length}`} name={actor.name}
          button={`Ben ${actor.name}`} onOpen={() => dispatch({ type: 'open' })} />
      )}
      {phase === 'act' && (
        <section>
          <p className="category">{actor.name}, senin rolün:</p>
          <h1 className="turn">{ROLE[role]}</h1>
          {role === 'vampir' && living.filter(p => roles[p.id] === 'vampir').length > 1 && (
            <p>Diğer vampirler: {living.filter(p => roles[p.id] === 'vampir' && p.id !== actor.id).map(p => p.name).join(', ')}</p>
          )}
          <p className="lead">{PROMPT[role]}</p>
          <Pick options={targets(state, actor.id)} confirm={name => `Onayla: ${name}`}
            onPick={target => dispatch({ type: 'choose', target })} />
        </section>
      )}
      {phase === 'seen' && (
        <section>
          <h1 className="turn">
            {role === 'kahin'
              ? `${nameOf(choices[actor.id])} ${roles[choices[actor.id]] === 'vampir' ? 'vampir!' : 'vampir değil'}`
              : 'Seçimin alındı'}
          </h1>
          <p className="lead">Kimseye belli etme.</p>
          <button className="button primary" onClick={() => dispatch({ type: 'hide' })}>
            {index + 1 < living.length ? 'Gizle ve telefonu ver' : 'Gizle ve masaya koy'}
          </button>
        </section>
      )}
      {phase === 'morning' && (
        <section>
          <h1 className="turn">Sabah oldu</h1>
          {verdict(lastDeath ? 'Gece öldü' : 'Bu gece ölen')}
          <button className="button primary" onClick={() => dispatch({ type: 'proceed' })}>Devam</button>
        </section>
      )}
      {phase === 'day' && (
        <section>
          <h1 className="turn">Köy meydanı</h1>
          <p className="lead">Tartışın, sonra el kaldırıp bir şüpheliyi eleyin.</p>
          <Pick options={living} confirm={name => `${name} elensin`} onPick={id => dispatch({ type: 'eliminate', id })} />
          <button className="button ghost" onClick={() => dispatch({ type: 'eliminate', id: null })}>Kimse elenmesin</button>
        </section>
      )}
      {phase === 'verdict' && (
        <section>
          {verdict(lastDeath ? 'Elendi' : 'Elenen')}
          <button className="button primary" onClick={() => dispatch({ type: 'proceed' })}>Devam</button>
        </section>
      )}
      {phase === 'over' && (
        <section>
          <div className="stamp" role="status">
            <span>Oyun bitti</span>
            <strong>{state.winner === 'vampir' ? 'Vampirler kazandı' : 'Köylüler kazandı'}</strong>
          </div>
          <ul className="players roles-list">
            {players.map(p => (
              <li key={p.id}>
                <span>{p.name}</span>
                <span>{ROLE[roles[p.id]]}{state.dead.includes(p.id) ? ' · öldü' : ''}</span>
              </li>
            ))}
          </ul>
          <button className="button primary" onClick={() => dispatch({ type: 'again' })}>Aynı kişilerle yeni oyun</button>
        </section>
      )}
    </Shell>
  )
}
