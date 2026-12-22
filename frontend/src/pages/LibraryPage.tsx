import { useEffect, useState } from 'react'
import { changeStatus } from '../bookActions'
import { publicSite } from '../deployment'
import type { LibraryBook, ReadingStatus } from '../libraryClient'
import { useLibrary } from '../useLibrary'
import { authorLine, Cover, EmptyState, ErrorState, PageHeader, Segmented, Stars, StatusLabel, statuses, statusLabels } from '../ui'
import emptyArt from '../assets/illustrations/library-empty.webp'
import errorArt from '../assets/illustrations/library-error.webp'
import noMatchArt from '../assets/illustrations/library-no-match.webp'

type Filter = 'all' | ReadingStatus
type Sort = 'recent' | 'title' | 'rating'
type View = 'shelf' | 'list'

// Kept while the app is open, so returning from a book keeps the chosen chip.
let rememberedFilter: Filter = 'all'
let rememberedSearch = ''
const remembered = <T extends string>(key: string, allowed: T[]): T => {
  const value = localStorage.getItem(key) as T
  return allowed.includes(value) ? value : allowed[0]
}

function StatusMenu({ book }: { book: LibraryBook }) {
  return <select className="status-menu" aria-label={`Change status of ${book.title}`} value={book.status}
    onChange={(event) => void changeStatus(book, event.target.value as ReadingStatus)}>
    {statuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
  </select>
}

export default function LibraryPage() {
  const { books, loading, error, retry } = useLibrary()
  const [filter, setFilter] = useState<Filter>(rememberedFilter)
  const [sort, setSort] = useState<Sort>(() => remembered<Sort>('bookhunt:sort', ['recent', 'title', 'rating']))
  const [view, setView] = useState<View>(() => remembered<View>('bookhunt:view', ['shelf', 'list']))

  const [search, setSearch] = useState(rememberedSearch)

  useEffect(() => { rememberedFilter = filter }, [filter])
  useEffect(() => { rememberedSearch = search }, [search])
  useEffect(() => { localStorage.setItem('bookhunt:sort', sort) }, [sort])
  useEffect(() => { localStorage.setItem('bookhunt:view', view) }, [view])

  const count = (value: Filter) => value === 'all' ? books.length : books.filter((book) => book.status === value).length
  const words = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
  const visible = books.filter((book) => {
    const text = `${book.title} ${book.authors.join(' ')}`.toLocaleLowerCase()
    return (filter === 'all' || book.status === filter) && words.every((word) => text.includes(word))
  })
  if (sort === 'title') visible.sort((a, b) => a.title.localeCompare(b.title))
  if (sort === 'rating') visible.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
  const onTheGo = count('reading')

  return <main id="library" className="main-content">
    <PageHeader overline="Your private shelf" title="My Library" note={onTheGo ? `${onTheGo} on the go` : undefined}
      description={publicSite ? 'Saved in this browser only. Use Profile to download a backup.' : undefined}>
      {books.length > 0 && <a className="button button-primary" href="#discover">Find a book →</a>}
    </PageHeader>

    {loading ? <div className="shelf" role="status" aria-label="Loading your library">{Array.from({ length: 10 }, (_, index) => <span className="skeleton skeleton-cover" key={index} />)}</div>
      : error ? <ErrorState image={errorArt} title="Your library couldn't load" message={`${error} Nothing has been lost.`} onRetry={retry} />
      : books.length === 0 ? <EmptyState image={emptyArt} title="Your shelf is ready for its first book"
          actions={<><a className="button button-primary" href="#discover">Find a book →</a><a className="button button-secondary" href="#scan">Scan a shelf</a></>}>
          Search for a title or scan a shelf photo, then save the books you want to keep track of.
        </EmptyState>
      : <>
        <input className="library-search" type="search" aria-label="Search your library by title or author" placeholder="Search your library" value={search} onChange={(event) => setSearch(event.target.value)} />
        <p className="visually-hidden" role="status">{words.length ? `${visible.length} ${visible.length === 1 ? 'book' : 'books'} found` : ''}</p>
        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter by reading status">
            {(['all', ...statuses] as Filter[]).map((value) => <button type="button" key={value} className="chip" aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {value === 'all' ? 'All books' : statusLabels[value]} <b>{count(value)}</b>
            </button>)}
          </div>
          <div className="toolbar-end">
            <label className="sort">Sort
              <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
                <option value="recent">Recently added</option>
                <option value="title">Title A–Z</option>
                <option value="rating">Highest rated</option>
              </select>
            </label>
            <Segmented label="Library view" value={view} onChange={setView} options={[{ value: 'shelf', label: 'Shelf' }, { value: 'list', label: 'List' }]} />
          </div>
        </div>

        {visible.length === 0 && words.length ? <EmptyState compact image={noMatchArt} title={`Nothing matches “${search.trim()}”`}
            actions={<button type="button" className="button button-secondary" onClick={() => { setSearch(''); setFilter('all') }}>Show all books</button>} />
          : visible.length === 0 && filter !== 'all' ? <EmptyState compact image={noMatchArt} title={`Nothing marked ${statusLabels[filter]}`}
            actions={<button type="button" className="button button-secondary" onClick={() => setFilter('all')}>Show all books</button>} />
          : view === 'shelf' ? <ul className="shelf">
            {visible.map((book) => <li key={book.id} className="shelf-book">
              <a href={`#book/${book.id}`}>
                <Cover title={book.title} authors={book.authors} url={book.coverUrl} />
                <strong>{book.title}</strong>
                <span>{authorLine(book.authors)}</span>
                <span className="meta"><StatusLabel status={book.status} /><Stars rating={book.rating} /></span>
              </a>
              <StatusMenu book={book} />
            </li>)}
          </ul>
          : <ul className="rows">
            {visible.map((book) => <li key={book.id} className="book-row">
              <a href={`#book/${book.id}`} className="book-row-link">
                <Cover title={book.title} authors={book.authors} url={book.coverUrl} />
                <span className="book-row-copy">
                  <strong>{book.title}</strong>
                  <span>{authorLine(book.authors)}{book.firstPublishedYear ? ` · ${book.firstPublishedYear}` : ''}</span>
                  <span className="meta"><Stars rating={book.rating} />{!book.rating && <span>Not rated</span>}<span>Added {new Date(book.addedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span></span>
                  {book.note && <em className="note-line">{book.note}</em>}
                </span>
              </a>
              <StatusMenu book={book} />
            </li>)}
          </ul>}
        <p className="attribution">Book information from <a href="https://openlibrary.org" target="_blank" rel="noreferrer">Open Library</a>.</p>
      </>}
  </main>
}
