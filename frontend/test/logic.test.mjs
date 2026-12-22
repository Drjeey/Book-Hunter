import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parsePrice, pickWithinBudget, totals } from '../src/logic/budget.ts'
import { candidateLines, matchLabel, matchScore } from '../src/logic/match.ts'
import { fitFor, rankSuggestions, suggestionQueries } from '../src/logic/recommend.ts'

const item = (id, priceCents, priority = 'want') => ({ id, priceCents, priority })

test('budget totals count only priced books', () => {
  assert.deepEqual(totals([item('a', 500), item('b', null)], 1000), { spent: 500, unpriced: 1, remaining: 500 })
})

test('a must-have beats several cheaper books, then money left is used well', () => {
  const picked = pickWithinBudget([item('must', 900, 'must'), item('a', 500), item('b', 500), item('c', 100, 'maybe')], 1000)
  assert.deepEqual(picked.ids.sort(), ['c', 'must'])
  assert.equal(picked.cost, 1000)
  assert.deepEqual(pickWithinBudget([item('a', 500)], 100).ids, [])
})

test('prices are read as cents and junk is refused', () => {
  assert.equal(parsePrice('1,200.50'), 120050)
  assert.equal(parsePrice('45'), 4500)
  assert.equal(parsePrice('-3'), null)
  assert.equal(parsePrice('abc'), null)
})

test('OCR noise is dropped and duplicate lines merged', () => {
  assert.deepEqual(candidateLines('|| THE HOBBIT ||\n%$#\n12 34\nThe Hobbit\nBeloved, Toni Morrison'), ['THE HOBBIT', 'Beloved, Toni Morrison'])
})

test('matching tolerates one wrong letter and flags unrelated books', () => {
  const book = { title: 'Piranesi', authors: ['Susanna Clarke'] }
  assert.equal(matchLabel(matchScore('PIRANESl Susanna Clarke', book)), 'Likely match')
  assert.equal(matchLabel(matchScore('Middlemarch', book)), 'Uncertain')
})

const taste = { favoriteGenres: ['Fantasy'], favoriteThemes: ['Family'], avoidTraits: ['Heavy romance'] }
const owned = [{ sourceBookId: 'OL1W', title: 'Circe', authors: ['Madeline Miller'], rating: 5 }]

test('queries come from taste and highly rated authors', () => {
  assert.deepEqual(suggestionQueries(taste, owned), ['subject:"fantasy"', 'subject:"family" subject:"fiction"', 'author:"Madeline Miller"'])
  assert.deepEqual(suggestionQueries({ favoriteGenres: [], favoriteThemes: [], avoidTraits: [] }, []), [])
})

test('suggestions skip owned books and push down traits to avoid', () => {
  const ranked = rankSuggestions([
    { id: 'OL1W', title: 'Circe', authors: ['Madeline Miller'], subjects: ['Fantasy'] },
    { id: 'OL2W', title: 'Good Fit', authors: ['A'], subjects: ['Fantasy fiction', 'Families'] },
    { id: 'OL3W', title: 'Too Romantic', authors: ['B'], subjects: ['Fantasy', 'Romance'] },
    { id: 'OL4W', title: 'Unrelated', authors: ['C'], subjects: ['Cooking'] },
  ], taste, owned)
  assert.deepEqual(ranked.map((entry) => entry.book.id), ['OL2W'])
  assert.deepEqual(fitFor({ id: 'x', title: 'x', authors: [], subjects: ['Romance'] }, taste).cautions, ['Heavy romance'])
})
