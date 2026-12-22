import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react'
import { searchCatalog, type CatalogResult } from '../catalog'
import { FitChips, ResultRow, SaveButton } from '../catalogSave'
import { publicSite } from '../deployment'
import { CameraIcon } from '../icons'
import type { LibraryBook } from '../libraryClient'
import { candidateLines, matchLabel, matchScore } from '../logic/match'
import { fitFor } from '../logic/recommend'
import { useLibrary } from '../useLibrary'
import { useTaste } from '../useTaste'
import { PageHeader } from '../ui'
import guideArt from '../assets/illustrations/scan-guide.webp'
import noTextArt from '../assets/illustrations/scan-no-text.webp'
import type { TasteProfileValue } from '../tasteClient'

const MAX_IMAGE_BYTES = 8 * 1024 * 1024
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

async function readInBrowser(file: File, signal: AbortSignal) {
  const { createWorker } = await import('tesseract.js')
  const worker = await createWorker('eng')
  const stop = () => { void worker.terminate().catch(() => {}) }
  signal.addEventListener('abort', stop, { once: true })
  try {
    signal.throwIfAborted()
    return (await worker.recognize(file)).data.text.trim()
  } finally {
    signal.removeEventListener('abort', stop)
    stop()
  }
}

async function readOnServer(file: File, signal: AbortSignal) {
  const unreachable = 'Check that the Book Hunter server on this computer is running, then try again.'
  const upload = await fetch('/api/v1/shelf-images', { method: 'POST', headers: { 'Content-Type': file.type }, body: file, signal })
  const stored = await upload.json().catch(() => null) as { image?: { id: string }; error?: string } | null
  if (!upload.ok || !stored?.image) throw new Error(stored?.error ?? unreachable)
  const response = await fetch(`/api/v1/shelf-images/${encodeURIComponent(stored.image.id)}/ocr`, { method: 'POST', signal })
  const result = await response.json().catch(() => null) as { text?: string; error?: string } | null
  if (!response.ok || typeof result?.text !== 'string') throw new Error(result?.error ?? unreachable)
  return result.text.trim()
}

type LineState = { line: string; matches: CatalogResult[] | null; error: string; skipped: boolean }

function MatchCard({ item, library, taste, onSearch, onSkip }: {
  item: LineState; library: LibraryBook[]; taste: TasteProfileValue | null
  onSearch: (query: string) => void; onSkip: () => void
}) {
  const [query, setQuery] = useState(item.line)
  const [showAll, setShowAll] = useState(false)
  const shown = item.matches?.slice(0, showAll ? 4 : 1) ?? []
  return <li className={`card match-card ${item.skipped ? 'skipped' : ''}`}>
    <div className="section-head">
      <h3>Read as “{item.line}”</h3>
      <button type="button" className="button button-text" onClick={onSkip}>{item.skipped ? 'Bring back' : 'Skip'}</button>
    </div>
    {!item.skipped && <>
      <form className="search-bar" onSubmit={(event: FormEvent) => { event.preventDefault(); if (query.trim().length >= 2) onSearch(query.trim()) }}>
        <input type="search" aria-label={`Correct the text read as ${item.line}`} value={query} maxLength={120} onChange={(event) => setQuery(event.target.value)} />
        <button type="submit" className="button button-secondary" disabled={query.trim().length < 2}>Search again</button>
      </form>
      {item.error ? <p className="error-text" role="alert">{item.error}</p>
        : item.matches === null ? <p role="status">Searching the catalog…</p>
        : item.matches.length === 0 ? <p>No catalog matches. Correct the text and search again.</p>
        : <>
          <ul className="rows">{shown.map((book) => <ResultRow book={book} key={book.id}>
            <span className="meta"><span className="tag">{matchLabel(matchScore(item.line, book))}</span></span>
            {taste && <FitChips {...fitFor(book, taste)} />}
            <span><SaveButton book={book} saved={library.find((saved) => saved.sourceBookId === book.id)} /></span>
          </ResultRow>)}</ul>
          {!showAll && item.matches.length > 1 && <button type="button" className="button button-text" onClick={() => setShowAll(true)}>Not this one? See other matches</button>}
        </>}
    </>}
  </li>
}

