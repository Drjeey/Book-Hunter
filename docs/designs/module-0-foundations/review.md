# Module 0 — Review of the Stitch export and images

**Reviewed:** `C:\Users\hp\Downloads\Book hunter designs` (18 Stitch screens in `stitch_book_hunter_design_system.zip`, plus 14 image files), 18 November 2026.
**Stitch fix pastes:** in this file. **Image fixes:** in [image-prompts.md](image-prompts.md) (Image 5 retry).

## Verdict

The visual language is right: colours, fonts, ink buttons, chips, status pills, the forest hero and the toasts all match the Marginalia system. The problem is **content drift**. Stitch invented features and data that Book Hunter does not have, and some screens dropped the agreed app shell. Those must be fixed before the screens become the reference for building, or the build will copy them.

### Screen by screen

| Screen | Result | Main issues |
|---|---|---|
| Design system board **v3** | ✅ Keep as the master board | Grid card drawn as a wide horizontal card; invented publisher ("Faber & Faber"), page counts ("502 pages") and genre tags on books; genre "Poetry & Essays" (not one of the app's 10 genres); two different styles for a selected taste chip; note claims "Autosaved" and "Markdown supported" (the app does neither) |
| Boards v1, v2, extended, "design system board" | 🗑 Delete in Stitch | Older partial versions. v2 has the Buttons section twice. v3 replaces them all |
| Desktop app shell | ⚠️ Fix | Sidebar is right, but the content area is empty: the page header (Paste 8) and storage pop-over (Paste 9) are missing from this screen. The Library icon looks like a "#" |
| Tablet shell | ❌ Redo | Sidebar did not collapse to a 72 px rail (still 248 px wide); page content runs off the right edge |
| Mobile shell | ⚠️ Fix | "Book Hunter" wordmark squeezed into the top bar and wrapping onto two lines |
| Mobile scrolled | ⚠️ Fix | "Home" appears twice in the top bar |
| Mobile reflection sheet | ⚠️ Fix | Invented genre tag "Fiction / Mythology". Otherwise good: the discard-changes state is there |
| Desktop reflection drawer | ⚠️ Fix | Invented "Reading context" block: edition, publisher, page count, finish date, saved passage. Says "Finished" instead of "Read" |
| Remove dialog | ⚠️ Small fix | Invented "Hardcover, 400p" and genre pill. Focus on Cancel is correct |
| Toasts | ⚠️ Fix | Invented "Annual Goal 2024 · 24/30 books" and "⌘K to search"; Profile is missing from the sidebar; off-palette greens and reds |
| Empty & error states | ⚠️ Fix | "⌘K to search", "Offline Sync Paused", "zero telemetry" claims; sidebar differs from the shell (Profile missing, different icons) |
| Connection banners | ❌ Redo | Dropped the app shell for a top bar with "Library / Shelves / Stats" tabs; mentions cloud sync, Docker, `localhost:3000`, a `book-hunter start` command and automatic syncing. None of this exists. Off-palette blues and greens |
| Generated covers (Piranesi, Overstory, Remains) | Mockup only | Fine on boards. They must never ship: the app always shows the real Open Library cover |

### What the app actually has

Use this list whenever Stitch adds something. Book data has: **title, author, year, cover, and the Open Library link.** The owner adds: **status** (Want to read / Reading / Read / Did not finish), **rating 1–5**, **private note** (≤ 2,000 characters, saved when you press Save) and **date added**.

The app does **not** have:
- genres on books, publisher, edition or page count;
- reading goals, stats pages or saved passages;
- sync, cloud, accounts, a ⌘K command bar or Docker;
- any telemetry claims.

Taste genres are only these 10: Mystery, Thriller, Fantasy, Science fiction, Literary fiction, Romance, Historical fiction, Horror, Biography, Nonfiction.

---

## Stitch fix pastes

Do these **in order, one at a time**, in the same Stitch project. For each one, **select the named screen first**, then paste.

### Fix 1 — Set the ground rules (no screen selected)

```text
Rules for every Book Hunter screen in this project from now on:
1. Book data only shows: title, author, publication year, cover. The owner adds: reading status (Want to read, Reading, Read, Did not finish), a 1–5 star rating, a private note, and the date added. Do not show genres on books, publisher, edition, page count, reading goals, stats, saved passages or quotes.
2. Do not mention sync, cloud, accounts, Docker, servers' ports, keyboard shortcuts like ⌘K, or telemetry.
3. Every app screen uses the same left sidebar: logo + "Book Hunter", then Home, Discover, Shelf Scan, My Library, Profile, with the "Saved on this device" pill and the Amara profile chip at the bottom. On mobile, the same five-tab bar: Home, Discover, Scan (raised), Library, Me.
4. Use only the Marginalia palette colours. No other greens, blues, oranges or reds.
Reply "OK" only; do not change any screen yet.
```

**Check:** Stitch acknowledges without generating anything.

### Fix 2 — Clean up the master board (select: Complete Design System Board v3)

```text
On this board only:
- Remove publisher names, page counts and genre tags from every book card and list row. Under each title show only the author and the year, e.g. "Kazuo Ishiguro · 1989".
- Redraw the "Grid book card" as a vertical card: 2:3 cover on top, then title (max 2 lines), author, and a status dot + label. Keep the hover state with the "Change status" button over the cover.
- In "Favourite genres", replace "Poetry & Essays" with "Mystery", and make every selected taste chip the same style: #F6DDE2 fill, #8E1840 text, check icon.
- In the private note, remove "Autosaved to shelf" and "Markdown supported"; keep only the counter "142 / 2000".
```

**Check:** no genre or page-count text on any book; all selected chips look the same.

### Fix 3 — Desktop shell content (select: Desktop App Shell)

```text
Fill the empty content area of this screen, keeping the sidebar exactly as it is. Page header: overline "WEDNESDAY, 18 NOVEMBER" (Instrument Sans 600, 12 px, uppercase, ink-soft), H1 "Good evening, Amara" (Fraunces 600, 40 px), a Caveat note in #B8325A "two books on the go" with a hand-drawn underline, and an ink primary button "Find a book →" on the far right. Below it, only low-contrast #F1E8D8 skeleton shapes: one wide 24-radius hero block and a row of five 2:3 cover skeletons. Also change the My Library icon to a simple stack-of-books line icon.
```

**Check:** the header sits inside the content area with 48 px padding; the Library icon is books, not "#".

### Fix 4 — Storage pop-over (select: Desktop App Shell)

```text
Add a second version of this screen showing the pop-over open above the "Saved on this device" pill: #FFFDF8 card, radius 16, shadow 0 12 32 rgba(28,26,23,.12), 280 px wide, title "Where your books are saved", body "Your library and reading taste are stored in this browser on this device. They aren't uploaded or synced.", a "Learn more" link, and a close × button.
```

**Check:** calm wording, no warning colours.

### Fix 5 — Tablet rail (select: Tablet App Shell)

```text
Fix this tablet screen (1024 × 768). The sidebar must collapse to a narrow 72 px icon rail: logo icon only at the top, the five nav icons centred in a column, Home selected as a 44 px ink circle with a cream icon, a tooltip "Discover" next to the hovered icon, and the avatar circle at the bottom. The content area now starts right after the 72 px rail with 32 px padding, and everything fits inside 1024 px: the "Find a book →" button and the hero block must not be cut off at the right edge.
```

**Check:** the rail is narrow and nothing is cut off on the right.

### Fix 6 — Mobile top bar (select: Mobile App Shell)

```text
In the top bar, remove the "Book Hunter" wordmark. Keep only the small logo icon on the left and the "AN" avatar on the right. Nothing else changes.
```

**Check:** no text wrapping in the top bar.

### Fix 7 — Mobile scrolled title (select: Mobile App Scrolled State)

```text
In the collapsed top bar, show "Home" once, centred. Remove the second "Home" on the right; keep the logo icon on the left and the avatar on the right.
```

**Check:** "Home" appears only once.

### Fix 8 — Reflection sheet and drawer (select: Mobile Reflection Sheet, then repeat on Desktop Reflection Drawer)

```text
Remove the "Fiction / Mythology" tag under the author. On the desktop drawer, also remove the whole "Reading context" section (reading status card, edition card and saved passage). The panel should contain only: header with cover, title and author; "Your rating"; "Private note" with the counter; and the Cancel / Save reflection footer.
```

**Check:** only rating and note remain; there is no genre tag.

### Fix 9 — Remove dialog (select: Desktop Remove Confirmation Modal)

```text
Remove the "Madeline Miller · Fiction" pill above the title, and in the book preview row remove "(Hardcover, 400p)". The preview shows only the cover, "Circe", the four stars and the note excerpt.
```

**Check:** no edition or genre text.

### Fix 10 — Toasts (select: Toast Notifications)

```text
Inside both frames: remove the "Annual Goal 2024" card and the "Press ⌘K to search" hint. Make the desktop sidebar match the app shell exactly (Home, Discover, Shelf Scan, My Library, Profile, then the storage pill and Amara chip at the bottom). Use only palette colours: success icon #2F6B47, error icon #B3261E, Undo text #F6DDE2. Keep the three toasts as they are.
```

**Check:** no goal card; Profile is in the sidebar; no bright green or red.

### Fix 11 — Empty and error states (select: Empty & Error Page-Level States)

```text
In all four frames: remove the "Press ⌘K to search" box, the "Offline Sync Paused" badge, and every line mentioning telemetry, trackers, local cache or "zero data lost". Make the desktop sidebar match the app shell exactly (Home, Discover, Shelf Scan, My Library, Profile, storage pill, Amara chip). Keep the illustration slot, headline, sentence and buttons.
```

**Check:** the four frames show only the illustration slot, headline, one sentence and the buttons.

### Fix 12 — Redo the connection banners (select: Slim System Banners)

```text
Rebuild this screen inside the standard Book Hunter app shell: the same left sidebar on desktop (Home, Discover, Shelf Scan, My Library, Profile) and the same five-tab bar on mobile. Remove the "Library / Shelves / Stats" top tabs, all cards about sync, daemons, Docker or processes, the "localhost:3000" tag and the "book-hunter start" code. Show only:
1. Offline banner under the page header, #F1E8D8 fill, info icon: "You're offline. Search needs a connection; your saved books are still here." The My Library page shows normally below it.
2. Server banner, same style: "Can't reach the Book Hunter server on this computer. Is it running?" with a "Retry" text button. Below it, the My Library page in its loading-skeleton state.
Use only palette colours.
```

**Check:** both banners sit inside the normal shell; no technical jargon.

### Fix 13 — Tidy the project (no paste)

In Stitch, delete these older boards: *Design System Board*, *Complete Design System Board*, *v2* and *Extended*. Keep **v3** as the only board. When you export again, check that v3's screenshot is full width: the current export saved it as a thin 258 px strip.

---

## Images: review

| File | Result | Notes |
|---|---|---|
| `reader-corner` (+ cutout) | ✅ Approved | On style, no text, lower area empty for the headline, clean cut-out. This is now the style reference for all future illustrations. |
| `paper-grain` | ✅ Approved | Even, neutral, no objects. |
| `mark-underline` | ✅ Approved | |
| `mark-double-underline` | ✅ Approved | |
| `mark-circle` | ✅ Approved | |
| `mark-arrow` | ✅ Approved | |
| `mark-star` | ✅ Approved | |
| `mark-spark` | ⚠️ Retry | It reads as a three-bladed "Y" or propeller rather than a burst. See **Image 5 — retry** in [image-prompts.md](image-prompts.md). |

The approved images (the background-removed versions, trimmed of empty margins) have been copied into [frontend/src/assets/illustrations/](../../../frontend/src/assets/illustrations/) under their planned names. Tracing the marks to SVG is still to do; it can wait until the build stage.

---

## Round 2 — second Stitch export (18 November 2026, 17:11)

**Result: 11 of 13 fixes landed.** The invented content is gone (no goals, ⌘K, sync, Docker, publisher, page counts or genre tags on books). Every screen now uses the same sidebar with Profile, the tablet rail collapses properly, and the banners sit inside the real app shell. The latest screens are saved in [stitch-export/](stitch-export/).

| Fix | Result |
|---|---|
| 1 Ground rules | ✅ Followed across the new screens |
| 2 Master board | ✅ Book lines now read "Kazuo Ishiguro · 1989"; Mystery replaces Poetry; no "Autosaved" or "Markdown". The board's screenshot is now full width |
| 3 Desktop header | ✅ |
| 4 Storage pop-over | ✅ Saved as its own screen |
| 5 Tablet rail | ✅ 72 px rail, nothing cut off |
| 6 Mobile top bar | ⚠️ The wordmark is gone, but so is the **AN avatar** on the right |
| 7 Scrolled title | ✅ "Home" once |
| 8 Reflection sheet and drawer | ✅ Only rating and note. Small issue: the drawer screen also shows the storage pop-over open in the sidebar behind it |
| 9 Remove dialog | ✅ |
| 10 Toasts | ✅ |
| 11 Empty and error | ✅ |
| 12 Connection banners | ✅ Rebuilt in the shell (the second version, `_2`). Small issues: books show decimal ratings like "4.8" (the owner's rating is whole stars 1–5), and the labels "Local cache", "Personal Archive" and "All Shelves" aren't app wording |
| 13 Tidy | ❌ The four old boards and the first banners version are still in the Stitch project |

### Round 2 fix pastes

Same method: select the named screen, then paste.

#### Fix 14 — Bring back the avatar (select: Mobile App Shell)

```text
Add the 36 px circular "AN" avatar (sage #9BB09A background, cream initials) back on the right side of the top bar. Keep the logo icon on the left and no wordmark.
```

**Check:** logo on the left, avatar on the right, nothing in the middle.

#### Fix 15 — One overlay at a time (select: Desktop Reflection Drawer)

```text
Close the "Where your books are saved" pop-over in the sidebar behind the drawer, so only the reflection drawer is open. The sidebar shows just the "Saved on this device" pill and the Amara chip at the bottom.
```

**Check:** only the drawer is open.

#### Fix 16 — Banner details (select: Slim System Banners, the second version)

```text
On every book in both frames, replace the decimal ratings like "4.8" with whole marigold stars (for example ★★★★☆), or no stars if the book is unrated. Remove the "Local cache" label, the "All Shelves" chip and the "Personal Archive" text under Amara; under Amara show "Reader profile" as in the app shell.
```

**Check:** whole stars only; the profile chip matches the shell.

#### Fix 17 — Tidy the project (no paste)

In Stitch, delete *Design System Board*, *Complete Design System Board*, *Complete Design System Board v2*, *Extended Design System Board* and the first *Slim System Banners* screen. Keep v3 and the second banners screen.

### Images, round 2

There's no new spark image yet. **Image 5 — retry** in [image-prompts.md](image-prompts.md) is still to do. Everything else is approved.
