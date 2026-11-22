import { useEffect, useState, type ReactNode } from 'react'
import './BookHunt.css'
import './Marginalia.css'
import FirstRun from './FirstRun'
import BookSearch from './BookSearch'
import BookLibrary from './BookLibrary'
import HomePage from './HomePage'
import ProfilePage from './ProfilePage'
import ShelfScan from './ShelfScan'
import { publicSite } from './deployment'
import { listLibraryBooks } from './libraryClient'
import { loadReaderProfile, type ReaderProfile } from './profileStorage'

type Page = 'home' | 'discover' | 'scan' | 'library' | 'profile'

function readPage(): Page {
  const page = window.location.hash.slice(1)
  return page === 'discover' || page === 'scan' || page === 'library' || page === 'profile' ? page : 'home'
}

function Icon({ name }: { name: Page }) {
  const paths: Record<Page, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-7h6v7" /></>,
    discover: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5M11 8v6M8 11h6" /></>,
    scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M7 10h10M7 14h10" /></>,
    library: <><path d="M4 5h5v15H4zM10 4h5v16h-5zM16 7h4v13h-4z" /><path d="M6 8h1M12 8h1M18 11h1" /></>,
    profile: <><circle cx="12" cy="8" r="3.5" /><path d="M4.8 20c.7-3.5 3.2-5.5 7.2-5.5s6.5 2 7.2 5.5" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function BookHuntMark() {
  return <svg aria-hidden="true" className="brand-mark" viewBox="0 0 48 48" fill="none">
    <path d="M7 11.5c6.4-2.1 12.1-.9 17 3.2v25c-4.9-4.1-10.6-5.3-17-3.2v-25Z" />
    <path d="M41 11.5c-6.4-2.1-12.1-.9-17 3.2v25c4.9-4.1 10.6-5.3 17-3.2v-25Z" />
    <circle cx="34" cy="16" r="7.2" /><path d="m39.2 21.2 5.3 5.3" />
  </svg>
}

const pages: { page: Page; desktopLabel: string; mobileLabel: string }[] = [
  { page: 'home', desktopLabel: 'Home', mobileLabel: 'Home' },
  { page: 'discover', desktopLabel: 'Discover', mobileLabel: 'Discover' },
  { page: 'scan', desktopLabel: 'Shelf Scan', mobileLabel: 'Scan' },
  { page: 'library', desktopLabel: 'My Library', mobileLabel: 'Library' },
  { page: 'profile', desktopLabel: 'Profile', mobileLabel: 'Me' },
]

function Navigation({ activePage, mobile = false, bookCount }: { activePage: Page; mobile?: boolean; bookCount: number | null }) {
  return <nav aria-label={mobile ? 'Mobile navigation' : 'Primary navigation'} className={mobile ? 'mobile-navigation' : 'desktop-navigation'}>
    {pages.map(({ page, desktopLabel, mobileLabel }) => <a key={page}
      className={`navigation-link ${activePage === page ? 'navigation-link-active' : ''} ${page === 'scan' ? 'navigation-link-scan' : ''}`}
      href={`#${page}`} aria-label={desktopLabel} title={desktopLabel}
      aria-current={activePage === page ? 'page' : undefined}>
      <Icon name={page} />
      <span className="desktop-nav-label">{desktopLabel}</span>
      <span className="mobile-nav-label">{mobileLabel}</span>
      {!mobile && page === 'library' && bookCount !== null && <span className="navigation-count">{bookCount}</span>}
    </a>)}
  </nav>
}

function Avatar({ profile, url }: { profile: ReaderProfile; url: string | null }) {
  return <span className="shell-avatar">{url ? <img src={url} alt="" /> : profile.displayName.trim().charAt(0).toLocaleUpperCase() || 'R'}</span>
}

export default function App() {
  const [activePage, setActivePage] = useState<Page>(readPage)
  const [profile, setProfile] = useState<ReaderProfile>({ displayName: '', avatar: null })
  const [profileReady, setProfileReady] = useState(false)
  const [profileError, setProfileError] = useState(false)
  const [showFirstRun, setShowFirstRun] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [bookCount, setBookCount] = useState<number | null>(null)
  const [storageOpen, setStorageOpen] = useState(false)

  useEffect(() => {
    const syncPage = () => { setActivePage(readPage()); setStorageOpen(false) }
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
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
    let active = true
    const refresh = () => { void listLibraryBooks().then((books) => { if (active) setBookCount(books.length) }).catch(() => { if (active) setBookCount(null) }) }
    refresh()
    window.addEventListener('bookhunt:library-updated', refresh)
    return () => { active = false; window.removeEventListener('bookhunt:library-updated', refresh) }
  }, [])

  useEffect(() => {
    if (!storageOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setStorageOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [storageOpen])

  if (!profileReady) return <main className="first-run-loading" role="status">Opening Book Hunter…</main>
  if (profileError) return <main className="first-run-loading"><p>Your reader profile could not be opened.</p><button type="button" onClick={() => window.location.reload()}>Try again</button></main>
  if (showFirstRun) return <FirstRun onComplete={(destination) => { setShowFirstRun(false); window.location.hash = destination; void loadReaderProfile().then(setProfile).catch(() => {}) }} />

  return <div className="app-shell">
    <aside className="site-sidebar" aria-label="Book Hunter sidebar">
      <div className="sidebar-top"><a className="brand" href="#home" aria-label="Book Hunter home"><BookHuntMark /><span className="brand-name">Book Hunter</span></a><Navigation activePage={activePage} bookCount={bookCount} /></div>
      <div className="sidebar-bottom">
        <div className="storage-control">
          {storageOpen && <div className="storage-popover" id="storage-popover">
            <button className="storage-close" type="button" aria-label="Close storage information" onClick={() => setStorageOpen(false)}>×</button>
            <strong>Where your books are saved</strong>
            <p>{publicSite ? 'Your library and reading taste are stored in this browser on this device. They are not uploaded or synced.' : 'Your library and reading taste are stored in PostgreSQL on this computer. Your display name and avatar stay in this browser.'}</p>
          </div>}
          <button className="storage-pill" type="button" aria-expanded={storageOpen} aria-controls={storageOpen ? 'storage-popover' : undefined} onClick={() => setStorageOpen(!storageOpen)}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>{publicSite ? 'Saved on this device' : 'Saved on this computer'}</button>
        </div>
        <a className="shell-profile-chip" href="#profile" aria-label="Open reader profile"><Avatar profile={profile} url={avatarUrl} /><span className="shell-profile-copy"><strong>{profile.displayName.trim() || 'Reader'}</strong><small>Reader profile</small></span></a>
      </div>
    </aside>
    <div className="site-workspace">
      <header className="mobile-topbar"><a href="#home" aria-label="Book Hunter home"><BookHuntMark /></a><span className="mobile-current-page">{pages.find((item) => item.page === activePage)?.desktopLabel}</span><a href="#profile" aria-label="Open reader profile"><Avatar profile={profile} url={avatarUrl} /></a></header>
      {activePage === 'home' ? <HomePage profileName={profile.displayName} />
        : activePage === 'profile' ? <ProfilePage />
        : activePage === 'library' ? <BookLibrary />
        : activePage === 'scan' ? <ShelfScan />
        : <main id="discover" className="main-content"><div className="page-intro"><p className="eyebrow">Discover · Your next read</p><h1>Find books to read and track</h1><p className="page-description">Find a book by title or author and build a collection that reflects your taste.</p></div><BookSearch /></main>}
    </div>
    <Navigation activePage={activePage} mobile bookCount={bookCount} />
  </div>
}
