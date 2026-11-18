import { useEffect, useRef, useState } from 'react'
import OcrBookMatcher from './OcrBookMatcher'

type OcrPhase = 'idle' | 'reading' | 'failed' | 'empty' | 'succeeded'

async function readInBrowser(file: File, signal: AbortSignal) {
  const { createWorker } = await import('tesseract.js')
  if (signal.aborted) return null
  const worker = await createWorker('eng')
  const stop = () => { void worker.terminate().catch(() => {}) }
  signal.addEventListener('abort', stop, { once: true })
  try {
    if (signal.aborted) return null
    const result = await worker.recognize(file)
    return result.data.text.trim()
  } finally {
    signal.removeEventListener('abort', stop)
    await worker.terminate().catch(() => {})
  }
}

export default function OcrReview({ imageId, imageFile }: { imageId: string; imageFile?: File | null }) {
  const [phase, setPhase] = useState<OcrPhase>('idle')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const request = useRef<AbortController | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  async function readText() {
    if (phase === 'reading') return
    const controller = new AbortController()
    request.current = controller
    setPhase('reading')
    setError('')
    setCopyMessage('')
    try {
      if (imageFile) {
        const result = await readInBrowser(imageFile, controller.signal)
        if (controller.signal.aborted || result === null) return
        setText(result)
        setPhase(result ? 'succeeded' : 'empty')
        return
      }
      const response = await fetch(`/api/v1/shelf-images/${encodeURIComponent(imageId)}/ocr`, {
        method: 'POST',
        signal: controller.signal,
      })
      const isJson = response.headers.get('content-type')?.includes('application/json')
      const payload = isJson ? await response.json() as { imageId?: string; text?: string; error?: string } : null
      if (!response.ok || typeof payload?.text !== 'string' || payload.imageId !== imageId) {
        throw new Error(payload?.error || 'Text could not be read. Check that the local Book Hunter backend is running, then retry.')
      }
      setText(payload.text)
      setPhase(payload.text.trim() ? 'succeeded' : 'empty')
    } catch (caught) {
      if (controller.signal.aborted) return
      setError(imageFile
        ? 'Text could not be read in this browser. Check your connection for the first-use language download, then retry with a clearer image.'
        : caught instanceof Error ? caught.message : 'Text could not be read. Please retry.')
      setPhase('failed')
    } finally {
      if (request.current === controller) request.current = null
    }
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text)
      setCopyMessage('Raw text copied.')
    } catch {
      setCopyMessage('Could not copy automatically. Select the text below to copy it.')
    }
  }

  return (
    <section className="ocr-review" aria-labelledby="ocr-review-heading" aria-busy={phase === 'reading'}>
      <p className="scan-card-label">{imageFile ? 'Browser character reading' : 'Local character reading'}</p>
      <h3 id="ocr-review-heading">OCR Text Review</h3>
      <p className="ocr-intro">Read the visible letters in your {imageFile ? 'selected' : 'stored'} photo, then review the raw result.</p>

      {phase === 'idle' && <button className="button button-primary ocr-primary-action" type="button" onClick={readText}>Read text from image</button>}

      {phase === 'reading' && (
        <div className="ocr-reading" role="status">
          <span className="ocr-progress-track" aria-hidden="true"><span /></span>
          <p>Reading text from your image… The English text reader may take a moment to start the first time.</p>
        </div>
      )}

      {phase === 'failed' && (
        <div className="ocr-feedback ocr-feedback-error">
          <p role="alert">{error}</p>
          <button className="button button-primary" type="button" onClick={readText}>Retry reading</button>
        </div>
      )}

      {phase === 'empty' && (
        <div className="ocr-feedback">
          <p role="status"><strong>No legible text detected.</strong> Glare, small lettering, or rotated spines may make reading difficult. Try again or upload a clearer photo.</p>
          <button className="button button-primary" type="button" onClick={readText}>Retry reading</button>
        </div>
      )}

      {phase === 'succeeded' && (
        <div className="ocr-result">
          <p className="ocr-result-label" role="status">Raw text extracted</p>
          <pre className="ocr-raw-text" tabIndex={0} aria-label="Raw text extracted from your shelf image">{text}</pre>
          <div className="ocr-actions">
            <button className="button button-secondary" type="button" onClick={copyText}>Copy raw text</button>
            <button className="button button-secondary" type="button" onClick={readText}>Re-run OCR</button>
          </div>
          {copyMessage && <p className="ocr-copy-message" role="status">{copyMessage}</p>}
          <OcrBookMatcher key={text} rawText={text} />
        </div>
      )}

      <p className="ocr-caution">OCR may misread narrow or rotated book spines. Check catalog matches before adding a book to My Library.</p>
    </section>
  )
}
