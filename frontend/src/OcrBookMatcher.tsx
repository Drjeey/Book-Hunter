import { useEffect, useRef, useState, type FormEvent } from 'react'
import { addLibraryBook, LibraryClientError, listLibraryBooks, type CatalogBook } from './libraryClient'

type Match = CatalogBook & { sourceUrl: string }
type SearchResponse = { books: Match[]; total: number }
type SearchPhase = 'idle' | 'searching' | 'results' | 'error'

function reviewedLines(text: string) {
  return [...new Set(text.split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length >= 2 && line.length <= 120))].slice(0, 8)
}

export default function OcrBookMatcher({ rawText }: { rawText: string }) {
  const lines = reviewedLines(rawText)
  const [query, setQuery] = useState(lines[0] ?? '')
  const [searchedFor, setSearchedFor] = useState('')
  const [phase, setPhase] = useState<SearchPhase>('idle')
  const [matches, setMatches] = useState<Match[]>([])
  const [error, setError] = useState('')
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [savingId, setSavingId] = useState<string | null>(null)
  const [saveMessages, setSaveMessages] = useState<Record<string, string>>({})
  const request = useRef<AbortController | null>(null)

  useEffect(() => {
    let active = true
    listLibraryBooks()
      .then((books) => { if (active) setSavedIds(new Set(books.map((book) => book.sourceBookId))) })
      .catch(() => { /* Duplicate saves still return a helpful response. */ })
    return () => { active = false; request.current?.abort() }
  }, [])

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const term = query.trim()
    if (term.length < 2 || term.length > 120) return
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setSearchedFor(term)
    setPhase('searching')
    setError('')
    setMatches([])
    try {
      const params = new URLSearchParams({ query: term, page: '1' })
      const response = await fetch(`/api/v1/books?${params}`, { signal: controller.signal })
      const payload = await response.json().catch(() => null) as (SearchResponse & { error?: string }) | null
      if (!response.ok || !payload || !Array.isArray(payload.books)) {
        throw new Error(payload?.error ?? 'Catalog search could not be completed. Please try again.')
      }
      if (controller.signal.aborted) return
      setMatches(payload.books.slice(0, 6))
      setPhase('results')
    } catch (caught) {
      if (controller.signal.aborted) return
      setError(caught instanceof Error ? caught.message : 'Catalog search could not be completed. Please try again.')
      setPhase('error')
    } finally {
      if (request.current === controller) request.current = null
    }
  }

  async function save(book: Match) {
    setSavingId(book.id)
    setSaveMessages((current) => ({ ...current, [book.id]: '' }))
    try {
      await addLibraryBook(book)
      setSavedIds((current) => new Set(current).add(book.id))
      setSaveMessages((current) => ({ ...current, [book.id]: 'Added to My Library.' }))
      window.dispatchEvent(new Event('bookhunt:library-updated'))
    } catch (caught) {
      if (caught instanceof LibraryClientError && caught.status === 409) {
        setSavedIds((current) => new Set(current).add(book.id))
        setSaveMessages((current) => ({ ...current, [book.id]: 'Already in My Library.' }))
      } else {
        setSaveMessages((current) => ({
          ...current,
          [book.id]: caught instanceof Error ? caught.message : 'This book could not be saved. Please try again.',
        }))
      }
    } finally {
      setSavingId(null)
    }
  }

  return (
    <section className="ocr-book-matcher" aria-labelledby="ocr-match-heading">
      <h4 id="ocr-match-heading">Find a book from this text</h4>
      <p>Choose a line or correct the text, then search Open Library. Check the title and author before saving.</p>
      {lines.length > 0 && <div className="ocr-line-choices" aria-label="Text lines from your photo">
        {lines.map((line) => <button className="ocr-line-choice" type="button" key={line} onClick={() => setQuery(line)}>{line}</button>)}
      </div>}
      <form className="ocr-match-form" role="search" onSubmit={(event) => void search(event)}>
        <label htmlFor="ocr-match-query">Title or author to search</label>
        <div>
          <input id="ocr-match-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} minLength={2} maxLength={120} required />
          <button className="button button-primary" type="submit" disabled={query.trim().length < 2 || phase === 'searching'}>{phase === 'searching' ? 'Searching…' : 'Find matches'}</button>
        </div>
      </form>
      {phase === 'searching' && <p role="status">Searching the catalog for “{searchedFor}”…</p>}
      {phase === 'error' && <p className="scan-error" role="alert">{error}</p>}
      {phase === 'results' && <div className="ocr-match-results">
        <h5>Catalog matches for “{searchedFor}”</h5>
        {matches.length === 0 ? <p>No catalog matches found. Correct the text and search again.</p> : <ul>
          {matches.map((book) => <li key={book.id}>
            <div className="ocr-match-copy">
              <strong>{book.title}</strong>
              <span>{book.authors.length ? book.authors.join(', ') : 'Author unavailable'}{book.firstPublishedYear ? ` · ${book.firstPublishedYear}` : ''}</span>
              <a href={book.sourceUrl} target="_blank" rel="noreferrer">View catalog record ↗</a>
            </div>
            <button className="button button-secondary" type="button" disabled={savedIds.has(book.id) || savingId !== null} onClick={() => void save(book)}>
              {savedIds.has(book.id) ? 'In My Library' : savingId === book.id ? 'Saving…' : 'Add to My Library'}
            </button>
            {saveMessages[book.id] && <p className="ocr-match-message" role="status">{saveMessages[book.id]}</p>}
          </li>)}
        </ul>}
      </div>}
    </section>
  )
}
