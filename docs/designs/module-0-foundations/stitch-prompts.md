# Module 0 — Foundations: design system and app shell

**Follows:** [redesign-direction.md](../redesign-direction.md) (approved with D1–D5 as recommended).
**Image prompts:** in a separate file, [image-prompts.md](image-prompts.md).
**Produces:** the shared design system and the app shell (navigation, page header, pop-ups and states) that every later screen reuses.

## How to work through this file

- Do the steps **in order, one paste at a time**. Paste only the text inside each grey box.
- Wait for Stitch to finish, then do the **Check** before the next paste. If the check fails, paste the **Fix** line, then continue.
- Stay **in the same Stitch project** for every paste, so the design system carries forward.
- Names and books shown ("Amara", "Circe", "Piranesi") are **mockup content only**. The live app shows only the owner's real data.

| Part | Pastes | What you get |
|---|---|---|
| A. Design system board | 1–6 | Colours, fonts, buttons, inputs, chips, covers, cards, feedback, icons |
| B. Desktop and tablet shell | 7–10 | Sidebar, page header, storage pop-over, tablet icon rail |
| C. Mobile shell | 11–13 | Top bar, bottom tab bar with Scan button, scrolled state |
| D. Pop-ups and shared states | 14–20 | Rating and note panel, remove dialog, toasts, empty, error, offline |

---

## Before you start (setup, no paste)

1. In Google Stitch, create a **new project** called `Book Hunter — Marginalia`. Do not reuse the old pink project; its theme would leak in.
2. Set the mode to **Web** for Parts A, B and D, and to **Mobile** for Part C.

---

## Part A — Design system board

**Purpose:** a reference board, not a user-facing screen. Every later screen copies its colours, fonts and components.

### Paste 1 — Board, brand and colours

```text
Create a design system reference board on a wide desktop canvas (1440 px wide) for "Book Hunter", a private, single-user reading companion. It helps one owner search for books, scan photos of bookshelves to identify books, keep a personal library with reading statuses, ratings and private notes, and record their reading taste. There are no other users, no social features, no store and no reading of book text inside the app.

Design concept "Marginalia": a well-kept notebook inside a good independent bookshop. Warm cream paper, black ink, a raspberry pencil for the owner's own marks, forest-green shelves. Editorial, warm, calm, grown-up. Not a generic SaaS dashboard, not a children's app, not an all-pink interface.

Background #FAF5EC with generous whitespace. Start with only two labelled sections:

1. BRAND: the wordmark "Book Hunter" in Fraunces 600 beside a simple line icon of an open book with a small magnifying glass at its upper right (1.75 px rounded strokes, colour #1C1A17).

2. COLOUR: swatches showing name, hex and use:
paper #FAF5EC (app background), paper-deep #F1E8D8 (inputs, sunken areas), card #FFFDF8 (cards, sheets), ink #1C1A17 (text and primary buttons), ink-soft #5A5048 (secondary text), line #E4D9C6 (1 px borders), rose #B8325A (brand accent, selection, links), rose-deep #8E1840 (pressed rose), rose-wash #F6DDE2 (selected chip fill), forest #1F3B2E (immersive panels), forest-soft #2E5240 (cards on forest), sage #9BB09A (supporting tone), marigold #E3A33B (star ratings only, never text), danger #B3261E, success #2F6B47.
```

**Check:** exactly these hex values; no gradients; cream background, not pink.
**Fix:** `Use only the listed hex values exactly; remove any gradients and any other pinks.`

### Paste 2 — Status key, contrast and typography

```text
Add two more sections to the same board.

STATUS KEY: four pills, each with a coloured dot AND a text label: "Want to read" (rose #B8325A), "Reading" (forest #1F3B2E), "Read" (sage #9BB09A), "Did not finish" (ink-soft #5A5048). Under them, four contrast samples: ink on paper, ink-soft on paper, rose on paper, cream on forest.

TYPOGRAPHY: use Google Fonts Fraunces, Instrument Sans and Caveat exactly. Specimen lines with real copy:
- Display, Fraunces 600, 56/60: "Every shelf has a story."
- H1, Fraunces 600, 40/46: "My Library"
- H2, Fraunces 600, 26/32: "Currently reading"
- H3, Instrument Sans 600, 18/24: "The Remains of the Day"
- Body, Instrument Sans 400, 16/24: "Search by title or author, then save a book to keep track of it."
- Small, Instrument Sans 500, 13/18: "Kazuo Ishiguro · 1989"
- Overline, Instrument Sans 600, 12/16, uppercase, letter-spacing 0.08em: "UP NEXT"
- Margin note, Caveat 600, 26 px, colour #B8325A, with a loose hand-drawn underline: "finish this one first?"
- Note body, Fraunces 400 italic, 18/28, with a three-line drop cap: "I read it on the train and missed my stop twice."
Also add, beside the brand wordmark from the first section, a Caveat note in rose: "your private reading companion".
```

