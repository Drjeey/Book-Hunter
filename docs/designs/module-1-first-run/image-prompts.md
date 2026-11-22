# Module 1 — Image prompts: first run

**Goes with:** [stitch-prompts.md](stitch-prompts.md) (the Stitch pastes). You can make these images while working through Stitch.
**Tool:** the same image generator you used for Module 0. Paste one prompt at a time.

## Before you start

- **Attach `reader-corner` as the style reference for every image here.** It's in [../module-0-foundations/image-originals/reader-corner-original.jpg](../module-0-foundations/image-originals/reader-corner-original.jpg). This keeps the line, colours and texture the same as the Welcome picture.
- **Each prompt asks for a plain cream background.** Afterwards, remove the background (as you did with Photoroom) to get a cut-out PNG. Keep both versions.
- **After each image, do the Check.** If it fails, use the Fix line and generate again.
- **Save the originals** in `docs/designs/module-1-first-run/image-originals/` and the cut-outs in `frontend/src/assets/illustrations/`, using the names below.

**The Welcome screen needs no new image.** It uses the approved `reader-corner` cut-out from Module 0.
- **Mobile:** it sits on the cream background as it is.
- **Desktop:** it sits on a dark green panel, where the dark green book in the picture would disappear. When building, place it on a soft cream circle inside the panel. No new image is needed for this.

| Image | Screen | Shown at |
|---|---|---|
| 1 | Your name | 140 px square |
| 2 | Step 1 — What you love | 120 px square |
| 3 | Step 2 — How you like to read | 120 px square |
| 4 | Step 3 — Not for you | 120 px square |
| 5 | All set | 220 px square (mobile), larger on desktop |

These are small "spot" pictures, so each one shows **one simple idea** with lots of empty space around it. Busy pictures turn into mush at 120 px.

---

## Image 1 — Your name: a bookplate

- **Screen:** "What should we call you?" (Paste 2–3), above the heading.
- **Save as:** `first-run-name-original.jpg` / `first-run-name.png` (cut-out).

```text
A simple hand-drawn illustration of an open hardback book seen from slightly above, with a blank decorative label stuck inside the front cover, the kind people write their name on, and a pencil lying across the page. Black ink outlines, flat colours with a soft painted texture. Colours: the book cover deep raspberry pink (#B8325A), the pages cream, the label plain cream with a thin ink border, the pencil marigold yellow (#E3A33B). Plain cream background (#FAF5EC). The book sits in the middle with lots of empty space around it. No writing anywhere, the label is empty. Square image.
```

**Check:** the label is blank; nothing but the book and pencil.
**Fix:** start the prompt with `No text, no letters, the label is empty.`

## Image 2 — What you love: choosing a book

- **Screen:** Step 1 (Paste 4–5), above the heading.
- **Save as:** `first-run-love-original.jpg` / `first-run-love.png`.

```text
A simple hand-drawn illustration of a hand pulling one book out from a short row of four books standing on a small wooden shelf. The book being chosen is deep raspberry pink (#B8325A); the others are forest green (#1F3B2E), sage green (#9BB09A) and cream. Two tiny short pink "shine" lines next to the chosen book. Black ink outlines, flat colours with a soft painted texture, warm brown skin on the hand. Plain cream background (#FAF5EC), lots of empty space around the shelf. No text or titles on the books. Square image.
```

**Check:** only one hand; the chosen book stands out; spines are blank.
**Fix:** start the prompt with `Blank book spines, one hand only.`

## Image 3 — How you like to read: slow or fast

- **Screen:** Step 2 (Paste 6), above the heading.
- **Save as:** `first-run-pace-original.jpg` / `first-run-pace.png`.

```text
A simple, gentle hand-drawn illustration of a small snail and a small hare sitting side by side on top of a stack of two closed books, both looking calm and friendly. The books are forest green (#1F3B2E) and deep raspberry pink (#B8325A). The snail's shell is marigold yellow (#E3A33B); the hare is a soft cream and light brown. Black ink outlines, flat colours with a soft painted texture, grown-up and tasteful, not cartoonish. Plain cream background (#FAF5EC), lots of empty space around. No text. Square image.
```

**Check:** it looks calm and grown-up, not like a children's book; no text on the books.
**Fix:** add `elegant, minimal, like an illustration in a literary magazine, not for children.`

## Image 4 — Not for you: a book set aside

- **Screen:** Step 3 (Paste 7–8), above the heading.
- **Save as:** `first-run-avoid-original.jpg` / `first-run-avoid.png`.

```text
A simple hand-drawn illustration of a hand gently closing a book that lies on a small table, next to a cup of tea. Calm and relaxed, not angry. The book is sage green (#9BB09A), the cup is cream with a thin forest-green (#1F3B2E) stripe, a little steam rises from the tea. Black ink outlines, flat colours with a soft painted texture, warm brown skin on the hand. Plain cream background (#FAF5EC), lots of empty space around. No text. Square image.
```

**Check:** the mood is calm ("not for me"), not negative; no crossed-out marks or red.
**Fix:** add `peaceful mood, no red, no X marks.`

## Image 5 — All set: a shelf ready to fill

- **Screen:** All set (Paste 9 and desktop Paste 12), centred above the heading.
- **Save as:** `first-run-done-original.jpg` / `first-run-done.png`.
- **Note:** on desktop this sits on the dark green panel, so the picture deliberately avoids large dark green areas.

```text
A simple hand-drawn illustration of a small wooden wall shelf with a potted green plant on the left, three books leaning together in the middle (deep raspberry pink #B8325A, marigold yellow #E3A33B and cream), and an empty space on the right of the shelf, waiting for more books. Three tiny pink "shine" lines near the empty space. Black ink outlines, flat colours with a soft painted texture. Plain cream background (#FAF5EC), lots of empty space around the shelf. No text on the books. Avoid large dark green areas. Square image.
```

**Check:** there's a clear empty space on the shelf; spines are blank; it reads well small.
**Fix:** start the prompt with `Blank book spines. Leave a clear gap on the right side of the shelf.`
