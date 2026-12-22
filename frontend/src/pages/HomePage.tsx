import { useEffect, useState } from 'react'
import type { LibraryBook } from '../libraryClient'
import { useLibrary } from '../useLibrary'
import { useTaste } from '../useTaste'
import { listVisits, type StoreVisit } from '../visitClient'
import { authorLine, Cover, EmptyState, ErrorState, PageHeader } from '../ui'
import readerArt from '../assets/illustrations/reader-corner-cutout.webp'
import emptyArt from '../assets/illustrations/library-empty.webp'
import errorArt from '../assets/illustrations/library-error.webp'

function BookStrip({ id, title, books }: { id: string; title: string; books: LibraryBook[] }) {
  if (!books.length) return null
  return <section aria-labelledby={id}>
    <div className="section-head"><h2 id={id}>{title}</h2><a href="#library">See your library →</a></div>
    <ul className="strip">{books.map((book) => <li key={book.id} className="shelf-book"><a href={`#book/${book.id}`}>
      <Cover title={book.title} authors={book.authors} url={book.coverUrl} /><strong>{book.title}</strong><span>{authorLine(book.authors)}</span>
    </a></li>)}</ul>
  </section>
}

export default function HomePage({ profileName }: { profileName: string }) {
  const { books, loading, error, retry } = useLibrary()
  const taste = useTaste()
  const [visit, setVisit] = useState<StoreVisit | null>(null)
  useEffect(() => { listVisits().then((visits) => setVisit(visits.find((item) => !item.endedAt) ?? null)).catch(() => {}) }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = profileName.trim().split(/\s+/)[0]
  const reading = books.filter((book) => book.status === 'reading')
  const upNext = books.filter((book) => book.status === 'want_to_read')
  const featured = reading[0]
  const noTaste = taste && !taste.favoriteGenres.length && !taste.favoriteThemes.length

  return <main id="home" className="main-content">
    <PageHeader overline={new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}
      title={`${greeting}${firstName ? `, ${firstName}` : ''}`}
      note={reading.length ? `${reading.length} on the go` : 'a quiet place for your books'}>
      {books.length > 0 && <a className="button button-primary" href="#discover">Find a book →</a>}
    </PageHeader>

    {loading ? <span className="skeleton skeleton-panel" role="status" aria-label="Loading your library" />
      : error ? <ErrorState image={errorArt} title="Your library could not load" message={error} onRetry={retry} />
      : books.length === 0 ? <EmptyState image={emptyArt} title="Every shelf begins with one book" actions={<a className="button button-primary" href="#discover">Discover books →</a>}>
          Search the catalog and save a title you want to read.
        </EmptyState>
      : <>
        <section className="hero" aria-label={featured ? 'Currently reading' : 'Your shelf'}>
          <div>
            <p className="eyebrow">{featured ? 'Currently reading' : 'Your reading shelf'}</p>
            <h2>{featured ? featured.title : 'Make room for your next story'}</h2>
            <p>{featured ? authorLine(featured.authors) : `${books.length} ${books.length === 1 ? 'book' : 'books'} saved.`}</p>
            <a href={featured ? `#book/${featured.id}` : '#library'}>{featured ? 'Open this book' : 'Choose what to read'} →</a>
          </div>
          {featured ? <Cover title={featured.title} authors={featured.authors} url={featured.coverUrl} /> : <img src={readerArt} alt="" />}
        </section>
        <dl className="stats stats-wide">
          <div><dt>Saved books</dt><dd>{books.length}</dd></div>
          <div><dt>Reading now</dt><dd>{reading.length}</dd></div>
          <div><dt>Up next</dt><dd>{upNext.length}</dd></div>
          <div><dt>Finished</dt><dd>{books.filter((book) => book.status === 'read').length}</dd></div>
        </dl>
      </>}

    <div className="card-grid">
      <a className="card card-link" href="#store">
        <strong>{visit ? `Continue your visit${visit.storeName ? ` to ${visit.storeName}` : ''}` : 'Going to a bookshop?'}</strong>
        <span>{visit ? `${visit.items.length} ${visit.items.length === 1 ? 'book' : 'books'} in your basket` : 'Set a budget, check books against your shelf and keep a basket.'}</span>
      </a>
      <a className="card card-link" href={noTaste ? '#profile/taste' : '#discover'}>
        <strong>{noTaste ? 'Set your reading taste' : 'Books chosen for you'}</strong>
        <span>{noTaste ? 'A few genres and themes are enough to start suggestions.' : 'See suggestions based on your taste and ratings.'}</span>
      </a>
    </div>

    {!loading && !error && <>
      <BookStrip id="up-next" title="Up next" books={upNext.slice(0, 6)} />
      <BookStrip id="recent" title="Recently added" books={books.slice(0, 6)} />
    </>}
  </main>
}