**Check:** all three fonts are actually applied; the handwriting appears only in the two places named.
**Fix:** `Apply Fraunces, Instrument Sans and Caveat exactly as specified; use Caveat only for the two margin notes.`

### Paste 3 — Spacing, radius and buttons

```text
Add two more sections to the board.

SPACING & RADIUS: a spacing ruler showing 4, 8, 12, 16, 24, 32, 48, 64, 96. Radius samples: 8 (inputs, small chips), 16 (cards), 24 (sheets, hero panels), full (pills, avatars). Note on the board: "Borders over shadows. Only floating layers get a shadow: 0 12 32 rgba(28,26,23,.12)."

BUTTONS: 48 px tall, radius 12, Instrument Sans 600 16 px. Show each in five states side by side (default, hover, focus with a 2 px ink ring and 2 px paper gap, pressed at 98% scale, disabled at 40% opacity):
- Primary: ink #1C1A17 fill, cream text, trailing arrow: "Save to library →"
- Secondary: 1.5 px ink outline, ink text: "Choose another photo"
- Tertiary: text only, underline on hover: "Maybe later"
- Destructive: #B3261E outline and text: "Remove from library"
- Icon button: 44 × 44 round, ink icon on #FFFDF8, with a caption showing its accessible label "Close".
```

**Check:** the primary button is black (ink), not pink.
**Fix:** `Primary buttons must be ink #1C1A17 with cream text; pink is only for accents and selection.`

### Paste 4 — Inputs, search, chips and segmented controls

```text
Add two more sections to the board.

INPUTS & SEARCH:
- Text field 52 px tall, fill #F1E8D8, radius 12, label above "Display name", helper below "Shown only to you". Show default, focus, filled, error (danger icon + "Enter a display name to continue.") and disabled.
- Search pill 56 px tall: leading magnifier, placeholder "Search by title or author", clear × button, trailing ink button "Search". Below it, an open recent-searches dropdown with "Piranesi", "Ursula K. Le Guin", "The Overstory", each with a clock icon and a remove ×.
- Private-note textarea with a live counter "142 / 2000".

CHIPS & SEGMENTED CONTROLS:
- Filter chips 36 px with counts: "All books 24", "Want to read 9", "Reading 2" (selected: #F6DDE2 fill, #8E1840 text, check icon), "Read 11", "Did not finish 2".
- Taste chips with a section label "Favourite genres · 2 of 5": "Literary fiction" (selected), "Mystery", "Fantasy", "Historical fiction".
- Segmented control: Want to read · Reading · Read · Did not finish, with "Reading" selected (ink fill, cream text).
- Two-option view toggle: Shelf / List.
```

**Check:** selected chips show a check icon, not colour alone.
**Fix:** `Add a check icon to every selected chip so selection does not rely on colour.`

### Paste 5 — Book covers and cards

```text
Add a section "BOOK COVERS & CARDS" to the board.
- Three realistic book covers at 2:3, radius 6, 1 px inner line and a soft spine shadow on the left edge.
- A "typeset cover" for a book with no cover image: solid forest #1F3B2E, title "The Left Hand of Darkness" in cream Fraunces, author "Ursula K. Le Guin" in small sans, a thin rose rule between them.
- Grid book card: cover, title (max 2 lines), author (1 line), status dot + label. Show default, and hover (card lifts 4 px, border darkens, a small "Change status" button appears over the cover's bottom edge).
- List row: 64 × 96 cover, title, author, year; on the right either an ink "Save" button or a sage "In your library ✓" badge.
- Hero panel: forest background, radius 24, overline "CURRENTLY READING" in sage, title "Piranesi" in cream Fraunces 32, author "Susanna Clarke", cover on the right tilted 4 degrees, cream text button "Open book →".
- Stats row: four cells divided by hairlines: "Status / Reading", "Your rating / ★★★★☆" (marigold stars), "Published / 2020", "Added / 3 Nov".
```

