import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import startArt from '../assets/illustrations/store-start.webp'
import { searchCatalog, type CatalogResult } from '../catalog'
import { FitChips, ResultRow } from '../catalogSave'
import { addLibraryBook, LibraryClientError, type LibraryBook } from '../libraryClient'
import { parsePrice, pickWithinBudget, totals, type Priority } from '../logic/budget'
import { bookKey, fitFor } from '../logic/recommend'
import { showToast } from '../toast'
import { useLibrary } from '../useLibrary'
import { useTaste } from '../useTaste'
import { authorLine, ConfirmDialog, Cover, ErrorState, PageHeader, statusLabels } from '../ui'
import { deleteVisit, listVisits, saveVisit, type StoreVisit, type VisitItem } from '../visitClient'

const currencies = ['KES', 'USD', 'EUR', 'GBP', 'ZAR', 'NGN', 'UGX', 'TZS', 'XOF', 'CAD', 'AUD', 'INR']
const priorityLabels: Record<Priority, string> = { must: 'Must have', want: 'Would like', maybe: 'Maybe' }
const money = (cents: number, currency: string) => new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(cents / 100)
const day = (date: string) => new Date(date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

function StartForm({ onStart }: { onStart: (visit: StoreVisit) => void }) {
  const [storeName, setStoreName] = useState('')
  const [budget, setBudget] = useState('')
  const [currency, setCurrency] = useState(() => localStorage.getItem('bookhunt:currency') ?? 'USD')
  const budgetCents = budget.trim() ? parsePrice(budget) : null
  const invalid = Boolean(budget.trim()) && budgetCents === null

  return <form className="card stack" onSubmit={(event: FormEvent) => {
    event.preventDefault()
    if (invalid) return
    localStorage.setItem('bookhunt:currency', currency)
    onStart({ id: crypto.randomUUID(), storeName: storeName.trim(), budgetCents, currency, startedAt: new Date().toISOString(), endedAt: null, items: [] })
  }}>
    <img className="form-art" src={startArt} alt="" />
    <h2>Start a visit</h2>
    <label className="field">Bookshop (optional)<input value={storeName} maxLength={120} onChange={(event) => setStoreName(event.target.value)} placeholder="Where are you?" /></label>
    <div className="field-row">
      <label className="field">Budget (optional)<input inputMode="decimal" value={budget} onChange={(event) => setBudget(event.target.value)} aria-invalid={invalid} placeholder="No limit" /></label>
      <label className="field">Currency<select value={currency} onChange={(event) => setCurrency(event.target.value)}>{currencies.map((code) => <option key={code}>{code}</option>)}</select></label>
    </div>
    {invalid && <p className="error-text" role="alert">Enter the budget as a number, such as 3000 or 45.50.</p>}
    <button type="submit" className="button button-primary" disabled={invalid}>Start visit</button>
  </form>
}

/** What the owner needs to know while holding a book in a shop. */
function ShelfCheck({ book, library }: { book: CatalogResult; library: LibraryBook[] }) {
  const owned = library.find((item) => item.sourceBookId === book.id || bookKey(item.title, item.authors[0]) === bookKey(book.title, book.authors[0]))
  if (!owned) return <span className="tag">Not on your shelf</span>
  return <a className="tag tag-caution" href={`#book/${owned.id}`}>Already on your shelf: {statusLabels[owned.status]}</a>
}

function PriceInput({ item, currency, onChange }: { item: VisitItem; currency: string; onChange: (cents: number | null) => void }) {
  const [value, setValue] = useState(item.priceCents === null ? '' : String(item.priceCents / 100))
  const invalid = Boolean(value.trim()) && parsePrice(value) === null
  return <label className="field price">Price ({currency})
    <input inputMode="decimal" value={value} aria-invalid={invalid} onChange={(event) => setValue(event.target.value)}
      onBlur={() => { const next = value.trim() ? parsePrice(value) : null; if (!invalid && next !== item.priceCents) onChange(next) }}
      onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur() }} />
  </label>
}

