import { useCallback, useEffect, useState } from 'react'
import { listLibraryBooks, type LibraryBook } from './libraryClient'

/** The saved books, refreshed whenever any part of the app changes the library. */
export function useLibrary() {
  const [books, setBooks] = useState<LibraryBook[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    try {
      setBooks(await listLibraryBooks())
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
