import { useEffect, useState } from 'react'
import type { Player } from '../game/types'
import { read, write } from './storage'

export const MAX_NAME = 20
const KEY = 'parti.players.v1'

export const clean = (name: string) => name.trim().replace(/\s+/g, ' ')
export const sameName = (a: string, b: string) => clean(a).toLocaleUpperCase('tr') === clean(b).toLocaleUpperCase('tr')
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export function addName(players: Player[], raw: string): Player[] {
  const name = clean(raw).slice(0, MAX_NAME)
  if (!name || players.some(p => sameName(p.name, name))) return players
  return [...players, { id: newId(), name }]
}

const parse = (raw: string | null): unknown => {
  try {
    return JSON.parse(raw ?? 'null')
  } catch {
    return null
  }
}
const isList = (value: unknown): value is Player[] =>
  Array.isArray(value) && value.every(p => typeof p?.id === 'string' && typeof p?.name === 'string')

// legacy: ortak listeden önceki sürümde oyuncular Algı Operasyonu kaydının içindeydi
export function restoreRoster(raw: string | null, legacy: string | null): Player[] {
  const saved = parse(raw) ?? (parse(legacy) as { players?: unknown } | null)?.players
  return isList(saved) ? saved : []
}

export function useRoster() {
  const [players, setPlayers] = useState(() => restoreRoster(read(KEY), read('parti.algi.v1')))
  useEffect(() => write(KEY, players), [players])
  return {
    players,
    add: (name: string) => setPlayers(list => addName(list, name)),
    remove: (id: string) => setPlayers(list => list.filter(p => p.id !== id)),
  }
}

export type Roster = ReturnType<typeof useRoster>
