// Turns raw OCR text into candidate spine lines, and says how well a catalog record fits a line.

export function candidateLines(text: string, limit = 8) {
  const seen = new Set<string>()
  const lines: string[] = []
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/[^\p{L}\p{N}'’&:,.\- ]+/gu, ' ').replace(/\s+/g, ' ').replace(/^[\s\-.,:&'’]+|[\s\-.,:&'’]+$/g, '')
    const letters = line.match(/\p{L}/gu)?.length ?? 0
    const hasWord = /\p{L}{3}/u.test(line)
    if (line.length < 3 || line.length > 120 || !hasWord || letters / line.replace(/ /g, '').length < 0.6) continue
    const key = line.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    lines.push(line)
    if (lines.length === limit) break
  }
  return lines
}

const tokens = (value: string) => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
  .split(/[^\p{L}\p{N}]+/u).filter((token) => token.length > 1 && !['the', 'of', 'and', 'an'].includes(token))

// OCR often gets one letter wrong, so longer words may differ by a single edit.
function sameWord(a: string, b: string) {
  if (a === b) return true
  if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false
  let start = 0
  while (start < a.length && a[start] === b[start]) start++
  let end = 0
  while (end < a.length - start && end < b.length - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++
  return Math.max(a.length, b.length) - start - end <= 1
}

const coverage = (words: string[], inside: string[]) =>
  words.length ? words.filter((word) => inside.some((other) => sameWord(word, other))).length / words.length : 0

export function matchScore(line: string, book: { title: string; authors: string[] }) {
  const read = tokens(line)
  const title = tokens(book.title)
  return 0.6 * coverage(title, read) + 0.4 * coverage(read, [...title, ...tokens(book.authors.join(' '))])
}

export const matchLabel = (score: number) => score >= 0.75 ? 'Likely match' : score >= 0.45 ? 'Possible match' : 'Uncertain'
