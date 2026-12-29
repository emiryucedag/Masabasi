import type { ComponentType } from 'react'
import { AlgiGame } from './algi/AlgiGame'
import type { GameProps } from './types'

export type Game = {
  hash: string
  storageKey: string
  name: string
  blurb: string
  players: string
  Screen: ComponentType<GameProps>
}

export const GAMES: Game[] = [
  {
    hash: '#/algi', storageKey: 'parti.algi.v1', name: 'Algı Operasyonu', players: '3+ kişi',
    blurb: 'Biri iddia eder, masa karar verir, biri cezayı yer.', Screen: AlgiGame,
  },
]
