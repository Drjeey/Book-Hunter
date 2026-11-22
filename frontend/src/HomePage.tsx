import { useCallback, useEffect, useState } from 'react'
import { listLibraryBooks, type LibraryBook } from './libraryClient'
import readerIllustration from './assets/illustrations/reader-corner-cutout.png'

function BookCover({ book }: { book: LibraryBook }) {
  const [failed, setFailed] = useState(false)
  return <div className="home-cover">
    {book.coverUrl && !failed
      ? <img src={book.coverUrl} alt={`Cover of ${book.title}`} loading="lazy" onError={() => setFailed(true)} />
      : <div className="home-cover-fallback" aria-label={`No cover available for ${book.title}`} role="img"><span>{book.title}</span><small>{book.authors.join(', ')}</small></div>}
  </div>
}

export default function HomePage({ profileName }: { profileName: string }) {
  const [books, setBooks] = useState<LibraryBook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try { setBooks(await listLibraryBooks()) }
    catch (caught) { setError(caught instanceof Error ? caught.message : 'Your library could not be loaded.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    void load()
    window.addEventListener('bookhunt:library-updated', load)
    return () => window.removeEventListener('bookhunt:library-updated', load)
  }, [load])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = profileName.trim().split(/\s+/)[0]
  const reading = books.filter((book) => book.status === 'reading')
  const upNext = books.filter((book) => book.status === 'want_to_read')
  const recent = books.slice(0, 5)
  const featured = reading[0]

  return <main id="home" className="main-content home-page">
    <div className="page-intro home-intro">
      <p className="eyebrow">{new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</p>
      <div className="home-heading-row"><div><h1>{greeting}{firstName ? `, ${firstName}` : ''}</h1><p className="home-margin-note">{reading.length ? `${reading.length} ${reading.length === 1 ? 'book' : 'books'} on the go` : 'a quiet place for your books'}</p></div>{books.length > 0 && <a className="button button-primary home-find-button" href="#discover">Find a book <span aria-hidden="true">→</span></a>}</div>
    </div>

    {loading ? <div className="home-loading" role="status" aria-label="Loading your library"><div /><div /><div /></div>
      : error ? <div className="home-empty"><h2>Your library could not load</h2><p>{error}</p><button className="button button-secondary" type="button" onClick={() => void load()}>Try again</button></div>
        : books.length === 0 ? <div className="home-empty home-first-run"><div><p className="eyebrow">Your reading space</p><h2>Every shelf begins with one book.</h2><p>Search the catalog and save a title you want to read. Your library will grow here.</p><a className="button button-primary" href="#discover">Discover books <span aria-hidden="true">→</span></a></div><img src={readerIllustration} alt="Illustration of a reader surrounded by books" /></div>
          : <>
            <section className="home-feature" aria-label={featured ? 'Currently reading' : 'Your next read'}>
              <div className="home-feature-copy"><p className="eyebrow">{featured ? 'Currently reading' : 'Your reading shelf'}</p><h2>{featured ? featured.title : 'Make room for your next story'}</h2><p>{featured ? featured.authors.join(', ') || 'Author unavailable' : `${books.length} ${books.length === 1 ? 'book' : 'books'} saved in your library.`}</p><a href={featured ? '#library' : '#discover'}>{featured ? 'Open your library' : 'Find a book'} <span aria-hidden="true">→</span></a></div>{featured ? <BookCover book={featured} /> : <img className="home-feature-art" src={readerIllustration} alt="" />}
            </section>
            <div className="home-counts"><div><strong>{books.length}</strong><span>Saved books</span></div><div><strong>{reading.length}</strong><span>Reading now</span></div><div><strong>{upNext.length}</strong><span>Up next</span></div></div>
            <section className="home-recent" aria-labelledby="home-recent-title"><div className="home-section-heading"><h2 id="home-recent-title">Recently added</h2><a href="#library">See your library →</a></div><div className="home-book-row">{recent.map((book) => <article className="home-book" key={book.id}><BookCover book={book} /><h3>{book.title}</h3><p>{book.authors.join(', ') || 'Author unavailable'}</p></article>)}</div></section>
          </>}
  </main>
}
