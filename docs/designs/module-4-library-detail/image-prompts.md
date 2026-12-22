# Modules 4 & 5 — Image prompts: Library and Book Detail

**Goes with:** [stitch-prompts.md](stitch-prompts.md). You can make these while working through Stitch.
**Tool:** the same image generator as before. Paste one prompt at a time.

## Before you start

- **Attach `reader-corner` as the style reference for every image.** It's in [../module-0-foundations/image-originals/reader-corner-original.jpg](../module-0-foundations/image-originals/reader-corner-original.jpg). This keeps the ink lines, colours and texture matching the rest of the app.
- **Each prompt asks for a plain cream background.** Afterwards, remove the background (as you did with Photoroom) to get a cut-out PNG. Keep both versions.
- **After each image, do the Check.** If it fails, use the Fix line and generate again.
- **Save the originals** in `docs/designs/module-4-library-detail/image-originals/` and the cut-outs in `frontend/src/assets/illustrations/`, using the names below.

**Book covers are never generated.** The app always shows the real Open Library cover, or the typeset fallback when there isn't one.

| Image | Screen | Shown at |
|---|---|---|
| 1 | Empty library (also Module 0's shared empty state) | 240 px |
| 2 | Filter with no books | 140 px |
| 3 | Library couldn't load | 140 px |
| 4 | Book no longer on your shelf | 160 px |

These are small pictures, so each shows **one simple idea** with lots of empty space. Busy pictures turn into mush when small.

---

## Image 1 — Empty library: a shelf waiting

- **Screen:** My Library when no books are saved (Paste 4, state 1).
- **Save as:** `library-empty-original.jpg` / `library-empty.png` (cut-out).
- **Note:** this differs from the onboarding "done" picture, which already has three books. This one is almost empty.

```text
A simple hand-drawn illustration of an empty wooden bookcase with three shelves, completely empty except for one small potted green plant on the top shelf and a single raspberry pink (#B8325A) bookmark ribbon lying on the middle shelf. Warm light wood, black ink outlines, flat colours with a soft painted texture. Two tiny pink "shine" lines near the middle shelf. Plain cream background (#FAF5EC), lots of empty space around the bookcase. No books, no text. Square image.
```

**Check:** no books on the shelves; it feels hopeful, not sad.
**Fix:** start the prompt with `The shelves are empty, no books at all.`

## Image 2 — No books in this filter: a single bookmark

- **Screen:** My Library with a status filter that has no books (Paste 4, state 2).
- **Save as:** `library-no-match-original.jpg` / `library-no-match.png`.

```text
A simple hand-drawn illustration of a single closed book lying flat, seen from slightly above, with a raspberry pink (#B8325A) ribbon bookmark trailing out of it, and a small sage green (#9BB09A) leaf resting beside it. Black ink outlines, flat colours with a soft painted texture. The book cover is cream with a thin forest green (#1F3B2E) border. Plain cream background (#FAF5EC), lots of empty space. No text. Square image.
```

**Check:** one book only; calm and quiet.
**Fix:** start the prompt with `Only one book, nothing else except the leaf.`

## Image 3 — Library couldn't load: a dropped stack

- **Screen:** My Library error (Paste 5, state 2).
- **Save as:** `library-error-original.jpg` / `library-error.png`.

```text
A simple, gentle hand-drawn illustration of a small stack of four books that has tipped over onto its side, the books fanned out softly on the floor, none of them damaged. Colours: raspberry pink (#B8325A), forest green (#1F3B2E), sage green (#9BB09A) and marigold yellow (#E3A33B) covers. Black ink outlines, flat colours with a soft painted texture. Calm, slightly playful mood, nothing broken or torn. Plain cream background (#FAF5EC), lots of empty space. No text on the books. Square image.
```

**Check:** it feels like a small mishap, not a disaster; no torn pages; no text.
**Fix:** add `nothing torn or broken, calm mood` at the start.

## Image 4 — Book no longer on your shelf: an empty gap

- **Screen:** Book Detail not found (Paste 13).
- **Save as:** `book-missing-original.jpg` / `book-missing.png`.

```text
A simple hand-drawn illustration of a short row of books standing on a small wooden shelf, with one clear empty gap in the middle where a book used to be, and a faint dotted outline showing the shape of the missing book in that gap. The books are raspberry pink (#B8325A), cream, forest green (#1F3B2E) and sage green (#9BB09A). Black ink outlines, flat colours with a soft painted texture. Plain cream background (#FAF5EC), lots of empty space. No text on the books. Square image.
```

**Check:** the gap is obvious at a small size; spines are blank.
**Fix:** start the prompt with `Blank book spines. A wide, obvious gap in the middle of the row.`
