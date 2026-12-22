import { useState } from 'react'
import BookPreview from './BookPreview'
import type { CatalogResult } from './catalog'
import { addLibraryBook, LibraryClientError, type LibraryBook } from './libraryClient'
import { showToast } from './toast'
import { authorLine, Cover } from './ui'
import type { ReactNode } from 'react'

/** "Add to My Library", or a link to the book when it is already there. */
export function SaveButton({ book, saved }: { book: CatalogResult; saved: LibraryBook | undefined }) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  if (saved) return <a className="button button-saved" href={`#book/${saved.id}`}>✓ In your library</a>

  async function save() {
    setSaving(true)
    setError('')
    try {
      await addLibraryBook(book)
      showToast(`Saved “${book.title}”`)
    } catch (caught) {
      if (!(caught instanceof LibraryClientError && caught.status === 409)) {
        setError(caught instanceof Error ? caught.message : 'This book could not be saved. Please try again.')
        return
      }
    } finally {
      setSaving(false)
    }
    window.dispatchEvent(new Event('bookhunt:library-updated'))
  }

  return <>
    <button type="button" className="button button-secondary" disabled={saving} onClick={() => void save()}>{saving ? 'Saving…' : 'Add to My Library'}</button>
    {error && <span className="error-text" role="alert">{error}</span>}
  </>
}

export function FitChips({ matches, cautions }: { matches: string[]; cautions: string[] }) {
  if (!matches.length && !cautions.length) return null
  return <span className="fit">
    {matches.slice(0, 3).map((match) => <span className="tag" key={match}>{match}</span>)}
    {cautions.map((trait) => <span className="tag tag-caution" key={trait}>May include: {trait.toLowerCase()}</span>)}
  </span>
}

export function ResultRow({ book, children }: { book: CatalogResult; children: ReactNode }) {
  const [previewing, setPreviewing] = useState(false)
  return <li className="book-row">
    {/* The title button does the same for keyboard and screen-reader users. */}
    <span className="preview-cover" onClick={() => setPreviewing(true)}><Cover title={book.title} authors={book.authors} url={book.coverUrl} /></span>
    <div className="book-row-copy">
      <button type="button" className="title-button" aria-haspopup="dialog" onClick={() => setPreviewing(true)}>{book.title}</button>
      <span>{authorLine(book.authors)}</span>
      <span className="meta">
        {book.firstPublishedYear && <span>First published {book.firstPublishedYear}</span>}
        {book.editionCount ? <span>{book.editionCount} {book.editionCount === 1 ? 'edition' : 'editions'}</span> : null}
        <a href={book.sourceUrl} target="_blank" rel="noreferrer">Open Library ↗</a>
      </span>
      {children}
    </div>
    {previewing && <BookPreview book={book} onClose={() => setPreviewing(false)} />}
  </li>
}
