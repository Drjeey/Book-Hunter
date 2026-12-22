import { useEffect, useRef, useState } from 'react'
import type { CatalogResult } from './catalog'
import { SaveButton } from './catalogSave'
import { authorLine, Cover, Modal } from './ui'
import { useLibrary } from './useLibrary'

/** The catalog's description of a work, or nothing when it has none or cannot be reached. */
async function loadDescription(id: string, signal: AbortSignal): Promise<string> {
  const response = await fetch(`https://openlibrary.org/works/${encodeURIComponent(id)}.json`, { signal })
  if (!response.ok) return ''
  const { description } = await response.json() as { description?: string | { value?: string } }
  const text = typeof description === 'string' ? description : description?.value ?? ''
  // Catalog descriptions often end with a ruled-off list of links and carry Markdown link syntax.
  return text.split(/\n\s*-{4,}/)[0]
    .replace(/\[([^\]]+)\](\([^)]*\)|\[\d+\])/g, '$1')
    .replace(/^\s*\[\d+\]:.*$/gm, '')
    .replace(/\*\*/g, '')
    .trim()
}

/** A look at a book before saving it. */
export default function BookPreview({ book, onClose }: { book: CatalogResult; onClose: () => void }) {
  const { books } = useLibrary()
  const [description, setDescription] = useState<string | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  // Runs after the dialog has opened, which would otherwise focus its first link.
  useEffect(() => { closeButton.current?.focus() }, [])
  // Some catalog subjects are internal tags rather than words.
  const subjects = (book.subjects ?? []).filter((subject) => !/[_:=]/.test(subject)).slice(0, 8)

  useEffect(() => {
    const controller = new AbortController()
    loadDescription(book.id, controller.signal)
      .then(setDescription)
      .catch(() => { if (!controller.signal.aborted) setDescription('') })
    return () => controller.abort()
  }, [book.id])

  return <Modal title={book.title} onClose={onClose}>
    <div className="preview-head">
      <Cover title={book.title} authors={book.authors} url={book.coverUrl} />
      <div>
        <p>{authorLine(book.authors)}</p>
        {book.firstPublishedYear && <p>First published {book.firstPublishedYear}</p>}
        {book.editionCount ? <p>{book.editionCount} {book.editionCount === 1 ? 'edition' : 'editions'}</p> : null}
        {book.isbn && <p>ISBN {book.isbn}</p>}
      </div>
    </div>
    {description === null ? <p role="status">Loading the description…</p>
      : <p className="preview-description">{description || 'The catalog has no description for this book.'}</p>}
    {subjects.length ? <div className="preview-subjects">{subjects.map((subject) => <span className="tag" key={subject}>{subject}</span>)}</div> : null}
    <a href={book.sourceUrl} target="_blank" rel="noreferrer">View on Open Library ↗</a>
    <div className="modal-actions">
      <button type="button" className="button button-text" ref={closeButton} onClick={onClose}>Close</button>
      <SaveButton book={book} saved={books.find((item) => item.sourceBookId === book.id)} />
    </div>
  </Modal>
}