export default function ScanPage() {
  const { books: library } = useLibrary()
  const taste = useTaste()
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [reading, setReading] = useState(false)
  const [error, setError] = useState('')
  const [text, setText] = useState<string | null>(null)
  const [lines, setLines] = useState<LineState[]>([])
  const [manual, setManual] = useState('')
  const work = useRef(new AbortController())

  useEffect(() => () => work.current.abort(), [])
  useEffect(() => {
    if (!file) { setPreviewUrl(''); return }
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function restart(next: File | null) {
    work.current.abort()
    work.current = new AbortController()
    setFile(next)
    setStep(next ? 2 : 1)
    setReading(false)
    setError('')
    setText(null)
    setLines([])
  }

  function select(selected: File | undefined) {
    if (!selected) return
    if (!IMAGE_TYPES.includes(selected.type)) {
      setError('Choose a JPEG, PNG or WebP image. iPhone HEIC photos are not supported: set the camera to "Most Compatible" or export as JPEG.')
    } else if (selected.size === 0 || selected.size > MAX_IMAGE_BYTES) {
      setError('Choose an image smaller than 8 MB.')
    } else restart(selected)
  }

  const picker = (label: string, camera: boolean, style: string) => <label className={`button ${style} file-button`}>
    <input type="file" accept={IMAGE_TYPES.join(',')} capture={camera ? 'environment' : undefined}
      onChange={(event: ChangeEvent<HTMLInputElement>) => { select(event.target.files?.[0]); event.target.value = '' }} />
    {camera && <CameraIcon />}{label}
  </label>

  const patch = (index: number, change: Partial<LineState>) =>
    setLines((current) => current.map((item, position) => position === index ? { ...item, ...change } : item))

  async function searchLine(index: number, query: string, signal: AbortSignal) {
    patch(index, { line: query, matches: null, error: '' })
    try {
      const { books } = await searchCatalog(query, 1, signal)
      const ranked = [...books].sort((a, b) => matchScore(query, b) - matchScore(query, a))
      patch(index, { matches: ranked.slice(0, 4) })
    } catch (caught) {
      if (!signal.aborted) patch(index, { matches: [], error: caught instanceof Error ? caught.message : 'Search failed.' })
    }
  }

  async function findBooks(found: string[]) {
    const signal = work.current.signal
    setLines(found.map((line) => ({ line, matches: null, error: '', skipped: false })))
    setStep(3)
    for (const [index, line] of found.entries()) {
      await searchLine(index, line, signal)
      if (signal.aborted) return
    }
  }

  async function read() {
    if (!file || reading) return
    const signal = work.current.signal
    setReading(true)
    setError('')
    try {
      const result = await (publicSite ? readInBrowser : readOnServer)(file, signal)
      if (signal.aborted) return
      setText(result)
      const found = candidateLines(result)
      if (found.length) void findBooks(found)
    } catch (caught) {
      if (signal.aborted) return
      setError(publicSite ? 'Text could not be read in this browser. The first use needs a connection to download the English reader.'
        : caught instanceof Error ? caught.message : 'Text could not be read.')
    } finally {
      if (!signal.aborted) setReading(false)
    }
  }

  return <main id="scan" className="main-content">
    <PageHeader overline="Shelf Scan" title="Read a shelf"
      description={publicSite ? 'Your photo stays in this browser and is not uploaded or saved.' : 'Your photo is stored on this computer by the Book Hunter server.'}>
      {file && <button type="button" className="button button-secondary" onClick={() => restart(null)}>Start over</button>}
    </PageHeader>

    <ol className="stepper" aria-label="Scan progress">
      {['Photo', 'Read', 'Match'].map((label, index) => <li key={label} className={step > index + 1 ? 'done' : ''} aria-current={step === index + 1 ? 'step' : undefined}>
        <span>{step > index + 1 ? '✓' : index + 1}</span>{label}
      </li>)}
    </ol>

    {step === 1 && <section className="stage" onDragOver={(event) => event.preventDefault()} onDrop={(event: DragEvent) => { event.preventDefault(); select(event.dataTransfer.files[0]) }}>
      <span className="stage-art"><img src={guideArt} alt="" /></span>
      <h2>Choose a shelf photograph</h2>
      <p>Get close, hold the camera straight and avoid glare. Level spines read best.</p>
      <div className="row">{picker('Take photo', true, 'button-light')}{picker('Choose file', false, 'button-outline-light')}</div>
      <small>JPEG, PNG or WebP, up to 8 MB. You can also drag a photo here.</small>
      {error && <p className="stage-error" role="alert">{error}</p>}
    </section>}

    {step === 2 && file && <section className="stage">
      {previewUrl && <div className={`stage-photo ${reading ? 'scanning' : ''}`}><img src={previewUrl} alt="Your shelf photograph" /></div>}
      {reading ? <p role="status">Reading the spines… the first run can take a little longer.</p>
        : text !== null ? <><span className="stage-art"><img src={noTextArt} alt="" /></span><p role="status"><strong>No legible titles found.</strong> Try a closer, sharper photo with less glare.</p></> : null}
      {error && <p className="stage-error" role="alert">{error}</p>}
      {!reading && <div className="row">
        <button type="button" className="button button-light" onClick={() => void read()}>{text !== null || error ? 'Read again' : 'Read this photo'}</button>
        {picker('Replace photo', false, 'button-outline-light')}
      </div>}
    </section>}

    {step === 3 && <>
      <p className="hint">Nothing is saved until you choose it. Check each title and author against your shelf.</p>
      <ul className="stack match-list">
        {lines.map((item, index) => <MatchCard key={index} item={item} library={library} taste={taste}
          onSearch={(query) => void searchLine(index, query, work.current.signal)} onSkip={() => patch(index, { skipped: !item.skipped })} />)}
      </ul>
    </>}

    {text !== null && <>
      <form className="search-bar manual" onSubmit={(event: FormEvent) => {
        event.preventDefault()
        const query = manual.trim()
        if (query.length < 2) return
        setStep(3)
        setManual('')
        setLines((current) => [...current, { line: query, matches: null, error: '', skipped: false }])
        void searchLine(lines.length, query, work.current.signal)
      }}>
        <input type="search" aria-label="Add a title the scan missed" placeholder="Missed a book? Type its title" value={manual} maxLength={120} onChange={(event) => setManual(event.target.value)} />
        <button type="submit" className="button button-secondary" disabled={manual.trim().length < 2}>Search</button>
      </form>
      {text && <details className="raw-text"><summary>Show extracted text</summary><pre>{text}</pre></details>}
    </>}
  </main>
}
