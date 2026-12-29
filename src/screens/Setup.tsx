import type { ScreenProps } from '../App'
import { CATEGORIES, type CategoryId } from '../game/categories'
import { canStart, MIN_PLAYERS } from '../game/reducer'
import type { Settings } from '../game/types'
import type { Roster } from '../shared/roster'
import { Choice } from './Choice'
import { Players } from './Players'

export function Setup({ state, dispatch, roster }: ScreenProps & { roster: Roster }) {
  const { settings, players } = state
  const update = (patch: Partial<Settings>) => dispatch({ type: 'updateSettings', patch })
  const toggle = (id: CategoryId) =>
    update({
      categories: settings.categories.includes(id)
        ? settings.categories.filter(c => c !== id)
        : [...settings.categories, id],
    })
  const missing = MIN_PLAYERS - players.length
  const blocker =
    missing > 0 ? `${missing} oyuncu daha ekle` : !canStart(state) ? 'En az 2 kategori aç' : null

  return (
    <section>
      <h1>Algı Operasyonu</h1>
      <div className="columns">
        <div>
          <Players roster={roster} />
        </div>
        <div>
          <Choice legend="Mod" value={settings.categoryMode} onChange={categoryMode => update({ categoryMode })}
            options={[[false, 'Kategorisiz'], [true, 'Kategorili']]} />
          {settings.categoryMode && (
            <fieldset className="chips">
              <legend>Açık kategoriler</legend>
              {CATEGORIES.map(c => (
                <button type="button" key={c.id} aria-pressed={settings.categories.includes(c.id)}
                  onClick={() => toggle(c.id)}>
                  {c.name}
                </button>
              ))}
            </fieldset>
          )}
          <Choice legend="Oylama" value={settings.voteMethod} onChange={voteMethod => update({ voteMethod })}
            options={[['hands', 'El kaldırma'], ['secret', 'Gizli oy']]} />
          <Choice legend="“Çok kolay!” kuralı" value={settings.tooEasyRule}
            onChange={tooEasyRule => update({ tooEasyRule })} options={[[true, 'Açık'], [false, 'Kapalı']]} />
        </div>
      </div>
      <button className="button primary" disabled={blocker !== null} onClick={() => dispatch({ type: 'start' })}>
        {blocker ?? 'Operasyonu başlat'}
      </button>
    </section>
  )
}
