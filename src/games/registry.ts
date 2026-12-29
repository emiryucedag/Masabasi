import type { ComponentType } from 'react'
import { AlgiGame } from './algi/AlgiGame'
import { Imposter } from './imposter/Imposter'
import { Saniye } from './saniye/Saniye'
import { Vampir } from './vampir/Vampir'
import { Yasak } from './yasak/Yasak'
import { Yatkin } from './yatkin/Yatkin'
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
  {
    hash: '#/imposter', storageKey: 'parti.imposter.v1', name: 'Imposter', players: '3+ kişi',
    blurb: 'Birinin ünlüsü farklı, kendisi de bilmiyor.', Screen: Imposter,
  },
  {
    hash: '#/yatkin', storageKey: 'parti.yatkin.v1', name: 'Kim Daha Yatkın?', players: '3+ kişi',
    blurb: 'Soru gelir, masa birini gösterir.', Screen: Yatkin,
  },
  {
    hash: '#/yasak', storageKey: 'parti.yasak.v1', name: 'Yasak Kelime', players: '4+ kişi',
    blurb: 'İki takım; yasaklı sözleri kullanmadan anlat.', Screen: Yasak,
  },
  {
    hash: '#/vampir', storageKey: 'parti.vampir.v1', name: 'Vampir Köylü', players: '5+ kişi',
    blurb: 'Anlatıcı telefon; kimse oyun dışında kalmaz.', Screen: Vampir,
  },
  {
    hash: '#/saniye', storageKey: 'parti.saniye.v1', name: '10 Saniye', players: '2+ kişi',
    blurb: 'Kategoriden bir şey söyle, süre dolmadan telefonu ver.', Screen: Saniye,
  },
]
