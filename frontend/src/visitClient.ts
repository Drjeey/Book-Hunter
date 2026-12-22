import { publicSite } from './deployment'
import type { Priority } from './logic/budget'

export type VisitItem = {
  id: string
  sourceBookId: string
  title: string
  authors: string[]
  firstPublishedYear: number | null
  coverUrl: string | null
  isbn: string | null
  priceCents: number | null
  priority: Priority
  bought: boolean
}
export type StoreVisit = {
  id: string
  storeName: string
  budgetCents: number | null
  currency: string
  startedAt: string
  endedAt: string | null
  items: VisitItem[]
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('book-hunter-browser-visits', 1)
    request.onupgradeneeded = () => { request.result.createObjectStore('visits', { keyPath: 'id' }) }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Visit storage could not be opened.'))
  })
}

async function inStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openDatabase()
  return new Promise((resolve, reject) => {
    const transaction = database.transaction('visits', mode)
    const request = run(transaction.objectStore('visits'))
    transaction.oncomplete = () => { database.close(); resolve(request.result) }
    transaction.onabort = () => { database.close(); reject(transaction.error ?? new Error('The visit could not be saved.')) }
  })
}

async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const unavailable = 'Store visits are unavailable. Check that the Book Hunter server is running and up to date.'
  const response = await fetch(url, options).catch(() => { throw new Error(unavailable) })
  const payload = await response.json().catch(() => null) as (T & { error?: string }) | null
  if (!response.ok || !payload) throw new Error(payload?.error ?? unavailable)
  return payload
}

export async function listVisits(): Promise<StoreVisit[]> {
  if (!publicSite) return (await api<{ visits: StoreVisit[] }>('/api/v1/visits')).visits
  const visits = await inStore<StoreVisit[]>('readonly', (store) => store.getAll())
  return visits.sort((a, b) => b.startedAt.localeCompare(a.startedAt))
}

export async function saveVisit(visit: StoreVisit): Promise<void> {
  if (!publicSite) {
    await api(`/api/v1/visits/${visit.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(visit) })
    return
  }
  await inStore('readwrite', (store) => store.put(visit))
}

export async function deleteVisit(id: string): Promise<void> {
  if (!publicSite) { await api(`/api/v1/visits/${id}`, { method: 'DELETE' }); return }
  await inStore('readwrite', (store) => store.delete(id))
}
