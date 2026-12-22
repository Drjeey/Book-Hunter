import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ReadingStatus } from './libraryClient'
import type { Toast } from './toast'

export const statusLabels: Record<ReadingStatus, string> = {
  want_to_read: 'Want to read', reading: 'Reading', read: 'Read', did_not_finish: 'Did not finish',
}
export const statuses = Object.keys(statusLabels) as ReadingStatus[]
export const authorLine = (authors: string[]) => authors.join(', ') || 'Author not listed'

/** A real cover when the catalog has one, otherwise a typeset cover built from the title and author. */
export function Cover({ title, authors, url, large = false }: { title: string; authors: string[]; url: string | null; large?: boolean }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null)
  const source = url && large ? url.replace('-M.jpg', '-L.jpg') : url
  const tone = [...title].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 4
  const typeset = <><strong>{title}</strong><i aria-hidden="true" /><small>{authors.join(', ')}</small></>
  if (source && source !== failedUrl) {
    return <span className={source === loadedUrl ? 'cover' : `cover cover-typeset cover-loading tone-${tone}`}>
      {source !== loadedUrl && <span className="cover-standin" aria-hidden="true">{typeset}</span>}
      {/* crossOrigin lets the service worker keep a copy without padding the storage it uses. */}
      <img src={source} alt={`Cover of ${title}`} loading="lazy" crossOrigin="anonymous" onLoad={() => setLoadedUrl(source)} onError={() => setFailedUrl(source)} />
    </span>
  }
  return <span className={`cover cover-typeset tone-${tone}`} role="img" aria-label={`No cover available for ${title}`}>{typeset}</span>
}

export function StatusLabel({ status }: { status: ReadingStatus }) {
  return <span className={`status status-${status}`}><i aria-hidden="true" />{statusLabels[status]}</span>
}

export function Stars({ rating }: { rating: number | null }) {
  if (!rating) return null
  return <span className="stars" role="img" aria-label={`Rated ${rating} out of 5`}>{'★'.repeat(rating)}<em>{'★'.repeat(5 - rating)}</em></span>
}

export function Segmented<T extends string | number>({ label, value, options, onChange, disabled }: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  disabled?: boolean
}) {
  return <div className="segmented" role="group" aria-label={label}>
    {options.map((option) => <button type="button" key={option.value} aria-pressed={option.value === value} disabled={disabled}
      onClick={() => { if (option.value !== value) onChange(option.value) }}>{option.label}</button>)}
  </div>
}

export function PageHeader({ overline, title, note, description, children }: {
  overline: string; title: string; note?: string; description?: string; children?: ReactNode
}) {
  return <header className="page-header">
    <div>
      <p className="eyebrow">{overline}</p>
      <h1>{title}</h1>
      {note && <p className="margin-note">{note}</p>}
      {description && <p className="page-description">{description}</p>}
    </div>
    {children && <div className="page-actions">{children}</div>}
  </header>
}

export function EmptyState({ image, compact, title, children, actions }: { image?: string; compact?: boolean; title: string; children?: ReactNode; actions?: ReactNode }) {
  return <section className={compact ? 'empty empty-compact' : 'empty'}>
    {image && <img src={image} alt="" />}
    <h2>{title}</h2>
    {children && <p>{children}</p>}
    {actions && <div className="row">{actions}</div>}
  </section>
}

export function ErrorState({ image, title, message, onRetry }: { image?: string; title: string; message: string; onRetry: () => void }) {
  return <section className="empty" role="alert">
    {image && <img src={image} alt="" />}
    <h2>{title}</h2><p>{message}</p>
    <button type="button" className="button button-primary" onClick={onRetry}>Try again</button>
  </section>
}

/** Modal built on the native dialog element, which keeps focus inside and closes on Escape. */
export function Modal({ title, onClose, variant = 'dialog', children }: {
  title: string; onClose: () => void; variant?: 'dialog' | 'drawer'; children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  // Read on first render, before the dialog takes focus.
  const [opener] = useState(() => document.activeElement as HTMLElement | null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    // The dialog is removed rather than closed, so hand focus back to what opened it.
    return () => { if (opener?.isConnected) opener.focus({ preventScroll: true }) }
  }, [opener])
  return <dialog ref={ref} className={`modal modal-${variant}`} aria-label={title}
    onCancel={(event) => { event.preventDefault(); onClose() }}
    onClick={(event) => { if (event.target === ref.current) onClose() }}>
    <div className="modal-body"><h2>{title}</h2>{children}</div>
  </dialog>
}

export function ConfirmDialog({ title, body, confirmLabel, onConfirm, onCancel }: {
  title: string; body: string; confirmLabel: string; onConfirm: () => void; onCancel: () => void
}) {
  return <Modal title={title} onClose={onCancel}>
    <p>{body}</p>
    <div className="modal-actions">
      <button type="button" className="button button-secondary" autoFocus onClick={onCancel}>Cancel</button>
      <button type="button" className="button button-danger" onClick={onConfirm}>{confirmLabel}</button>
    </div>
  </Modal>
}

export function Toaster() {
  const [toast, setToast] = useState<Toast | null>(null)
  useEffect(() => {
    const show = (event: Event) => setToast((event as CustomEvent<Toast>).detail)
    window.addEventListener('bookhunt:toast', show)
    return () => window.removeEventListener('bookhunt:toast', show)
  }, [])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), toast.duration)
    return () => clearTimeout(timer)
  }, [toast])
  return <div className="toast-region" role="status">
    {toast && <div className="toast" key={toast.id}>
      <span>{toast.message}</span>
      {toast.onAction && <button type="button" onClick={() => { toast.onAction?.(); setToast(null) }}>{toast.actionLabel}</button>}
    </div>}
  </div>
}
