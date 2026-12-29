export function restore<S extends { v: 1; phase: string }>(raw: string | null, initial: S, phases: readonly S['phase'][]): S {
  try {
    const saved = JSON.parse(raw ?? 'null') as S | null
    return saved?.v === 1 && phases.includes(saved.phase) ? saved : initial
  } catch {
    return initial
  }
}