**Check:** cards use 1 px borders and no drop shadows; the hero is forest green.
**Fix:** `Remove card shadows; use 1 px #E4D9C6 borders.`

### Paste 6 — Feedback, icons and accessibility notes

```text
Add the last two sections to the board, then an accessibility note.

FEEDBACK:
- Toast (ink background, cream text, radius 12): "Removed “Circe” from your library" with an "Undo" button.
- Success toast: "Saved to your library" with "View".
- Inline error: danger icon + "The catalog didn't respond. Check your connection and try again." + "Try again" link.
- Skeletons in #F1E8D8: one grid card and one list row.
- Storage pill: lock icon + "Saved on this device".

ICONOGRAPHY: 24 px rounded line icons, 1.75 px stroke, ink: home, compass, scan frame, books, user, search, camera, image, check, close, arrow-right, star, note, trash, undo, info, lock, filter, grid, list. Show an active variant with a rose fill.

ACCESSIBILITY NOTE on the board: "Normal text contrast at least 4.5:1. Visible focus on every interactive element. Touch targets at least 44 × 44 px. Colour is never the only signal. Reduced motion replaces movement with fades."
```

**Check:** the whole board reads as one calm, editorial system. If Stitch offers to save it as the project theme, accept.
**Fix:** `Increase whitespace between sections to 96 px and align all sections to one 12-column grid.`

---

## Part B — Desktop and tablet shell

**Purpose:** the frame every page sits in. It replaces today's website-style header and footer.
**Behaviour:** nav items route to `#home`, `#discover`, `#scan`, `#library`, `#profile`; the storage pill opens a pop-over; the profile chip opens Profile.

### Paste 7 — Desktop sidebar

```text
Using the Book Hunter "Marginalia" design system from this project, design the desktop APP SHELL at 1440 × 900. This is an app, not a website: no marketing header, no tagline bar, no footer.

For now design only the left sidebar, 248 px wide, full height, background #F1E8D8, right border 1 px #E4D9C6, padding 24 px:
- Top: logo (open-book-with-magnifier line icon, 28 px, ink) and wordmark "Book Hunter" in Fraunces 600, 22 px.
- Navigation list, 8 px gap, each item 44 px tall, radius full, 24 px icon + Instrument Sans 500 15 px label: Home (selected: ink fill, cream text and icon), Discover, Shelf Scan, My Library (small count "24" on the right in ink-soft), Profile. Show one unselected item in its hover state (background #E4D9C6).
- Bottom: a storage pill (lock icon + "Saved on this device", 1 px line border, radius full). Below it a profile chip: 36 px circular avatar with initials "AN" on sage #9BB09A, name "Amara" in 15 px semibold, and "Reader profile" in 13 px ink-soft.
Leave the content area to the right empty #FAF5EC for now.
```

**Check:** no footer; Home is clearly selected; labels are visible.
**Fix:** `Remove the footer and any top header bar; keep only the sidebar.`

### Paste 8 — Page header and content area

```text
Now fill the content area to the right of the sidebar. Background #FAF5EC with a very subtle paper grain, max content width 1200 px, padding 48 px.
- Page header: overline "WEDNESDAY, 18 NOVEMBER" (Instrument Sans 600, 12 px, uppercase, ink-soft); H1 "Good evening, Amara" (Fraunces 600, 40 px); to the right of the H1 a Caveat handwritten note in #B8325A, 26 px, "two books on the go", with a loose hand-drawn underline; on the far right an ink primary button "Find a book →".
- Below the header, show placeholder content only as low-contrast #F1E8D8 skeleton shapes: one wide 24-radius hero block, then a row of five 2:3 cover skeletons. The shell must be the focus, not the content.
```

**Check:** the greeting is the strongest element; there is only one primary button.
**Fix:** `Make the H1 the dominant element and lower the skeleton contrast.`

### Paste 9 — Storage pop-over

```text
On the same desktop shell, show the pop-over that opens when the "Saved on this device" pill is clicked. It rises from the pill: background #FFFDF8, radius 16, shadow 0 12 32 rgba(28,26,23,.12), 280 px wide. Title "Where your books are saved" (Instrument Sans 600, 16 px). Body: "Your library and reading taste are stored in this browser on this device. They aren't uploaded or synced." Tertiary link "Learn more". Close × icon button at the top right.
```

**Check:** the wording is calm, not a warning.
**Fix:** `Remove warning icons and red colour; this is information, not an alert.`

