import { useEffect, useRef, useState, type ReactNode } from 'react'
import './base.css'
import './Marginalia.css'
import './features.css'
import FirstRun from './FirstRun'
import BookPage from './pages/BookPage'
import DiscoverPage from './pages/DiscoverPage'
import HomePage from './pages/HomePage'
import LibraryPage from './pages/LibraryPage'
import ProfilePage from './pages/ProfilePage'
import ScanPage from './pages/ScanPage'
import StorePage from './pages/StorePage'
import { publicSite } from './deployment'
import { BookHuntMark, LockIcon } from './icons'
import { loadReaderProfile, type ReaderProfile } from './profileStorage'
import { Toaster } from './ui'
import { useLibrary } from './useLibrary'

type Page = 'home' | 'discover' | 'scan' | 'library' | 'store' | 'profile'
type Route = { page: Page; detail: string; isBook: boolean }

function readRoute(): Route {
  const [first, detail = ''] = window.location.hash.slice(1).split('/')
  if (first === 'book') return { page: 'library', detail, isBook: true }
  const page = ['discover', 'scan', 'library', 'store', 'profile'].includes(first) ? first as Page : 'home'
  return { page, detail, isBook: false }
}

function Icon({ name }: { name: Page }) {
  const paths: Record<Page, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-7h6v7" /></>,
    discover: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5M11 8v6M8 11h6" /></>,
    scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M7 10h10M7 14h10" /></>,
    library: <><path d="M4 5h5v15H4zM10 4h5v16h-5zM16 7h4v13h-4z" /><path d="M6 8h1M12 8h1M18 11h1" /></>,
    store: <><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>,
    profile: <><circle cx="12" cy="8" r="3.5" /><path d="M4.8 20c.7-3.5 3.2-5.5 7.2-5.5s6.5 2 7.2 5.5" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const pages: { page: Page; label: string; mobileLabel: string }[] = [
  { page: 'home', label: 'Home', mobileLabel: 'Home' },
  { page: 'discover', label: 'Discover', mobileLabel: 'Discover' },
  { page: 'scan', label: 'Shelf Scan', mobileLabel: 'Scan' },
  { page: 'library', label: 'My Library', mobileLabel: 'Library' },
  { page: 'store', label: 'Store Visit', mobileLabel: 'Store' },
  { page: 'profile', label: 'Profile', mobileLabel: 'Me' },
]

function Navigation({ activePage, mobile = false, bookCount }: { activePage: Page; mobile?: boolean; bookCount: number | null }) {
  // On phones the profile is reached from the avatar in the top bar.
  const items = mobile ? pages.filter((item) => item.page !== 'profile') : pages
  return <nav aria-label={mobile ? 'Mobile navigation' : 'Primary navigation'} className={mobile ? 'mobile-navigation' : 'desktop-navigation'}>
    {items.map(({ page, label, mobileLabel }) => <a key={page}
      className={`navigation-link ${activePage === page ? 'navigation-link-active' : ''} ${page === 'scan' ? 'navigation-link-scan' : ''}`}
      href={`#${page}`} aria-label={label} title={label} aria-current={activePage === page ? 'page' : undefined}>
      <Icon name={page} />
      <span className="desktop-nav-label">{label}</span>
      <span className="mobile-nav-label">{mobileLabel}</span>
      {!mobile && page === 'library' && bookCount !== null && <span className="navigation-count">{bookCount}</span>}
    </a>)}
  </nav>
}

function Avatar({ profile, url }: { profile: ReaderProfile; url: string | null }) {
  return <span className="shell-avatar">{url ? <img src={url} alt="" /> : profile.displayName.trim().charAt(0).toLocaleUpperCase() || 'R'}</span>
}

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute)
  const [profile, setProfile] = useState<ReaderProfile>({ displayName: '', avatar: null })
  const [profileReady, setProfileReady] = useState(false)
  const [profileError, setProfileError] = useState(false)
  const [showFirstRun, setShowFirstRun] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [storageOpen, setStorageOpen] = useState(false)
  const [bookstoreMode, setBookstoreMode] = useState(false)
  const [online, setOnline] = useState(navigator.onLine)
  const library = useLibrary()
  const bookCount = library.loading || library.error ? null : library.books.length

  useEffect(() => {
    const syncRoute = () => { setRoute(readRoute()); setStorageOpen(false); window.scrollTo(0, 0) }
    const syncOnline = () => setOnline(navigator.onLine)
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('online', syncOnline)
    window.addEventListener('offline', syncOnline)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('online', syncOnline)
      window.removeEventListener('offline', syncOnline)
    }
  }, [])

  useEffect(() => {
    let active = true
    let firstLoad = true
    const refresh = () => { void loadReaderProfile().then((value) => { if (active) { setProfile(value); if (firstLoad) setShowFirstRun(!value.displayName.trim()); firstLoad = false; setProfileReady(true); setProfileError(false) } }).catch(() => { if (active) { setProfileReady(true); setProfileError(true) } }) }
    refresh()
    window.addEventListener('bookhunt:profile-updated', refresh)
    return () => { active = false; window.removeEventListener('bookhunt:profile-updated', refresh) }
  }, [])

  useEffect(() => {
    if (!profile.avatar) { setAvatarUrl(null); return }
    const url = URL.createObjectURL(profile.avatar)
    setAvatarUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [profile.avatar])

  useEffect(() => {
    if (!storageOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setStorageOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [storageOpen])

  const pageKey = route.isBook ? `book/${route.detail}` : route.page
  const title = route.isBook ? library.books.find((book) => book.id === route.detail)?.title ?? 'Book' : pages.find((item) => item.page === route.page)?.label

  useEffect(() => { document.title = `${title} · Book Hunter` }, [title])

  // On a change of page, move keyboard and screen-reader users to the new content.
  const content = useRef<HTMLDivElement>(null)
  const shownPage = useRef(pageKey)
  useEffect(() => {
    if (shownPage.current === pageKey) return
    shownPage.current = pageKey
    content.current?.focus({ preventScroll: true })
  }, [pageKey])

  if (!profileReady) return <main className="first-run-loading" role="status">Opening Book Hunter…</main>
  if (profileError) return <main className="first-run-loading"><p>Your reader profile could not be opened.</p><button type="button" onClick={() => window.location.reload()}>Try again</button></main>
  if (showFirstRun) return <FirstRun onComplete={(destination) => { setShowFirstRun(false); window.location.hash = destination; void loadReaderProfile().then(setProfile).catch(() => {}) }} />

  return <div className={`app-shell ${bookstoreMode ? 'bookstore-mode' : ''}`}>
    <button type="button" className="skip-link" onClick={() => content.current?.focus()}>Skip to content</button>
    <aside className="site-sidebar" aria-label="Book Hunter sidebar">
      <div className="sidebar-top"><a className="brand" href="#home" aria-label="Book Hunter home"><BookHuntMark /><span className="brand-name">Book Hunter</span></a><Navigation activePage={route.page} bookCount={bookCount} /></div>
      <div className="sidebar-bottom">
        <div className="storage-control">
          {storageOpen && <div className="storage-popover" id="storage-popover">
            <button className="storage-close" type="button" aria-label="Close storage information" onClick={() => setStorageOpen(false)}>×</button>
            <strong>Where your books are saved</strong>
            <p>{publicSite ? 'Your library, reading taste and store visits are stored in this browser on this device. They are not uploaded or synced.' : 'Your library, reading taste and store visits are stored in PostgreSQL on this computer. Your display name and avatar stay in this browser.'}</p>
          </div>}
          <button className="storage-pill" type="button" aria-expanded={storageOpen} aria-controls={storageOpen ? 'storage-popover' : undefined} onClick={() => setStorageOpen(!storageOpen)}><LockIcon />{publicSite ? 'Saved on this device' : 'Saved on this computer'}</button>
        </div>
        <a className="shell-profile-chip" href="#profile" aria-label="Open reader profile"><Avatar profile={profile} url={avatarUrl} /><span className="shell-profile-copy"><strong>{profile.displayName.trim() || 'Reader'}</strong><small>Reader profile</small></span></a>
      </div>
    </aside>
    <div className="site-workspace" id="content" ref={content} tabIndex={-1}>
      <header className="mobile-topbar"><a href="#home" aria-label="Book Hunter home"><BookHuntMark /></a><span className="mobile-current-page">{title}</span><a href="#profile" aria-label="Open reader profile"><Avatar profile={profile} url={avatarUrl} /></a></header>
      {!online && <p className="offline-banner" role="status">You're offline. Catalog search needs a connection.</p>}
      {route.isBook ? <BookPage key={route.detail} id={route.detail} />
        : route.page === 'discover' ? <DiscoverPage />
        : route.page === 'scan' ? <ScanPage />
        : route.page === 'library' ? <LibraryPage />
        : route.page === 'store' ? <StorePage focus={bookstoreMode} onFocus={setBookstoreMode} />
        : route.page === 'profile' ? <ProfilePage tab={route.detail === 'taste' ? 'taste' : 'profile'} />
        : <HomePage profileName={profile.displayName} />}
    </div>
    <Navigation activePage={route.page} mobile bookCount={bookCount} />
    <Toaster />
  </div>
}
