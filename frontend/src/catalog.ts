export type CatalogResult = {
  id: string
  title: string
  authors: string[]
  firstPublishedYear: number | null
  coverUrl: string | null
  isbn: string | null
  editionCount: number | null
  subjects?: string[]
  sourceUrl: string
}
export type CatalogPage = { query: string; page: number; pageSize: number; total: number; books: CatalogResult[] }

export async function searchCatalog(query: string, page = 1, signal?: AbortSignal): Promise<CatalogPage> {
  const params = new URLSearchParams({ query, page: String(page) })
  let response: Response
  try {
    response = await fetch(`/api/v1/books?${params}`, { signal })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new Error('The book catalog could not be reached. Check your connection and try again.')
  }
  const payload = await response.json().catch(() => null) as (CatalogPage & { error?: string }) | null
  if (!response.ok || !payload || !Array.isArray(payload.books)) {
    throw new Error(payload?.error ?? 'Catalog search could not be completed. Please try again.')
  }
  return payload
}
