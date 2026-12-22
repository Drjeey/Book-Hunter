import { cancelRemoval, scheduleRemoval, updateBookStatus, type LibraryBook, type ReadingStatus } from './libraryClient'
import { showToast } from './toast'
import { statusLabels } from './ui'

const announce = () => window.dispatchEvent(new Event('bookhunt:library-updated'))
const message = (error: unknown, fallback: string) => error instanceof Error ? error.message : fallback

export async function changeStatus(book: LibraryBook, status: ReadingStatus, undoable = true) {
  try {
    await updateBookStatus(book.id, status)
    announce()
    showToast(`${book.title} moved to ${statusLabels[status]}`, undoable
      ? { actionLabel: 'Undo', onAction: () => void changeStatus({ ...book, status }, book.status, false) }
      : {})
  } catch (error) {
    showToast(message(error, 'The reading status could not be changed.'))
  }
}

export function removeWithUndo(book: LibraryBook) {
  scheduleRemoval(book, 6000, (error) => showToast(message(error, 'The book could not be removed.')))
  showToast(`Removed “${book.title}”`, { actionLabel: 'Undo', onAction: () => cancelRemoval(book.id), duration: 5500 })
}
