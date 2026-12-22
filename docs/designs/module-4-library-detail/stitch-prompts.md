# Modules 4 & 5 — My Library and Book Detail

**Follows:** [Module 0](../module-0-foundations/stitch-prompts.md) (design system, app shell, pop-ups) and [redesign-direction.md](../redesign-direction.md).
**Image prompts:** in a separate file, [image-prompts.md](image-prompts.md).

## What these screens fix

Today each library card is a mini-form: a status dropdown, a rating, a note editor and a remove button, all inside the card. Removal uses the browser's plain confirm box. There is no page for a single book. These two modules split that up:

- **My Library** becomes a calm shelf of covers with status chips, a sort menu and a grid/list toggle.
- **Book Detail** (new page, `#book/<id>`) holds everything about one book: status, rating, private note, the Open Library link, and remove with Undo.
- **The rating and note editor** reuses the Module 0 reflection sheet (mobile) and drawer (desktop).
- **Removal** uses the Module 0 dialog, followed by a toast with Undo.

## Data these screens may show (and nothing else)

| From the catalog (Open Library) | Added by the owner |
|---|---|
| Title, author(s), first published year, cover image (may be missing), ISBN (may be missing), Open Library ID (for the "View on Open Library" link) | Status: Want to read · Reading · Read · Did not finish. Rating 1–5 stars or none. Private note up to 2,000 characters. Date added. |

**Not available:** description or blurb, genres, page count, publisher, edition, reading dates, progress percentage, other readers' ratings, quotes. Do not let Stitch add these.

