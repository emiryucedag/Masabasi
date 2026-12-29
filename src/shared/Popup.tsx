import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useGuard } from './useGuard'

type Props = { title: string; onClose: () => void; children: ReactNode; actions: (close: () => void) => ReactNode }

// Tarayıcının kendi penceresi yerine temaya uyan kart. Esc ve dışına dokunmak kapatır.
export function Popup({ title, onClose, children, actions }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const guard = useGuard()
  useEffect(() => {
    if (!ref.current!.open) ref.current!.showModal()
  }, [])
  const close = () => ref.current?.close() // onClose bunun ardından gelir, odak eski yerine döner
  return (
    <dialog ref={ref} className="popup" aria-labelledby={titleId} onClose={onClose} onClickCapture={guard}
      onClick={e => e.target === ref.current && close()}>
      <div className="popup-card">
        <div className="popup-body">
          <h2 id={titleId}>{title}</h2>
          {children}
        </div>
        <div className="popup-actions">{actions(close)}</div>
      </div>
    </dialog>
  )
}
