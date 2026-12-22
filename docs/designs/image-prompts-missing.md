# Missing images: prompts

**Status, 23 December 2026:** all nine images are made and in the app. Originals for 1 to 4 are in `module-4-library-detail/image-originals/`, and for 5 to 9 in `screen-states/image-originals/`.

## Images 1 to 4

[module-4-library-detail/image-prompts.md](module-4-library-detail/image-prompts.md)

| Image | Where it shows | Save as |
|---|---|---|
| 1 | Empty library and empty Home | `library-empty.png` |
| 2 | A filter with no books | `library-no-match.png` |
| 3 | Library couldn't load | `library-error.png` |
| 4 | Book no longer on your shelf | `book-missing.png` |

## Before you start (images 5 to 9)

- Attach `reader-corner` as the style reference for every image: [module-0-foundations/image-originals/reader-corner-original.jpg](module-0-foundations/image-originals/reader-corner-original.jpg).
- Paste one prompt at a time, then do its Check. If it fails, use the Fix line and try again.
- Remove the background afterwards, and put the cut-out PNG in `frontend/src/assets/illustrations/` under the name given.

## Image 5: search found nothing

Where: Discover, "No matches found". Save as `discover-no-match.png`.

```text
A simple hand-drawn illustration of a round magnifying glass with a wooden handle resting beside one closed book with a blank cover. Inside the glass there is only plain paper, nothing found. Black ink outlines, flat colours with a soft painted texture: raspberry pink (#B8325A) book, warm wood handle, one small sage green (#9BB09A) leaf. Plain cream background (#FAF5EC), lots of empty space. No text, no question marks. Square image.
```

**Check:** one glass, one book, nothing written anywhere.
**Fix:** start with `Only a magnifying glass, one book and one leaf.`

## Image 6: suggestions need your taste

Where: Discover, "Tell Book Hunter what you like". Save as `for-you-start.png`.

```text
A simple hand-drawn illustration of a hand holding one closed book with a blank raspberry pink (#B8325A) cover, about to choose it from three other books fanned out below in forest green (#1F3B2E), sage green (#9BB09A) and marigold yellow (#E3A33B). Two small pink spark lines near the chosen book. Black ink outlines, flat colours with a soft painted texture. Plain cream background (#FAF5EC), lots of empty space. No text. Square image.
```

**Check:** one hand with five fingers; blank covers.
**Fix:** start with `One natural hand with five fingers. Blank book covers.`

## Image 7: how to photograph a shelf

Where: Shelf Scan, choosing a photo. Save as `scan-guide.png`.

```text
A simple hand-drawn illustration of two hands holding a smartphone upright and straight in front of a short shelf of books. The phone screen shows the same row of book spines, framed by four small corner brackets in raspberry pink (#B8325A). Blank spines in forest green, sage green, cream and marigold yellow. Black ink outlines, flat colours with a soft painted texture. Plain cream background (#FAF5EC). No text, no buttons, no app screen. Square image.
```

**Check:** the phone is level with the shelf, and the four corner marks are easy to see.
**Fix:** start with `The phone is held perfectly straight. Four clear corner marks on its screen.`

## Image 8: no titles could be read

Where: Shelf Scan, "No legible titles found". Save as `scan-no-text.png`.

```text
A simple, gentle hand-drawn illustration of a pair of round reading glasses lying in front of a short row of books whose spines are soft and blurred, as if out of focus. The glasses are drawn sharply in black ink. Books in muted raspberry pink, forest green, sage green and cream. Flat colours with a soft painted texture. Plain cream background (#FAF5EC), lots of empty space. No text. Square image.
```

**Check:** the books look out of focus and the glasses look sharp.
**Fix:** start with `The books are blurry. Only the glasses are sharp.`

## Image 9: starting a shop visit

Where: Store Visit, before a visit starts. Save as `store-start.png`.

```text
A simple hand-drawn illustration of a cream canvas tote bag standing upright with three books with blank covers peeking out of the top, and a small blank paper price tag on a string hanging from the handle. Books in raspberry pink (#B8325A), forest green (#1F3B2E) and marigold yellow (#E3A33B). Black ink outlines, flat colours with a soft painted texture. Plain cream background (#FAF5EC), lots of empty space. No text, no logos, no money signs. Square image.
```

**Check:** the tag and the bag are blank.
**Fix:** start with `Blank bag, blank tag, no writing anywhere.`

## No prompt needed

- **App icon** for installing on a phone: the app has only the SVG icon. The PNG sizes should be exported from that file, so the logo stays the same.
- **Book covers:** always real Open Library covers or the typeset fallback, never generated.