function ActiveVisit({ visit, onChange, library }: { visit: StoreVisit; onChange: (visit: StoreVisit) => void; library: LibraryBook[] }) {
  const taste = useTaste()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<CatalogResult[] | null>(null)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [ending, setEnding] = useState(false)
  const request = useRef<AbortController | null>(null)
  useEffect(() => () => request.current?.abort(), [])

  const { spent, unpriced, remaining } = totals(visit.items, visit.budgetCents)
  const plan = remaining !== null && remaining < 0 ? pickWithinBudget(visit.items, visit.budgetCents!) : null
  const update = (id: string, change: Partial<VisitItem>) => onChange({ ...visit, items: visit.items.map((item) => item.id === id ? { ...item, ...change } : item) })

  async function search(event: FormEvent) {
    event.preventDefault()
    if (query.trim().length < 2) return
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setSearching(true)
    setError('')
    try {
      const { books } = await searchCatalog(query.trim(), 1, controller.signal)
      setResults(books.slice(0, 5))
    } catch (caught) {
      if (controller.signal.aborted) return
      setResults(null)
      setError(caught instanceof Error ? caught.message : 'Search failed.')
    }
    setSearching(false)
  }

  function add(book: CatalogResult) {
    onChange({ ...visit, items: [...visit.items, {
      id: crypto.randomUUID(), sourceBookId: book.id, title: book.title.slice(0, 500), authors: book.authors.slice(0, 20),
      firstPublishedYear: book.firstPublishedYear, coverUrl: book.coverUrl, isbn: book.isbn?.slice(0, 20) ?? null,
      priceCents: null, priority: 'want', bought: false,
    }] })
    setResults(null)
    setQuery('')
    showToast(`Added “${book.title}” to your basket`)
  }

  async function finish() {
    setEnding(false)
    const bought = visit.items.filter((item) => item.bought)
    try {
      for (const item of bought) {
        try { await addLibraryBook({ ...item, id: item.sourceBookId }) }
        catch (caught) { if (!(caught instanceof LibraryClientError && caught.status === 409)) throw caught }
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your books could not be added. The visit is still open.')
      return
    }
    window.dispatchEvent(new Event('bookhunt:library-updated'))
    onChange({ ...visit, endedAt: new Date().toISOString() })
    showToast(bought.length ? `Visit saved. ${bought.length} added to your library.` : 'Visit saved')
  }

  return <>
    <dl className="stats stats-wide budget" aria-live="polite">
      <div><dt>Basket</dt><dd>{money(spent, visit.currency)}</dd></div>
      <div><dt>Budget</dt><dd>{visit.budgetCents === null ? 'No limit' : money(visit.budgetCents, visit.currency)}</dd></div>
      <div className={remaining !== null && remaining < 0 ? 'over' : ''}><dt>{remaining !== null && remaining < 0 ? 'Over by' : 'Left'}</dt><dd>{remaining === null ? '—' : money(Math.abs(remaining), visit.currency)}</dd></div>
    </dl>
    {unpriced > 0 && <p className="hint">{unpriced} {unpriced === 1 ? 'book has' : 'books have'} no price yet and {unpriced === 1 ? 'is' : 'are'} not counted.</p>}
    {plan && <p className="notice" role="status">To stay within budget, take the {plan.ids.length} {plan.ids.length === 1 ? 'book' : 'books'} marked “Fits budget” ({money(plan.cost, visit.currency)}). Must-haves come first.</p>}

    <form className="search-bar" role="search" onSubmit={(event) => void search(event)}>
      <input type="search" aria-label="Check a book by title, author or ISBN" placeholder="Title or ISBN" value={query} maxLength={120} onChange={(event) => setQuery(event.target.value)} />
      <button type="submit" className="button button-primary" disabled={query.trim().length < 2 || searching}>{searching ? 'Checking…' : 'Check'}</button>
    </form>
    {error && <p className="error-text" role="alert">{error}</p>}
    {results && (results.length === 0 ? <p>No catalog matches. Try the ISBN from the back cover.</p>
      : <section aria-label="Catalog matches">
        <div className="section-head"><h2>Is it one of these?</h2><button type="button" className="button button-text" onClick={() => setResults(null)}>Close</button></div>
        <ul className="rows">{results.map((book) => <ResultRow book={book} key={book.id}>
          <span className="meta"><ShelfCheck book={book} library={library} /></span>
          {taste && <FitChips {...fitFor(book, taste)} />}
          <span><button type="button" className="button button-secondary" disabled={visit.items.some((item) => item.sourceBookId === book.id) || visit.items.length >= 100} onClick={() => add(book)}>
            {visit.items.some((item) => item.sourceBookId === book.id) ? 'In your basket' : 'Add to basket'}
          </button></span>
        </ResultRow>)}</ul>
      </section>)}

    <h2>Basket</h2>
    {visit.items.length === 0 ? <p>Check a book above and add it here. Type the price from the shelf.</p>
      : <ul className="rows">{visit.items.map((item) => <li className="book-row basket-row" key={item.id}>
        <Cover title={item.title} authors={item.authors} url={item.coverUrl} />
        <div className="book-row-copy">
          <strong>{item.title}</strong>
          <span>{authorLine(item.authors)}</span>
          {plan?.ids.includes(item.id) && <span className="meta"><span className="tag">Fits budget</span></span>}
          <div className="field-row">
            <PriceInput item={item} currency={visit.currency} onChange={(priceCents) => update(item.id, { priceCents })} />
            <label className="field">Priority<select value={item.priority} onChange={(event) => update(item.id, { priority: event.target.value as Priority })}>
              {Object.entries(priorityLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
            </select></label>
          </div>
          <div className="row">
            <label className="check"><input type="checkbox" checked={item.bought} onChange={(event) => update(item.id, { bought: event.target.checked })} /> Bought it</label>
            <button type="button" className="button button-text danger-text" onClick={() => onChange({ ...visit, items: visit.items.filter((other) => other.id !== item.id) })}>Remove</button>
          </div>
        </div>
      </li>)}</ul>}

    <p className="center"><button type="button" className="button button-primary" onClick={() => setEnding(true)}>Finish visit</button></p>
    {ending && <ConfirmDialog title="Finish this visit?" confirmLabel="Finish visit" onCancel={() => setEnding(false)} onConfirm={() => void finish()}
      body={`Books ticked “Bought it” (${visit.items.filter((item) => item.bought).length}) will be added to your library. The visit moves to your history.`} />}
  </>
}

export default function StorePage({ focus, onFocus }: { focus: boolean; onFocus: (focus: boolean) => void }) {
  const { books: library } = useLibrary()
  const [visits, setVisits] = useState<StoreVisit[] | null>(null)
  const [error, setError] = useState('')
  const [saveError, setSaveError] = useState('')
  const [deleting, setDeleting] = useState<StoreVisit | null>(null)
  const queue = useRef(Promise.resolve())

  const load = useCallback(() => {
    setError('')
    listVisits().then(setVisits).catch((caught: unknown) => setError(caught instanceof Error ? caught.message : 'Your visits could not be loaded.'))
  }, [])
  useEffect(load, [load])
  useEffect(() => () => onFocus(false), [onFocus])

  // Saves run one after another, so an older copy can never overwrite a newer one.
  function store(visit: StoreVisit) {
    setVisits((current) => [visit, ...(current ?? []).filter((item) => item.id !== visit.id)].sort((a, b) => b.startedAt.localeCompare(a.startedAt)))
    queue.current = queue.current.then(() => saveVisit(visit)).then(() => setSaveError(''))
      .catch((caught: unknown) => setSaveError(`${caught instanceof Error ? caught.message : 'Not saved.'} Your latest change is only on screen.`))
  }

  const active = visits?.find((visit) => !visit.endedAt)
  const past = visits?.filter((visit) => visit.endedAt) ?? []

  return <main id="store" className="main-content">
    <PageHeader overline="Store visit" title={active?.storeName || 'In the bookshop'} note={active ? `since ${new Date(active.startedAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}` : undefined}
      description={active ? undefined : 'Set a budget, check whether you already have a book, and keep a basket with prices.'}>
      {active && <button type="button" className="button button-secondary" aria-pressed={focus} onClick={() => onFocus(!focus)}>{focus ? 'Leave Bookstore Mode' : 'Bookstore Mode'}</button>}
    </PageHeader>

    {error ? <ErrorState title="Visits couldn't load" message={error} onRetry={load} />
      : visits === null ? <span className="skeleton skeleton-panel" role="status" aria-label="Loading visits" />
      : <>
        {saveError && <p className="notice" role="alert">{saveError}{active && <button type="button" className="button button-secondary" onClick={() => store(active)}>Save again</button>}</p>}
        {active ? <ActiveVisit key={active.id} visit={active} onChange={store} library={library} /> : <StartForm onStart={store} />}
        {!focus && past.length > 0 && <section aria-labelledby="past-title">
          <h2 id="past-title">Past visits</h2>
          <ul className="stack">{past.map((visit) => {
            const bought = visit.items.filter((item) => item.bought)
            const { spent } = totals(bought, null)
            return <li className="card visit" key={visit.id}>
              <div>
                <strong>{visit.storeName || 'Bookshop visit'}</strong>
                <span>{day(visit.startedAt)} · {bought.length} bought{spent ? ` · ${money(spent, visit.currency)}` : ''}</span>
                {bought.length > 0 && <span>{bought.map((item) => item.title).join(', ')}</span>}
              </div>
              <button type="button" className="button button-text danger-text" onClick={() => setDeleting(visit)}>Delete</button>
            </li>
          })}</ul>
        </section>}
      </>}

    {deleting && <ConfirmDialog title="Delete this visit?" body="Its basket and prices are removed for good. Books already in your library stay." confirmLabel="Delete"
      onCancel={() => setDeleting(null)} onConfirm={() => {
        const id = deleting.id
        setDeleting(null)
        deleteVisit(id).then(() => setVisits((current) => current?.filter((item) => item.id !== id) ?? null))
          .catch((caught: unknown) => showToast(caught instanceof Error ? caught.message : 'The visit could not be deleted.'))
      }} />}
  </main>
}
