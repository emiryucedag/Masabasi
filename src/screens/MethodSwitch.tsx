import type { ScreenProps } from '../App'
import { Choice } from './Choice'

export function MethodSwitch({ state, dispatch }: ScreenProps) {
  return (
    <Choice legend="Oylama şekli" value={state.settings.voteMethod}
      onChange={method => dispatch({ type: 'setVoteMethod', method })}
      options={[['hands', 'El kaldırma'], ['secret', 'Gizli oy']]} />
  )
}