### Paste 10 — Tablet icon rail

```text
Create a tablet version of the same shell at 1024 × 768. The sidebar collapses to a 72 px icon rail: the logo icon only at the top, the same five icons centred, Home selected as an ink circle with a cream icon, a tooltip showing "Discover" on the hovered icon, and the avatar circle at the bottom. Same page header with 32 px gutters; the primary button keeps its label. Show a 2 px ink focus ring with a 2 px paper gap on one rail icon.
```

**Check:** every icon-only item has a tooltip.
**Fix:** `Add a visible tooltip and an accessible label to each rail icon.`

---

## Part C — Mobile shell

**Switch Stitch to Mobile mode.**
**Behaviour:** tabs route to their pages; the large title collapses into a small centred title on scroll; the tab bar stays fixed.

### Paste 11 — Mobile top of page

```text
Using the Book Hunter "Marginalia" design system from this project, design the MOBILE APP SHELL for a 390 × 844 phone, at the top of the page.
- Status-bar safe area, then a 56 px top bar on #FAF5EC: small logo icon on the left (ink, 24 px); 36 px circular avatar with initials "AN" on sage #9BB09A on the right.
- Title area with 16 px side gutters: overline "WEDNESDAY, 18 NOVEMBER" (Instrument Sans 600, 12 px, uppercase, ink-soft), H1 "Good evening, Amara" (Fraunces 600, 30/36), and under it a Caveat note in #B8325A, 22 px, "two books on the go", with a hand-drawn underline.
- Placeholder content only as low-contrast #F1E8D8 skeletons: one 24-radius hero block, then a horizontal row of 2:3 covers cut off at the right edge to suggest sideways scrolling.
Leave space at the bottom for a tab bar; do not draw it yet.
```

**Check:** no horizontal page scroll; 16 px gutters.
**Fix:** `Keep 16 px side gutters; only the cover row may scroll sideways.`

### Paste 12 — Bottom tab bar with Scan button

```text
Add the bottom tab bar to this mobile screen. Background #FFFDF8, 1 px top border #E4D9C6, 64 px tall plus the home-indicator safe area. Five items, each a 24 px icon above an Instrument Sans 500 11 px label:
- Home (active: ink icon and label, a small 4 px rose dot above the icon)
- Discover
- Scan (centre: a raised 56 px ink circle with a cream scan-frame icon, sitting 16 px above the bar with a soft shadow; label "Scan" under the bar line)
- Library
- Me
Inactive items are ink-soft #5A5048. Every tap target at least 44 × 44 px. Labels always visible.
```

**Check:** the Scan button is raised and black; labels show under every icon.
**Fix:** `Show text labels under all five tab icons.`

### Paste 13 — Scrolled state

```text
Create a second frame of the same mobile screen, scrolled down. The large title has collapsed into the 56 px top bar, now showing "Home" centred in Instrument Sans 600 17 px, with a 1 px bottom hairline and a translucent blurred cream background. The content scrolls underneath. The tab bar is unchanged.
```

**Check:** both frames sit side by side and match.
**Fix:** `Place the two frames side by side and keep the tab bar identical in both.`

---

## Part D — Pop-ups and shared states

**Switch Stitch back to Web mode** (Paste 14 asks for a phone frame itself).
**Behaviour for all of Part D:**
- Focus is trapped inside a sheet, drawer or dialog and returns to the button that opened it.
- Esc and tapping the dimmed background close them.
- Closing with unsaved changes asks "Discard your changes?".
- Toasts are announced politely to screen readers.
- Reduced-motion users get fades instead of slides.

### Paste 14 — Rating and note sheet (mobile)

```text
Using the Book Hunter "Marginalia" design system from this project, design a mobile frame (390 × 844) showing the REFLECTION bottom sheet for the book "Circe" by Madeline Miller.
- The page behind is dimmed with rgba(28,26,23,.45).
- Sheet from the bottom, background #FFFDF8, top radius 24, a 4 × 36 px drag handle.
- Header: 48 × 72 cover thumbnail, "Circe" (Instrument Sans 600 18), "Madeline Miller" (13 px ink-soft), close × icon button on the right.
- "Your rating": five 40 px stars, four filled marigold #E3A33B, one outlined; helper text "Tap a star again to clear it".
- "Private note": textarea on #F1E8D8, radius 12, 5 lines, filled with "Loved the slow build on Aiaia. The middle drags, but the ending earns it.", counter "86 / 2000" bottom right.
- Footer: tertiary "Cancel" and ink primary "Save reflection".
```