**Mockup books** (realistic titles; the live app shows only the owner's real data): Piranesi (Susanna Clarke, 2020), The Remains of the Day (Kazuo Ishiguro, 1989), Circe (Madeline Miller, 2018), The Left Hand of Darkness (Ursula K. Le Guin, 1969), Middlemarch (George Eliot, 1871), Beloved (Toni Morrison, 1987), The Hobbit (J.R.R. Tolkien, 1937), The Overstory (Richard Powers, 2018).

## How to work through this file

- Stay in the **same Stitch project** as Modules 0 and 1, so the Marginalia design system and app shell carry over.
- Paste **one box at a time**, in order. After each, do the **Check**; if it fails, paste the **Fix**.
- Parts A–C are **Web** mode; Parts D–F are **Mobile** mode; Part G is **Web** (tablet).

| Part | Pastes | Screens |
|---|---|---|
| A. Library, desktop | 1–3 | Shelf grid; hover and status menu; list view |
| B. Library states, desktop | 4–5 | Empty, filtered empty; loading, error |
| C. Book Detail, desktop | 6–8 | Full detail; no rating or note + missing cover; status changed |
| D. Library, mobile | 9–10 | Shelf grid; sort sheet |
| E. Book Detail, mobile | 11–12 | Detail; remove dialog and Undo toast |
| F. Not found | 13 | Book no longer in library |
| G. Tablet | 14 | Library at 1024 px |

---

## Part A — My Library, desktop

**Purpose:** see the whole collection at a glance and get to any book in one click.
**Behaviour:**
- Status chips filter the shelf and show live counts; "All books" is the default.
- Sort: Recently added (default), Title A–Z, Highest rated.
- The view toggle switches between Shelf (covers) and List (rows). Both choices are remembered on this device.
- Clicking a card opens Book Detail. The small "Change status" button on hover opens a menu without leaving the page.

### Paste 1 — Shelf grid

```text
Using the Book Hunter "Marginalia" design system and desktop app shell in this project, design the MY LIBRARY page at 1440 × 900. Sidebar as in the shell, with "My Library" selected and its count "8".

Content area (cream #FAF5EC, 48 px padding, max width 1200 px):
- Page header: overline "YOUR PRIVATE SHELF" (Instrument Sans 600, 12 px, uppercase, ink-soft #5A5048); H1 "My Library" (Fraunces 600, 40 px); a Caveat note in #B8325A, 24 px, with a hand-drawn underline: "two on the go"; on the far right an ink primary button "Find a book →".
- A toolbar row under the header:
  - On the left, filter chips 36 px tall with counts: "All books 8" (selected: #F6DDE2 fill, #8E1840 text, check icon), "Want to read 3", "Reading 2", "Read 2", "Did not finish 1".
  - On the right, a sort button "Sort: Recently added" with a chevron, and a two-option view toggle "Shelf" (selected) / "List" with grid and list icons.
- A grid of book cards, 5 columns, 32 px gaps. Each card: a real-looking 2:3 cover (radius 6, thin inner line, soft spine shadow on the left), then the title in Instrument Sans 600 16 px (max 2 lines), the author in 14 px ink-soft, and a status line with a coloured dot AND a label (Want to read = rose, Reading = forest, Read = sage, Did not finish = ink-soft). If the owner rated the book, show small marigold stars on the same line. No card borders around the cover; the cover itself is the card.
- Books, in this order: Piranesi (Reading, no rating), The Left Hand of Darkness (Reading), Circe (Read, ★★★★☆), The Remains of the Day (Read, ★★★★★), Middlemarch (Want to read), Beloved (Want to read), The Hobbit (Want to read), The Overstory (Did not finish, ★★☆☆☆).
- Under the grid, small ink-soft text: "Book information from Open Library."

Show only: title, author, status and the owner's stars. No genres, page counts, descriptions or progress bars.
```

**Check:** covers are the hero; every status has a text label; nothing invented.
**Fix:** `Remove any genre, page count, description or progress bar; show only title, author, status label and the owner's stars.`

### Paste 2 — Hover and status menu

```text
On the same My Library screen, show the hover state of the "Middlemarch" card: the card lifts 4 px and a small cream button "Change status" with a chevron appears over the bottom edge of the cover. Show its menu open: a #FFFDF8 card, radius 12, soft shadow, four options with radio dots — "Want to read" (selected), "Reading", "Read", "Did not finish". Each option is 44 px tall.

Also show, at the bottom centre of the screen, the toast that appears after choosing "Reading": ink #1C1A17 background, cream text "Middlemarch moved to Reading", with a light rose "Undo" text button.
```

**Check:** the menu shows the current status; the toast has Undo.

### Paste 3 — List view

```text
Create a second version of the My Library desktop screen with the view toggle set to "List". Same header, chips and sort. Instead of the grid, show full-width rows separated by 1 px #E4D9C6 lines, each 112 px tall:
- 64 × 96 cover on the left.
- Title (Instrument Sans 600, 17 px) and, under it, author · year in ink-soft ("Susanna Clarke · 2020").
- A status pill with a coloured dot and label.
- The owner's stars, or "Not rated" in ink-soft.
- The first line of the private note in Fraunces italic ink-soft, cut off with an ellipsis, or nothing if there is no note. Example for Circe: "Loved the slow build on Aiaia. The middle drags…"
- "Added 3 Nov" in 13 px ink-soft on the far right, and a chevron.
Same eight books and statuses as before.
```

**Check:** rows line up in clear columns; the note preview is one line only.
**Fix:** `Align the status, stars, note and date into consistent columns, and cut the note to one line.`

---

## Part B — Library states, desktop

### Paste 4 — Empty and filtered empty

```text
Create two more versions of the My Library desktop screen:
1. EMPTY LIBRARY (no books saved yet): the header shows H1 "My Library" with no Caveat note and no "Find a book" button; the chips show "All books 0" and the others at 0, disabled. In the content area, a centred empty state: a 240 px illustration placeholder labelled "empty-shelf illustration", H2 "Your shelf is ready for its first book" (Fraunces 600, 26 px), one sentence "Search for a title or scan a shelf photo, then save the books you want to keep track of.", an ink primary button "Find a book →" and a secondary outline button "Scan a shelf".
2. FILTER WITH NO BOOKS: the library has books, but the "Did not finish" chip is selected and has 0. A smaller centred message: a 140 px illustration placeholder labelled "no-match illustration", H3 "Nothing marked Did not finish", sentence "Books you set aside will appear here.", and a tertiary text button "Show all books".
```

**Check:** only one primary button per state.

### Paste 5 — Loading and error

```text
Create two more versions of the My Library desktop screen:
1. LOADING: the header and chips are visible; the grid shows ten 2:3 cover skeletons in #F1E8D8 with two short text-line skeletons under each, and a slow, subtle shimmer.
2. ERROR (the local server is not running): under the header, a centred message with a 140 px illustration placeholder labelled "error illustration", H3 "Your library couldn't load", the sentence "Book Hunter can't reach the server on this computer. Check that it's running, then try again. Nothing has been lost.", and an ink primary button "Try again". No error codes.
```

**Check:** the error wording is calm and has no technical codes.

---

## Part C — Book Detail, desktop

**Purpose:** one calm page for one book. This is where status, rating, note and removal live.
**Behaviour:**
- The status control saves immediately and shows a toast with Undo.
- "Edit rating & note" opens the Module 0 reflection drawer.
- "View on Open Library" opens the book's Open Library page in a new tab.
- "Remove from library" opens the Module 0 dialog; after removing, the owner returns to My Library and a toast offers Undo for 5 seconds.
- A "← My Library" link at the top returns to the shelf, keeping the chosen filter and sort.

### Paste 6 — Book Detail

```text
Using the Book Hunter "Marginalia" design system and desktop app shell in this project, design a new BOOK DETAIL page at 1440 × 900 for "Circe" by Madeline Miller. Sidebar with "My Library" selected.

Content area, cream, 48 px padding, max width 1100 px:
- Top: a tertiary text link "← My Library".
- Two columns:
  - LEFT (320 px): a large 2:3 cover of Circe, radius 8, thin inner line, soft spine shadow. Under it, a secondary outline button with an external-link icon, "View on Open Library", full column width.
  - RIGHT (flexible):
    - Overline "IN YOUR LIBRARY" (Instrument Sans 600, 12 px, uppercase, ink-soft).
    - Title "Circe" in Fraunces 600, 48/54.
    - Author "Madeline Miller" in Instrument Sans 18 px ink-soft.
    - A stats row with four cells separated by thin #E4D9C6 lines: "Status / Read", "Your rating / ★★★★☆" (marigold stars), "First published / 2018", "Added / 3 Nov 2026".
    - "Reading status" label and a four-segment control: Want to read · Reading · Read (selected: ink fill, cream text) · Did not finish. Each segment at least 44 px tall.
    - A section "Your private note" with a small lock icon and, on the right, a tertiary button "Edit rating & note". The note is set as a quiet pull-quote on a #FFFDF8 card with a 1 px #E4D9C6 border and radius 16: Fraunces 400 italic 20/32 with a three-line drop cap in #B8325A: "Loved the slow build on Aiaia. The middle drags, but the ending earns it. Her voice stayed with me for days."
    - At the bottom, separated by a thin line, a destructive text button with a trash icon: "Remove from library".

Show only these fields. No description, genres, page count, publisher, edition, reading progress or other readers' ratings.
```

**Check:** the cover and title dominate; the note reads like a page from a notebook; nothing invented.
**Fix:** `Remove any description, genre, page count, publisher or progress information; keep only the listed fields.`

### Paste 7 — No rating, no note, missing cover

```text
Create a second version of the Book Detail page for a book the owner has just saved, with no cover image, no rating and no note: "The Left Hand of Darkness" by Ursula K. Le Guin, first published 1969, status "Want to read", added 22 Nov 2026.
- In place of the cover, a "typeset cover": a 2:3 forest #1F3B2E rectangle, title in cream Fraunces, author in small cream sans, a thin rose rule between them.
- In the stats row, "Your rating" shows "Not rated" in ink-soft.
- The note section shows a soft dashed #E4D9C6 box with the sentence "Add a rating or a private note — only you will see it." and an ink primary button "Add rating & note".
```

**Check:** the missing cover still looks deliberate; the empty note area invites action without feeling broken.

### Paste 8 — Status changed

```text
On the "Circe" Book Detail page, show the moment after the owner changes the status from "Read" to "Reading": the segmented control now has "Reading" selected, the "Status" cell in the stats row reads "Reading", and a toast at the bottom centre reads "Status changed to Reading" with a light rose "Undo" text button (ink background, cream text, radius 12).
```

**Check:** the stats row and the control agree.

---

## Part D — My Library, mobile

**Switch Stitch to Mobile mode.**

### Paste 9 — Shelf grid (mobile)

```text
Design the MY LIBRARY page for a 390 × 844 phone, using the Marginalia mobile app shell (top bar with logo and avatar, five-tab bar with Library active and the raised Scan button).
- Overline "YOUR PRIVATE SHELF", H1 "My Library" (Fraunces 600, 30/36), Caveat note "two on the go" in #B8325A with underline.
- A horizontally scrolling row of filter chips with counts: "All books 8" (selected), "Want to read 3", "Reading 2", "Read 2", "Did not finish 1". The row may scroll sideways; the page itself must not.
- A small row under it: "Sort: Recently added" with a chevron on the left, the Shelf/List icon toggle on the right.
- A 2-column grid of book cards (16 px side margins, 16 px gaps): cover 2:3, title max 2 lines, author 1 line, status dot + label, the owner's stars if rated. Same eight books as the desktop version.
```

**Check:** two columns; chips scroll sideways; no horizontal page scroll.

### Paste 10 — Sort sheet

```text
On the same mobile My Library screen, show the sort bottom sheet open: dimmed page behind (rgba(28,26,23,.45)), #FFFDF8 sheet with top radius 24 and a drag handle, title "Sort books", and three 52 px options with radio dots: "Recently added" (selected), "Title A–Z", "Highest rated". A full-width ink primary button "Done" at the bottom, above the safe area.
```

**Check:** only these three sort options.

---

## Part E — Book Detail, mobile

### Paste 11 — Book Detail (mobile)

```text
Design the BOOK DETAIL page for "Circe" by Madeline Miller on a 390 × 844 phone, in the Marginalia mobile shell (Library tab active). The top bar shows a back arrow on the left labelled "My Library" and the avatar on the right.
- A centred 2:3 cover, 180 px wide, with a soft spine shadow.
- Title "Circe" (Fraunces 600, 32/38) and "Madeline Miller" (16 px ink-soft), centred.
- A stats row in two rows of two cells: "Status / Read", "Your rating / ★★★★☆", "First published / 2018", "Added / 3 Nov 2026".
- "Reading status": the four-segment control, which may wrap into a 2 × 2 grid of 44 px buttons with "Read" selected.
- "Your private note" with a lock icon, the note card with a drop cap in #B8325A and Fraunces italic text, and a tertiary "Edit" button.
- A secondary outline button "View on Open Library" with an external-link icon, full width.
- At the bottom, a destructive text button "Remove from library".
```

**Check:** everything fits one column with 16 px margins; nothing invented.

### Paste 12 — Remove and Undo (mobile)

```text
Create two more frames of the mobile Circe Book Detail:
1. The remove dialog open: dimmed page, a centred #FFFDF8 card (radius 24, 16 px side margins) with the title "Remove “Circe” from your library?" (Fraunces 600, 22 px), the body "Your rating and private note for this book will be removed too.", and two full-width stacked buttons: destructive filled #B3261E "Remove" and secondary "Cancel" (Cancel has the default focus ring).
2. After removing: the My Library page (mobile, same as before but now 7 books, Circe gone) with a toast 16 px above the tab bar: "Removed “Circe”" and a light rose "Undo" button, with a thin 5-second progress line.
```

**Check:** default focus is on Cancel; the toast clears the tab bar.

---

## Part F — Not found

### Paste 13 — Book no longer in library

```text
Design a BOOK DETAIL state for desktop (1440 × 900, in the app shell) when the book link is opened but that book is no longer in the library (for example, it was removed in another tab). Centred in the content area: a 160 px illustration placeholder labelled "missing-book illustration", H2 "This book isn't on your shelf any more" (Fraunces 600, 28 px), the sentence "It may have been removed. Your other books are safe.", and an ink primary button "Back to My Library". No error codes.
```

**Check:** calm, one action.

---

## Part G — Tablet

### Paste 14 — Library at tablet width

```text
Design the MY LIBRARY page for a tablet at 1024 × 768 using the Marginalia tablet shell (72 px icon rail on the left, Library selected). Same header, chips and toolbar as desktop, with the chips allowed to wrap onto two lines. The grid has 4 columns with 24 px gaps. Everything fits inside 1024 px with 32 px padding; no horizontal scrolling.
```

**Check:** four columns; nothing cut off on the right.

---

## Quality review (Phase 7)

| Area | Question |
|---|---|
| Data honesty | Only title, author, year, cover, ISBN, the Open Library link, status, rating, note and date added? |
| Consistency | Same chips, toasts, dialog and segmented control as Module 0? |
| Usability | Can you change a status from the shelf without opening the book, and from the book page? |
| Functionality | Empty, filtered empty, loading, error, not found, missing cover, unrated, status Undo and remove Undo all shown? |
| Hierarchy | On Detail, is the cover + title the first thing you see, and the note the second? |
| Accessibility | Status always has a text label; 44 px targets; Cancel is the default focus in the dialog? |
| Responsiveness | 5 columns on desktop, 4 on tablet, 2 on mobile; no sideways page scroll? |

## For the build (later)

- **New route:** `#book/<library id>`. The data comes from the existing library list, so no new API is needed. A missing ID shows the not-found state.
- **Open Library link:** `https://openlibrary.org/works/<sourceBookId>`.
- **Status Undo:** re-send the previous status with the existing `PATCH /library/:id`.
- **Remove Undo:** re-save the book with `POST /library`, then restore its status, rating and note. The restored book gets a new library ID and "date added". Accept that, or delay the real delete until the 5-second toast ends. Delaying is simpler and keeps the original date; decide when building.
- **Sort and view:** client-side only. Remember them in browser storage (a convenience, not data).
- **Replace** the inline card editor and `window.confirm` in `BookLibrary.tsx` with the Module 0 reflection sheet or drawer and remove dialog.
