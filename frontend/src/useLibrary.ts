import { useCallback, useEffect, useState } from 'react'
import { listLibraryBooks, type LibraryBook } from './libraryClient'

let lastBooks: LibraryBook[] | null = null

/** The saved books, refreshed whenever any part of the app changes the library. */
export function useLibrary() {
  // Start from the last list read, so a change of screen does not flash a placeholder.
  const [books, setBooks] = useState<LibraryBook[]>(lastBooks ?? [])
  const [loading, setLoading] = useState(lastBooks === null)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    try {
      lastBooks = await listLibraryBooks()
      setBooks(lastBooks)
      setError('')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your library could not be loaded.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void reload()
    window.addEventListener('bookhunt:library-updated', reload)
    return () => window.removeEventListener('bookhunt:library-updated', reload)
  }, [reload])

  const retry = useCallback(() => { setLoading(true); setError(''); void reload() }, [reload])
  return { books, setBooks, loading, error, retry }
}
