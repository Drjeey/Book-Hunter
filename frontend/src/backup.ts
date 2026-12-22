import { addLibraryBook, LibraryClientError, listLibraryBooks, updateBookReflection, updateBookStatus, type LibraryBook } from './libraryClient'
import { loadReaderProfile, saveReaderProfile } from './profileStorage'
import { loadTasteProfile, saveTasteProfile, type TasteProfileValue } from './tasteClient'
import { listVisits, saveVisit, type StoreVisit } from './visitClient'

type Backup = { app: 'book-hunter'; version: 1; exportedAt: string; displayName: string; taste: TasteProfileValue; library: LibraryBook[]; visits: StoreVisit[] }

export async function createBackup(): Promise<Backup> {
  const [profile, taste, library, visits] = await Promise.all([loadReaderProfile(), loadTasteProfile(), listLibraryBooks(), listVisits()])
  return { app: 'book-hunter', version: 1, exportedAt: new Date().toISOString(), displayName: profile.displayName, taste: taste.profile, library, visits }
}

export function parseBackup(text: string): Backup {
  let data: Partial<Backup> | null = null
  try { data = JSON.parse(text) as Partial<Backup> } catch { /* handled below */ }
  if (data?.app !== 'book-hunter' || data.version !== 1 || !Array.isArray(data.library) || !Array.isArray(data.visits) || !data.taste) {
    throw new Error('That file is not a Book Hunter backup.')
  }
  return data as Backup
}

/** Adds what is missing. Books already on the shelf keep their current status, rating and note. */
export async function restoreBackup(backup: Backup) {
  let added = 0
  let skipped = 0
  // Oldest first, so "recently added" keeps its order.
  for (const book of [...backup.library].sort((a, b) => String(a.addedAt).localeCompare(String(b.addedAt)))) {
    try {
      const coverUrl = typeof book.coverUrl === 'string' && book.coverUrl.startsWith('https://covers.openlibrary.org/') ? book.coverUrl : null
      await addLibraryBook({ id: book.sourceBookId, title: book.title, authors: book.authors, firstPublishedYear: book.firstPublishedYear, coverUrl, isbn: book.isbn })
      const saved = (await listLibraryBooks()).find((item) => item.sourceBookId === book.sourceBookId)
      if (saved) {
        if (book.status !== 'want_to_read') await updateBookStatus(saved.id, book.status)
        if (book.rating || book.note) await updateBookReflection(saved.id, book.rating ?? null, book.note ?? '')
      }
      added++
    } catch (error) {
      if (!(error instanceof LibraryClientError && error.status === 409)) skipped++
    }
  }
  const existing = new Set((await listVisits()).map((visit) => visit.id))
  for (const visit of backup.visits) {
    if (!existing.has(visit.id)) await saveVisit(visit).catch(() => { skipped++ })
  }
  const taste = (await loadTasteProfile()).profile
  if (!taste.updatedAt) await saveTasteProfile(backup.taste).catch(() => { skipped++ })
  const profile = await loadReaderProfile()
  if (!profile.displayName && backup.displayName) await saveReaderProfile({ ...profile, displayName: String(backup.displayName).slice(0, 60) })
  window.dispatchEvent(new Event('bookhunt:library-updated'))
  window.dispatchEvent(new Event('bookhunt:profile-updated'))
  return { added, skipped }
}
