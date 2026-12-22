import { useState, type FormEvent } from 'react'
import { changeStatus, removeWithUndo } from '../bookActions'
import { updateBookReflection, type LibraryBook } from '../libraryClient'
import { showToast } from '../toast'
import { useLibrary } from '../useLibrary'
import { authorLine, ConfirmDialog, Cover, EmptyState, ErrorState, Modal, Segmented, Stars, statuses, statusLabels } from '../ui'
import missingArt from '../assets/illustrations/first-run-avoid.png'
import { LockIcon } from '../icons'

function ReflectionDrawer({ book, onClose }: { book: LibraryBook; onClose: () => void }) {
  const [rating, setRating] = useState(book.rating)
  const [note, setNote] = useState(book.note)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [confirmingDiscard, setConfirmingDiscard] = useState(false)
  const dirty = rating !== book.rating || note !== book.note
  const close = () => { if (dirty && !saving) setConfirmingDiscard(true); else onClose() }

  async function save(event: FormEvent) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      await updateBookReflection(book.id, rating, note)
      window.dispatchEvent(new Event('bookhunt:library-updated'))
      showToast('Rating and note saved')
      onClose()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your rating and note could not be saved.')
      setSaving(false)
    }
  }

  return <Modal title="Rating and note" variant="drawer" onClose={close}>
    <p>{book.title}</p>
    <form className="stack" onSubmit={(event) => void save(event)}>
      <fieldset className="star-input">
        <legend>Your rating</legend>
        {[1, 2, 3, 4, 5].map((value) => <button type="button" key={value} aria-label={`${value} of 5 stars`} aria-pressed={rating === value}
          className={rating !== null && value <= rating ? 'lit' : ''} onClick={() => setRating(rating === value ? null : value)}>★</button>)}
        <span>{rating ? `${rating} of 5` : 'Not rated'}</span>
      </fieldset>
      <label className="field">Private note
        <textarea value={note} maxLength={2000} rows={8} placeholder="What did you think of this book?" onChange={(event) => setNote(event.target.value)} />
        <small>{note.length} / 2000</small>
      </label>
      {error && <p className="error-text" role="alert">{error}</p>}
      {confirmingDiscard && <div className="notice" role="alert">
        <span>Discard your unsaved changes?</span>
        <button type="button" className="button button-danger" onClick={onClose}>Discard</button>
        <button type="button" className="button button-text" onClick={() => setConfirmingDiscard(false)}>Keep editing</button>
      </div>}
      <div className="modal-actions">
        <button type="button" className="button button-secondary" onClick={close} disabled={saving}>Cancel</button>
        <button type="submit" className="button button-primary" disabled={!dirty || saving}>{saving ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  </Modal>
}

export default function BookPage({ id }: { id: string }) {
  const { books, loading, error, retry } = useLibrary()
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const book = books.find((item) => item.id === id)

  if (loading) return <main className="main-content"><span className="skeleton skeleton-panel" role="status" aria-label="Loading the book" /></main>
  if (error) return <main className="main-content"><ErrorState title="This book couldn't load" message={error} onRetry={retry} /></main>
  if (!book) return <main className="main-content">
    <EmptyState image={missingArt} title="This book isn't on your shelf any more" actions={<a className="button button-primary" href="#library">Back to My Library</a>}>
      It may have been removed. Your other books are safe.
    </EmptyState>
  </main>

  const reflected = book.rating !== null || Boolean(book.note)
  return <main id="book" className="main-content">
    <a className="back-link" href="#library">← My Library</a>
    <article className="detail">
      <div className="detail-cover">
        <Cover title={book.title} authors={book.authors} url={book.coverUrl} large />
        <a className="button button-secondary" href={`https://openlibrary.org/works/${encodeURIComponent(book.sourceBookId)}`} target="_blank" rel="noreferrer">View on Open Library ↗</a>
      </div>
      <div className="detail-body">
        <p className="eyebrow">In your library</p>
        <h1>{book.title}</h1>
        <p className="detail-author">{authorLine(book.authors)}</p>
        <dl className="stats">
          <div><dt>Status</dt><dd>{statusLabels[book.status]}</dd></div>
          <div><dt>Your rating</dt><dd>{book.rating ? <Stars rating={book.rating} /> : 'Not rated'}</dd></div>
          {book.firstPublishedYear && <div><dt>First published</dt><dd>{book.firstPublishedYear}</dd></div>}
          <div><dt>Added</dt><dd>{new Date(book.addedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</dd></div>
          {book.isbn && <div><dt>ISBN</dt><dd>{book.isbn}</dd></div>}
        </dl>

        <h2>Reading status</h2>
        <Segmented label="Reading status" value={book.status} onChange={(status) => void changeStatus(book, status)}
          options={statuses.map((status) => ({ value: status, label: statusLabels[status] }))} />

        <div className="section-head">
          <h2><LockIcon /> Your private note</h2>
          {reflected && <button type="button" className="button button-text" onClick={() => setEditing(true)}>Edit rating &amp; note</button>}
        </div>
        {book.note ? <blockquote className="note">{book.note}</blockquote>
          : <div className="note-empty">
            <p>{book.rating ? 'No note yet.' : 'Add a rating or a private note. Only you will see it.'}</p>
            {!reflected && <button type="button" className="button button-primary" onClick={() => setEditing(true)}>Add rating &amp; note</button>}
          </div>}

        <button type="button" className="button button-text danger-text remove-link" onClick={() => setConfirming(true)}>Remove from library</button>
      </div>
    </article>

    {editing && <ReflectionDrawer book={book} onClose={() => setEditing(false)} />}
    {confirming && <ConfirmDialog title={`Remove “${book.title}” from your library?`} body="Your rating and private note for this book will be removed too."
      confirmLabel="Remove" onCancel={() => setConfirming(false)}
      onConfirm={() => { removeWithUndo(book); window.location.hash = 'library' }} />}
  </main>
}
