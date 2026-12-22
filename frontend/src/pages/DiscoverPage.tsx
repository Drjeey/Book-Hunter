import { useEffect, useState, type FormEvent } from 'react'
import { searchCatalog, type CatalogResult } from '../catalog'
import { FitChips, ResultRow, SaveButton } from '../catalogSave'
import ForYou from '../ForYou'
import noMatchArt from '../assets/illustrations/discover-no-match.webp'
import { fitFor } from '../logic/recommend'
import { useLibrary } from '../useLibrary'
import { useTaste } from '../useTaste'
import { EmptyState, PageHeader } from '../ui'

const recentKey = 'bookhunt:recent-searches'
function readRecent(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(recentKey) ?? '[]')
    return Array.isArray(value) ? value.filter((item) => typeof item === 'string').slice(0, 6) : []
  } catch { return [] }
}

// Kept while the app is open, so opening a book and coming back keeps the results.
let session: { query: string; page: number; books: CatalogResult[]; total: number } = { query: '', page: 1, books: [], total: 0 }

export default function DiscoverPage() {
  const { books: library } = useLibrary()
  const taste = useTaste()
  const [input, setInput] = useState(session.query)
  const [request, setRequest] = useState({ query: session.query, page: session.page, attempt: 0 })
  const [results, setResults] = useState({ books: session.books, total: session.total })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [recent, setRecent] = useState(readRecent)

  useEffect(() => {
    const { query, page, attempt } = request
    if (!query || (attempt === 0 && session.query === query && session.books.length)) return
    const controller = new AbortController()
    setLoading(true)
    setError('')
    searchCatalog(query, page, controller.signal)
      .then((payload) => {
        const books = page === 1 ? payload.books : [...session.books, ...payload.books.filter((book) => !session.books.some((old) => old.id === book.id))]
        session = { query, page, books, total: payload.total }
        setResults({ books, total: payload.total })
        setLoading(false)
      })
      .catch((caught: unknown) => {
        if (controller.signal.aborted) return
        setError(caught instanceof Error ? caught.message : 'Book search could not be completed.')
        setLoading(false)
      })
    return () => controller.abort()
  }, [request])

  function search(value: string) {
    const query = value.trim()
    if (query.length < 2) return
    setInput(query)
    if (query !== request.query) setResults({ books: [], total: 0 })
    setRequest((current) => ({ query, page: 1, attempt: current.attempt + 1 }))
    const next = [query, ...recent.filter((item) => item.toLowerCase() !== query.toLowerCase())].slice(0, 6)
    setRecent(next)
    localStorage.setItem(recentKey, JSON.stringify(next))
  }

  function clear() {
    session = { query: '', page: 1, books: [], total: 0 }
    setInput('')
    setResults({ books: [], total: 0 })
    setRequest({ query: '', page: 1, attempt: 0 })
    setError('')
    setLoading(false)
  }

  return <main id="discover" className="main-content">
    <PageHeader overline="Discover" title="Find your next book" note="your next favourite?" />
    <form className="search-bar" role="search" onSubmit={(event: FormEvent) => { event.preventDefault(); search(input) }}>
      <input type="search" aria-label="Search by title, author or ISBN" placeholder="Title, author or ISBN" value={input} maxLength={120} onChange={(event) => setInput(event.target.value)} />
      {request.query && <button type="button" className="button button-text" onClick={clear}>Clear</button>}
      <button type="submit" className="button button-primary" disabled={input.trim().length < 2}>Search</button>
    </form>

    {!request.query ? <>
      {recent.length > 0 && <div className="chips recent" aria-label="Recent searches">
        <span className="hint">Recent:</span>
        {recent.map((item) => <button type="button" className="chip" key={item} onClick={() => search(item)}>{item}</button>)}
        <button type="button" className="button button-text" onClick={() => { setRecent([]); localStorage.removeItem(recentKey) }}>Forget</button>
      </div>}
      {taste && <ForYou taste={taste} library={library} />}
    </> : <section aria-busy={loading} aria-labelledby="results-title">
      <div className="section-head">
        <h2 id="results-title">Results for “{request.query}”</h2>
        {!loading && !error && <span aria-live="polite">{results.total.toLocaleString()} found</span>}
      </div>
      {loading && results.books.length === 0 && <div role="status" aria-label="Searching the catalog">{[0, 1, 2].map((item) => <span className="skeleton skeleton-row" key={item} />)}</div>}
      {!loading && !error && results.books.length === 0 && <EmptyState image={noMatchArt} title="No matches found">Try a different title or author.</EmptyState>}
      <ul className="rows">
        {results.books.map((book) => <ResultRow book={book} key={book.id}>
          {taste && <FitChips {...fitFor(book, taste)} />}
          <span><SaveButton book={book} saved={library.find((item) => item.sourceBookId === book.id)} /></span>
        </ResultRow>)}
      </ul>
      {error && <p className="notice" role="alert">{error}<button type="button" className="button button-secondary" onClick={() => setRequest((current) => ({ ...current, attempt: current.attempt + 1 }))}>Retry</button></p>}
      {!error && results.books.length > 0 && results.books.length < results.total && request.page < 100 &&
        <p className="center"><button type="button" className="button button-secondary" disabled={loading} onClick={() => setRequest((current) => ({ ...current, page: current.page + 1, attempt: current.attempt + 1 }))}>{loading ? 'Loading…' : 'Show more results'}</button></p>}
      <p className="attribution">Book information from <a href="https://openlibrary.org" target="_blank" rel="noreferrer">Open Library</a>.</p>
    </section>}
  </main>
}
