import { useEffect, useState } from 'react'
import startArt from './assets/illustrations/for-you-start.webp'
import { searchCatalog, type CatalogResult } from './catalog'
import { FitChips, ResultRow, SaveButton } from './catalogSave'
import type { LibraryBook } from './libraryClient'
import { rankSuggestions, suggestionQueries } from './logic/recommend'
import type { TasteProfileValue } from './tasteClient'
import { EmptyState } from './ui'

// Kept while the app is open, so returning to Discover does not search again.
const found = new Map<string, CatalogResult[]>()

export default function ForYou({ taste, library }: { taste: TasteProfileValue; library: LibraryBook[] }) {
  const queries = suggestionQueries(taste, library)
  const key = queries.join('\n')
  const [candidates, setCandidates] = useState<CatalogResult[] | null>(() => found.get(key) ?? null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!key) return
    setError('')
    const kept = found.get(key)
    if (kept) { setCandidates(kept); return }
    const controller = new AbortController()
    setCandidates(null)
    void (async () => {
      const books: CatalogResult[] = []
      let failure = ''
      // One request at a time, to be gentle with the free catalog. Each answer is shown as it arrives.
      for (const query of key.split('\n')) {
        try { books.push(...(await searchCatalog(query, 1, controller.signal)).books) }
        catch (caught) { failure = caught instanceof Error ? caught.message : 'Suggestions could not be loaded.' }
        if (controller.signal.aborted) return
        if (books.length) setCandidates([...books])
      }
      if (!failure) found.set(key, books)
      setCandidates(books)
      if (!books.length) setError(failure)
    })()
    return () => controller.abort()
  }, [key, attempt])

  if (!queries.length) return <EmptyState image={startArt} title="Tell Book Hunter what you like"
    actions={<a className="button button-primary" href="#profile/taste">Set your reading taste</a>}>
    Suggestions come from your favourite genres and themes, and from books you rate four stars or more.
  </EmptyState>

  const suggestions = candidates ? rankSuggestions(candidates, taste, library) : []
  return <section aria-labelledby="for-you-title">
    <div className="section-head"><h2 id="for-you-title">For you</h2><a href="#profile/taste">Adjust your taste</a></div>
    <p className="hint">Chosen from your genres, themes and highest-rated authors. The catalog can't tell pace or writing style, so those aren't used.</p>
    {!candidates ? <p role="status">Looking for books that fit you…</p>
      : error ? <p className="notice" role="alert">{error}<button type="button" className="button button-secondary" onClick={() => setAttempt(attempt + 1)}>Try again</button></p>
      : suggestions.length === 0 ? <p>No new suggestions right now. Rate a few books or add more genres.</p>
      : <ul className="rows">
        {suggestions.map(({ book, matches, cautions }) => <ResultRow book={book} key={book.id}>
          <FitChips matches={matches} cautions={cautions} />
          <span><SaveButton book={book} saved={library.find((item) => item.sourceBookId === book.id)} /></span>
        </ResultRow>)}
      </ul>}
  </section>
}
