export type Rng = () => number

export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// Desteden sıradaki kartı çeker; deste bitince havuz yeniden karılır, son kart üst üste gelmez.
export function draw(deck: number[], pool: number[], rng: Rng, last = -1) {
  let rest = deck
  if (!rest.length) {
    rest = shuffle(pool, rng)
    if (rest.length > 1 && rest[0] === last) rest = [...rest.slice(1), rest[0]]
  }
  return { card: rest[0], deck: rest.slice(1) }
}
