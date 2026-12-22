// Deterministic recommendations from the saved reading taste and the owner's own ratings.
// Nothing here guesses pace or writing style: the catalog has no data for them.

export type TasteInput = { favoriteGenres: string[]; favoriteThemes: string[]; avoidTraits: string[] }
export type OwnedBook = { sourceBookId: string; title: string; authors: string[]; rating: number | null }
export type Candidate = { id: string; title: string; authors: string[]; subjects?: string[]; editionCount?: number | null }
export type Suggestion<T> = { book: T; score: number; matches: string[]; cautions: string[] }

const genreWords: Record<string, string[]> = {
  Mystery: ['mystery', 'detective'], Thriller: ['thriller', 'suspense'], Fantasy: ['fantasy'],
  'Science fiction': ['science fiction'], 'Literary fiction': ['literary fiction', 'fiction, literary'],
  Romance: ['romance', 'love stories'], 'Historical fiction': ['historical fiction', 'fiction, historical'],
  Horror: ['horror'], Biography: ['biography'], Nonfiction: ['nonfiction', 'non-fiction'],
}
const themeWords: Record<string, string[]> = {
  Identity: ['identity'], Family: ['family', 'families'], Power: ['power', 'politic'], Survival: ['survival'],
  Justice: ['justice'], Love: ['love'], Grief: ['grief', 'bereavement'], Discovery: ['discover', 'exploration', 'voyages'],
}
// Only traits that catalog subjects can actually hint at.
export const detectableAvoids: Record<string, string[]> = {
  'Graphic violence': ['violence', 'gore', 'torture'],
  'Explicit content': ['erotic'],
  'Heavy romance': ['romance', 'love stories'],
}

const mentions = (subjects: string[], words: string[]) => subjects.some((subject) => words.some((word) => subject.includes(word)))

export function fitFor(book: Candidate, taste: TasteInput) {
  const subjects = (book.subjects ?? []).map((subject) => subject.toLowerCase())
  const genres = taste.favoriteGenres.filter((genre) => mentions(subjects, genreWords[genre] ?? []))
  const themes = taste.favoriteThemes.filter((theme) => mentions(subjects, themeWords[theme] ?? []))
  const cautions = taste.avoidTraits.filter((trait) => mentions(subjects, detectableAvoids[trait] ?? []))
  return { genres, themes, matches: [...genres, ...themes], cautions }
}

export function lovedAuthors(library: OwnedBook[]) {
  const loved = [...library].filter((book) => (book.rating ?? 0) >= 4).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
  return [...new Set(loved.map((book) => book.authors[0]).filter(Boolean))].slice(0, 2)
}

export function suggestionQueries(taste: TasteInput, library: OwnedBook[]) {
  const quote = (value: string) => value.replaceAll('"', '').slice(0, 80)
  const genres = taste.favoriteGenres.slice(0, 3).map((genre) => `subject:"${genre.toLowerCase()}"`)
  const themes = taste.favoriteThemes.slice(0, genres.length ? 1 : 3).map((theme) => `subject:"${theme.toLowerCase()}" subject:"fiction"`)
  return [...genres, ...themes, ...lovedAuthors(library).map((author) => `author:"${quote(author)}"`)]
}

export const bookKey = (title: string, author = '') =>
  `${title}|${author}`.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}|]+/gu, '')

export function rankSuggestions<T extends Candidate>(candidates: T[], taste: TasteInput, library: OwnedBook[], limit = 12): Suggestion<T>[] {
  const ownedIds = new Set(library.map((book) => book.sourceBookId))
  const seen = new Set(library.map((book) => bookKey(book.title, book.authors[0])))
  const authors = lovedAuthors(library)
  const ranked: Suggestion<T>[] = []
  for (const book of candidates) {
    const key = bookKey(book.title, book.authors[0])
    if (ownedIds.has(book.id) || seen.has(key)) continue
    seen.add(key)
    const fit = fitFor(book, taste)
    const author = authors.find((name) => book.authors.includes(name))
    const popularity = Math.min(Math.log10((book.editionCount ?? 0) + 1), 3)
    const score = fit.genres.length * 3 + fit.themes.length * 2 + (author ? 4 : 0) - fit.cautions.length * 5 + popularity
    const matches = author ? [`You rated ${author} highly`, ...fit.matches] : fit.matches
    if (matches.length && score > 0) ranked.push({ book, score, matches, cautions: fit.cautions })
  }
  // Two books per author at most, so one prolific writer cannot fill the list.
  const perAuthor = new Map<string, number>()
  return ranked.sort((a, b) => b.score - a.score || a.book.title.localeCompare(b.book.title)).filter(({ book }) => {
    const author = book.authors[0] ?? book.id
    const count = perAuthor.get(author) ?? 0
    perAuthor.set(author, count + 1)
    return count < 2
  }).slice(0, limit)
}
