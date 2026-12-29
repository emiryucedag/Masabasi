export function ThemeSwitch({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" className="switch" aria-checked={on} onClick={onToggle}>
      Yılbaşı
      <span className="track" aria-hidden="true"><span className="knob" /></span>
    </button>
  )
}
