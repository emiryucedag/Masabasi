export function ThemeButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="theme-button" aria-pressed={on} onClick={onToggle}>
      <svg viewBox="0 0 16 18" width="16" height="18" aria-hidden="true">
        <path d="M8 0 13 7h-2.5L15 14H9v4H7v-4H1l4.5-7H3z" fill="currentColor" />
      </svg>
      Yılbaşı
    </button>
  )
}