**Check:** stars are marigold; the note is readable.
**Fix:** `Use marigold #E3A33B only for the stars; keep all text ink or ink-soft.`

### Paste 15 — Unchanged and unsaved-changes variants

```text
Add two small variants of the same reflection sheet next to it:
1. Nothing has changed yet: "Save reflection" is disabled (40% opacity).
2. The user tried to close with unsaved changes: an inline confirmation inside the sheet footer reads "Discard your changes?" with a secondary button "Keep editing" and a destructive text button "Discard".
```

**Check:** the disabled state is obvious but the text is still legible.

### Paste 16 — Desktop drawer

```text
Design the same reflection as a desktop right-hand drawer at 1440 × 900: 440 px wide, full height, background #FFFDF8, left radius 24, shadow 0 12 32 rgba(28,26,23,.12), the page behind dimmed. Same content as the mobile sheet; the footer with "Cancel" and "Save reflection" is pinned to the bottom of the drawer.
```

**Check:** the footer stays visible without scrolling.

### Paste 17 — Remove dialog

```text
Design a desktop remove-confirmation dialog: centred card 480 px wide, background #FFFDF8, radius 24, page behind dimmed. Title "Remove “Circe” from your library?" (Fraunces 600, 24 px). Body: "Your rating and private note for this book will be removed too." Actions right-aligned: secondary "Cancel" and destructive "Remove" filled #B3261E with white text. Show the 2 px ink focus ring on "Cancel", which has focus by default.
```

**Check:** default focus is on Cancel, not Remove.
**Fix:** `Put the default focus ring on Cancel.`

### Paste 18 — Toasts

```text
Design a frame of toast examples, stacked at the bottom centre of a desktop page, and the same toasts on a mobile frame sitting 16 px above the tab bar:
(a) ink background, cream text: "Removed “Circe”" + a light rose text button "Undo" + a thin progress line showing 5 seconds;
(b) "Saved to your library" + "View";
(c) error toast with a danger icon: "Couldn't change the status. Your book is unchanged." + "Try again".
Radius 12, 48 px minimum height.
```

**Check:** the Undo button is easy to hit (at least 44 px tall).

### Paste 19 — Empty and error pages

```text
Design two page-level states, each in a desktop and a mobile frame inside the existing app shell:
1. EMPTY: a centred 240 px tall illustration slot (a soft placeholder frame labelled "illustration"), H2 "Your shelf is ready for its first book" (Fraunces 600), one sentence "Search for a title or scan a shelf photo, then save the books you want to keep track of.", ink primary button "Find a book →", secondary button "Scan a shelf".
2. ERROR: the same illustration slot, H2 "Your library couldn't load", sentence "Book Hunter couldn't reach the service that stores your books. Nothing has been lost.", ink primary button "Try again". Never show an error code.
```

**Check:** one primary action each; no error codes.

### Paste 20 — Connection banners

```text
Design two slim banners that sit directly under the top bar of the app shell, background #F1E8D8, info icon, 14 px text, both in a desktop and a mobile frame:
1. "You're offline. Search needs a connection; your saved books are still here."
2. "Can't reach the Book Hunter server on this computer. Is it running?" with a "Retry" text button.
```

**Check:** banners are calm, not red.

---

## Quality review (Phase 7)

The Check and Fix lines after each paste cover the details. After Part D, also review the whole module:

| Area | Question |
|---|---|
| Visual quality | Does it read like a literary magazine rather than a dashboard? |
| Consistency | Same hex values and fonts in every frame? |
| Usability | One obvious primary action per view? |
| Functionality | Undo, disabled Save, discard guard, storage pop-over all present? |
| Hierarchy | Is the page title the strongest element? |
| Responsiveness | Sidebar → rail → tab bar; safe areas; no sideways page scroll? |
| Accessibility | Focus rings visible; 44 px targets; marigold and sage never used for text? |
| Brand | Handwriting used once per screen at most? |

**Risks the pastes already guard against:** Stitch adding a footer or marketing header, inventing social features, swapping fonts, and drifting to its own pinks.

## Next

**Module 1 — First run:** the Welcome screen and the 3-step reading-taste setup, which saves through the existing `PUT /api/v1/taste-profile`. Delivered the same way: numbered single Stitch pastes, with its image prompts in a separate `module-1-images.md`.
