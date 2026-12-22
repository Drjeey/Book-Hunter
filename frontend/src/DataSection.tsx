import { useState, type ChangeEvent } from 'react'
import { createBackup, parseBackup, restoreBackup } from './backup'
import { publicSite } from './deployment'

export default function DataSection() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function run(task: () => Promise<string>) {
    setBusy(true)
    setMessage('')
    setError('')
    try { setMessage(await task()) }
    catch (caught) { setError(caught instanceof Error ? caught.message : 'That did not work. Please try again.') }
    finally { setBusy(false) }
  }

  const download = () => run(async () => {
    const backup = await createBackup()
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `book-hunter-backup-${backup.exportedAt.slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    return `Backup of ${backup.library.length} books created.`
  })

  const restore = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) void run(async () => {
      if (file.size > 5 * 1024 * 1024) throw new Error('That file is too large to be a Book Hunter backup.')
      const { added, skipped } = await restoreBackup(parseBackup(await file.text()))
      return `${added} ${added === 1 ? 'book' : 'books'} restored.${skipped ? ` ${skipped} items could not be restored.` : ''}`
    })
  }

  return <section className="card stack" aria-labelledby="data-title">
    <h2 id="data-title">Your data</h2>
    <p>{publicSite ? 'Your library, taste and store visits are stored in this browser on this device. They are not uploaded or synced, and clearing site data deletes them.'
      : 'Your library, taste and store visits are stored in PostgreSQL on this computer. Your name and photo stay in this browser.'}</p>
    <p className="hint">A backup holds your books, ratings, notes, taste, visits and name (not your photo). Restoring adds what is missing and never overwrites a saved book.</p>
    <div className="row">
      <button type="button" className="button button-secondary" disabled={busy} onClick={() => void download()}>Download backup</button>
      <label className="button button-secondary file-button"><input type="file" accept="application/json,.json" disabled={busy} onChange={restore} />Restore from a file</label>
    </div>
    {busy && <p role="status">Working…</p>}
    {message && <p className="success-text" role="status">{message}</p>}
    {error && <p className="error-text" role="alert">{error}</p>}
  </section>
}
