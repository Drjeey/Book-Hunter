# Book Hunter redesign — Phases 1–4: findings and design direction

**Status:** Approved 18 November 2026, with decisions D1–D5 as recommended in §5. Prompts are written module by module, starting with [module-0-foundations/stitch-prompts.md](module-0-foundations/stitch-prompts.md).
**Date:** 18 November 2026
**Inputs:** the two attached reference boards, the current code in `frontend/`, `backend/` and `database/`, the earlier Stitch notes in [archive/v1-pink/stitch-review.md](archive/v1-pink/stitch-review.md), and product knowledge of comparable apps.

---

## 1. Reference analysis (Phase 1)

### Board A: "People who read" onboarding + "Don't miss what your friends are reading"

| Aspect | What it does | Why it works |
|---|---|---|
| Philosophy | An illustrated, editorial feel, like a small independent bookshop or a literary magazine. Warm and human. | It sells the *feeling* of reading, not a database. |
| Colour | Cream paper (~`#F4EEE3`), near-black ink, one hot accent (persimmon orange), dusty pink and sage as supporting tones, and a **deep forest green** block for the immersive panel. | One loud accent on a quiet base. The dark green panel gives depth without needing gradients. |
| Typography | A heavy, high-contrast serif headline ("People who read"). A **handwritten accent line** in orange with a hand-drawn underline. A plain grotesque for body text. A big serif for the clock. | Three voices: editorial authority, a personal note in the margin, and quiet functional text. |
| Illustration | Flat gouache-style figures with black ink linework. Books float around the reader like thoughts. A few tiny "spark" strokes. | The illustration carries the brand, and the UI chrome stays minimal. |
| Components | Full-width **black CTA with an arrow**. Plain text secondary action ("Maybe later"). Cream notification cards with an avatar, a one-line event and a tiny book glyph. Circular avatar row with coloured backgrounds. | Strong primary/secondary contrast. The cards are simple: who, what, when. |
| Layout | A single column. The illustration takes the top ~55%, then headline, support text and CTA. Generous margins. | One idea per screen. |
| Premium cues | Restraint (one accent), real typographic hierarchy, hand-made details (underline, sparks), paper texture. | It looks authored rather than templated. |

### Board B: "Kidory" children's e-book app

| Aspect | What it does | Why it works |
|---|---|---|
| Philosophy | Playful and tactile, with big rounded shapes. | It is easy to scan and friendly to touch. |
| Colour | A warm terracotta/brown backdrop, white cards, saturated illustration colours (green, blue, orange). | Warm brown is calm for long reading. |
| Typography | A heavy rounded grotesque for the brand. Clear H1 on the detail page. A **drop cap** in reader mode. | The drop cap signals "this is a page of a book". |
| Components | Horizontal carousels of large rounded thumbnails. Circular author avatars. **Genre chips** (All / Fantasy / Fiction / Mystery). A detail hero with an illustration bleeding to the edges, a floating round action button and a **stats row** (Read · Loved · Saved). A **segmented control** (Audio / Text). A reading **settings sheet** (brightness, theme swatches, font size stepper, line spacing). Bottom tab bar with icon + label. | Each component does one job and has large touch targets. |
| Layout | Detail page: image → title → chips → stats → description → "see more". | A predictable, scannable order. |
| Premium cues | Consistent corner radius (~24 px), bold illustration, a confident bottom sheet. | The consistency reads as quality. |

### What to adopt, adapt or avoid

| Decision | Principle | How it applies to Book Hunter |
|---|---|---|
| **Adopt** | Cream paper base and near-black ink | Replace today's pink-tinted paper (`#fff8f6`) with a warmer, neutral cream. Pink stops being a background tint and becomes a deliberate accent. |
| **Adopt** | Editorial serif + handwritten margin note + plain sans | A three-voice type system (§4.2). The handwritten voice is used once per screen at most. |
| **Adopt** | Black primary CTA with an arrow; text-only secondary | Primary actions become ink buttons. The brand colour is kept for selection, highlights and the logo. |
| **Adopt** | Illustration for onboarding, empty states and section headers | Empty library, empty search, scan start and taste setup each get a dedicated illustration. |
| **Adopt** | Chips, the stats row, rounded large cards, a bottom sheet for settings | Status filters become chips. A new Book Detail page gets a stats-style row (status · your rating · year). Editors move into sheets. |
| **Adopt** | Drop cap | Used on the private note in Book Detail, so your note reads like a page. |
| **Adapt** | Forest-green immersive panel | Use it for the "Currently reading" hero on Home, and as the dark stage of Shelf Scan (photos read better on a dark surround). |
| **Adapt** | Notification cards ("Maya added a book…") | Book Hunter is private, with no friends or feed. Re-use the *card shape* for "Recently added to your shelf", built only from your own `added_at` data. |
| **Adapt** | Avatar row | Re-use the circular coloured-background shape for genre/theme tokens in your taste profile, not for people. |
| **Adapt** | Kidory's segmented control | Use for Library views (Shelf grid / List) and for Shelf Scan steps. |
| **Avoid** | Social features, follower counts, "1.2M read" stats | The app is single-user and private. Fake social proof contradicts the product. |
| **Avoid** | In-app reading mode, audio, episodes | Book Hunter does not host book text. A reader screen would be a fake feature. |
| **Avoid** | Illustrated covers in place of real ones | Real Open Library covers stay. Illustrations never pose as book data. |
| **Avoid** | Kidory's saturated, childish palette and rounded display font | Too young for an adult reading companion. |
| **Avoid** | Push-notification permission screen | There are no notifications to send. |

---

## 2. Comparable products (Phase 2)

**Method note:** this comparison draws on my working knowledge of these products as of 2026. I did not browse their live apps for this pass. If you want screenshots verified before we commit, I can do that in a follow-up.

| Product | Design strengths | UX strengths | Weaknesses | Ideas worth adopting |
|---|---|---|---|---|
| **The StoryGraph** | Clean, data-forward; mood/pace tags are visible on every book | Recommendations driven by **mood, pace and content warnings**. Stats dashboards. Easy imports. | Visually plain, dense. Charts can feel clinical. | Your taste model (pace, style, avoid-traits) is already StoryGraph-like. Show **"Why this fits you"** chips on books, using pace/style/genres you chose. |
| **Goodreads** | Huge catalog. Recognisable shelf metaphor. | Want-to-read / Reading / Read shelves are a known mental model. Barcode scan. | Dated UI. Ad-heavy. Social noise. Slow. | Keep the familiar **three-shelf + DNF model** (already in your schema). Avoid everything else. |
| **Literal** | Elegant, bookish typography. Good use of whitespace and covers. | Highlights and quotes as first-class objects. Good book pages. | Social focus. Thin on recommendation logic. | A **Book Detail page** with large cover, editorial title and your note set like a pull-quote. |
| **Oku** | Minimal, premium, calm. Covers are the hero. | Very low friction to add a book and set a status. | Few features. Little personalisation. | **One-tap status change** directly on the cover card, instead of a dropdown. |
| **Hardcover** | Modern, colourful. Strong dark mode. | Fast search. Good stats. Flexible lists. | Busy screens. Many features compete for space. | **Instant search** with recent searches, and a clear "already in your library" badge. |
| **Fable** | Polished illustrations. Warm brand. | Gentle onboarding that collects genre interests visually. | Book-club/social first. Upsells. | **Illustrated taste onboarding** with large selectable tiles instead of small chips. |
| **Vivino** *(adjacent: label scanning)* | The camera is the hero. A dark stage. Confident results card. | **Scan → candidate match with confidence → confirm/correct**: exactly your OCR flow, done well. | Can be over-confident on weak matches. | Turn Shelf Scan into a **3-step guided flow** with a dark camera stage and a confirm-each-match review list. Show uncertainty honestly. |
| **Letterboxd** *(adjacent: personal logging)* | Poster-first grids. Distinctive dark brand. | Rating and a short review in one sheet. "Diary" of activity. | Social layer is not relevant here. | A **"Log / reflect" bottom sheet** for rating + note, instead of an inline editor in every card. |
| **Google Lens** *(adjacent: OCR)* | Text overlays drawn on the photo itself. | Tap detected text directly on the image. | Generic look. | Draw **detected text regions on the shelf photo**, so you tap a spine instead of reading raw OCR lines. *(This needs bounding boxes from Tesseract, which it can return. It is a front-end + small API change.)* |

### Improvements that give Book Hunter an edge

Each is tied to an existing feature or data field. Nothing here needs a social layer or invented data.

1. **A Home screen that uses what you already store.** "Currently reading" hero (status = `reading`), "Recently added" (`added_at`), "Up next" (`want_to_read`), and a nudge to finish your taste profile if it is empty. Today, Discover is just a search box.
2. **Book Detail page.** Large cover, metadata, a status control, rating, private note and a remove action, all on one calm page. This lets library cards become clean covers instead of mini-forms.
3. **Status as one-tap chips/segmented control** instead of a native `<select>`.
4. **Reflection sheet** (rating + note) opened from the card or detail page.
5. **Guided Shelf Scan:** *Photo → Read → Match & confirm*, with a stepper, a dark stage, and a review list where each candidate is explicitly confirmed or skipped. This keeps the rule "OCR text never saves a book".
6. **"Why this fits you" chips** on search results, derived only from the taste profile and catalog subjects where available. *(Matching against subjects needs the search API to return subjects. Flagged as P1, not assumed.)*
7. **Honest storage messaging.** In the public build, data lives only in this browser. A small, calm "Saved on this device" indicator, not a scary banner.
8. **Taste profile as an illustrated setup flow** the first time, then a compact editor afterwards.

The handoff names a **bookstore session, Bookstore Mode, recommendations and budget planning** as the next product phases. None of these exist in code yet. I suggest we design them as a later module, after their data contracts are defined (see §5).

---

## 3. Application audit (Phase 3)

The audit is from source code and docs. I did not run the app in a browser for this pass.

### 3.1 What exists today

| Screen (hash route) | Functionality to preserve | Data / API |
|---|---|---|
| **Discover** `#discover` | Search by title or author; paged results; loading, empty, no-match and error-with-retry states; Save to library; "already saved" awareness; link to the Open Library record | `GET /api/v1/books?query&page` → `POST /api/v1/library` |
| **Shelf Scan** `#scan` | Choose a JPEG/PNG/WebP (≤ 8 MB, camera capture on phones); preview; Replace/Remove; upload (local) or browser OCR (public); raw OCR text with copy; choose/correct one of up to 8 lines; search the catalog; show up to 6 matches; **explicit save**; "no legible text" guidance | `POST /shelf-images`, `POST /shelf-images/:id/ocr`, then search and save |
| **My Library** `#library` | Status filters with counts (All, Want to read, Reading, Read, Did not finish); change status; 1–5 rating; private note ≤ 2,000 chars; remove (browser `confirm()`); cover fallback; loading, empty, filtered-empty and error states | `GET/POST /library`, `PATCH /library/:id`, `PATCH /library/:id/reflection`, `DELETE /library/:id` |
| **Reader Profile** `#profile` | Display name (required) and optional avatar in IndexedDB; Save disabled until edits; Cancel; validation | IndexedDB only |
| **Reading taste** (inside Profile) | Up to 5 genres (10 options), 5 themes (8), 5 traits to avoid (6); pace (any/slow/balanced/fast); style (any/direct/lyrical); twist interest and psychological depth 1–5 | `GET/PUT /api/v1/taste-profile` |

**Roles:** one owner and no authentication. **Two storage modes:** local (Node + PostgreSQL) and public Netlify (IndexedDB in this browser). The redesign must not change how either mode works.

### 3.2 Problems to fix

| # | Problem | Evidence | Fix in the redesign |
|---|---|---|---|
| 1 | **No home or overview.** The app opens on a search form. Your library and taste data are never surfaced together. | `App.tsx` defaults to Discover | New **Home** screen built from existing data |
| 2 | **Library cards double as forms.** Status select, rating, note editor and remove all sit inside every card. | `BookLibrary.tsx` | Clean cover cards + **Book Detail** + **Reflection sheet** |
| 3 | **No book detail page.** There is no place to see one book properly. | No route exists | New `#book/:id` screen |
| 4 | **Native `<select>` for status, and `window.confirm()` for removal.** These break the visual language and look different on every OS. | `BookLibrary.tsx:81, 183` | Segmented status control; designed confirmation dialog with Undo toast |
| 5 | **Shelf Scan is one long page** showing raw OCR text, which is technical. | `OcrReview.tsx`, `OcrBookMatcher.tsx` | 3-step guided flow; raw text moved behind "Show extracted text" |
| 6 | **Reading taste is buried under the profile form.** | `ProfilePage.tsx` | Its own section/tab, plus a first-run setup flow |
| 7 | **Website chrome in an app:** tagline in the header, marketing footer. | `App.tsx` | App shell: sidebar on desktop, tab bar on mobile, no footer |
| 8 | **Pink is used as a background tint and as the action colour**, so the UI reads monochrome, which the original Stitch brief warned against. | `index.css` tokens | Neutral cream base; ink actions; raspberry as a precise accent |
| 9 | **System fonts** (Georgia / Segoe UI) | `index.css` | Defined web type system (§4.2) |
| 10 | **Weak cover fallback** (a single letter "B") | `BookLibrary.tsx:25` | Generated "typeset cover": title and author on a colour from the palette |
| 11 | **Storage behaviour is explained in long paragraphs** | README / UI copy | A short "Saved on this device" / "Saved on your computer" indicator with an info popover |

### 3.3 Missing interface states to design

- Search: recent searches, typing/debounce, results partly loaded ("Load more" loading), the provider being slow.
- Save: saving, saved (with "View in library"), already in library, failed.
- Library: sort (recently added / title / rating), a long-title layout, a book with no cover or author.
- Detail: note at 2,000 characters, unsaved-changes guard, remove → Undo.
- Scan: camera denied, HEIC selected (unsupported, so explain and offer conversion advice), file > 8 MB, OCR first-run language download, OCR running, no text, matches found, no matches, all candidates reviewed.
- Profile: first-run (empty), avatar too large or wrong type.
- Global: offline (PWA), backend unreachable in local mode.

### 3.4 Proposed information architecture

```
Desktop: left sidebar             Mobile: bottom tab bar (5)
─────────────────────────         ──────────────────────────
Home            #home             Home · Discover · [Scan] · Library · Me
Discover        #discover                       ↑ raised centre action
Shelf Scan      #scan
My Library      #library  → Book Detail #book/:id
Profile         #profile  → Reading taste #profile/taste
```

Hash routing stays, so Netlify static hosting is unaffected.

### 3.5 Screen inventory for Phase 5

| Module | Screens | New or redesigned |
|---|---|---|
| 0. Foundations | Design system sheet; App shell (sidebar, tab bar, page header, toasts, dialogs, sheets) | Redesigned |
| 1. First run | Welcome (1 screen); Taste setup flow (3 steps: genres & themes → pace & style → avoid) | **New** (uses existing taste API) |
| 2. Home | Home: populated, new user, loading, error | **New** |
| 3. Discover | Search idle (recent searches + taste-led suggestions), results, no matches, error, saving/saved states | Redesigned |
| 4. Library | Shelf grid, list view, filtered-empty, empty, loading, error | Redesigned |
| 5. Book Detail | Detail; Reflection sheet; Remove dialog + Undo toast | **New** |
| 6. Shelf Scan | Step 1 Photo (idle, selected, invalid file, camera denied); Step 2 Read (OCR running, first-run download, no text); Step 3 Match & confirm (candidates, no matches, all done) | Redesigned |
| 7. Profile | Profile & storage info; Reading taste editor (compact) | Redesigned |
| 8. Later (not now) | Bookstore session, Bookstore Mode, recommendations, budget planner | Deferred until data contracts exist |

---

## 4. Design system: "Marginalia" (Phase 4)

**Concept:** a reading companion that feels like a well-kept notebook inside a good independent bookshop. It uses cream paper, black ink, a raspberry pencil for your own marks, and forest-green shelves. Editorial, warm, private.

### 4.1 Colour

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FAF5EC` | App background |
| `paper-deep` | `#F1E8D8` | Sunken areas, input fields, skeletons |
| `card` | `#FFFDF8` | Cards, sheets, dialogs |
| `ink` | `#1C1A17` | Primary text, **primary buttons**, active tab |
| `ink-soft` | `#5A5048` | Secondary text (≈ 7:1 on paper) |
| `line` | `#E4D9C6` | Hairline borders and dividers |
| `rose` | `#B8325A` | **Brand accent:** logo, selection, active filter, links, handwritten notes (≈ 5.3:1 on paper) |
| `rose-deep` | `#8E1840` | Rose hover/pressed, rose text on `rose-wash` |
| `rose-wash` | `#F6DDE2` | Selected-chip fill, highlight behind a phrase |
| `forest` | `#1F3B2E` | Immersive panels: Currently-reading hero, scan stage (cream text ≈ 12:1) |
| `forest-soft` | `#2E5240` | Raised cards on forest |
| `sage` | `#9BB09A` | Supporting illustration tone, "Read" status dot |
| `marigold` | `#E3A33B` | Star ratings, the single warm spark in illustrations. **Never text on paper.** |
| `danger` | `#B3261E` | Errors, destructive actions |
| `success` | `#2F6B47` | Saved, confirmed |

**Status colour key** (always paired with a label or icon, never colour alone): Want to read = rose · Reading = forest · Read = sage · Did not finish = ink-soft.

**Dark mode:** paper becomes `#161412`, cards `#211E1B`, ink becomes `#F3ECDF`, rose lifts to `#E46A8E`, and forest stays as the immersive tone. Design light first and dark as a variant in Phase 5.

**Why keep raspberry rather than the reference orange:** your existing brand and earlier Stitch brief chose pink as the signature. Raspberry next to forest green is a classic rose-and-leaf pairing and sits naturally with the references' cream, ink and green. Orange survives only as `marigold` in stars and illustrations. *(See open decision D1.)*

### 4.2 Typography (all on Google Fonts, all available in Stitch)

| Role | Font | Size / line-height (desktop → mobile) | Use |
|---|---|---|---|
| Display | **Fraunces** 600, optical size high, soft | 56/60 → 40/44 | Welcome headline, Home greeting |
| H1 | Fraunces 600 | 40/46 → 30/36 | Page titles |
| H2 | Fraunces 600 | 26/32 → 22/28 | Section titles, book titles on Detail |
| H3 | Instrument Sans 600 | 18/24 | Card titles, sheet titles |
| Body | **Instrument Sans** 400 | 16/24 | All interface text |
| Small | Instrument Sans 500 | 13/18 | Metadata, helper text, chip labels |
| Overline | Instrument Sans 600, +0.08em, uppercase | 12/16 | Section eyebrows ("CURRENTLY READING") |
| Margin note | **Caveat** 600, in `rose` | 24–28 | One personal accent per screen ("your next favourite?"), with a hand-drawn underline SVG |
| Note body | Fraunces 400 italic | 18/28 | Your private note on Book Detail (with a drop cap) |

Text measure is capped at 68 characters. Never set Caveat below 20 px or use it for anything you need to read to complete a task.

### 4.3 Space, shape, depth

- **Spacing scale:** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96. Page gutter 16 px on mobile, 32 px on tablet, 48 px on desktop. Max content width 1200 px.
- **Radius:** 8 (inputs, small chips) · 16 (cards) · 24 (sheets, hero panels) · full (pills, avatars, tab action).
- **Borders over shadows.** Cards use a 1 px `line` border. Only floating layers (sheets, dialogs, toasts, the raised scan tab) get a soft shadow: `0 12px 32px rgba(28,26,23,.12)`.
- **Book covers** are always 2:3, radius 6, with a 1 px inner line and a tiny spine shadow on the left edge.
- **Texture:** a subtle paper-grain overlay (2–3 % opacity) on `paper` and `forest` only.

### 4.4 Iconography and imagery

- **Icons:** a rounded 1.75 px line set at 24 px (Phosphor "regular" or Lucide), ink-coloured, with a rose fill for the active state. The existing book-and-magnifier logo is kept and redrawn in the same stroke weight.
- **Illustration:** flat gouache texture, black ink contour lines, a limited palette (cream, ink, rose, forest, sage, marigold), small hand-drawn "spark" marks. People are adults of varied ages and skin tones, shown reading, browsing or shelving. Used only for welcome, empty states, the scan intro and taste setup.
- **Photography:** none by default. The only photograph is the user's own shelf photo.
- **Covers:** always real Open Library covers. If missing, use a **typeset cover**: title in Fraunces and author in Instrument Sans on a palette colour picked from the title.

### 4.5 Components

| Component | Specification |
|---|---|
| **Sidebar (desktop ≥ 1024)** | 248 px, `paper-deep`. Logo at the top. 5 items with icon + label; active = ink pill with cream text. Storage indicator and profile avatar at the bottom. Collapses to a 72 px icon rail at 768–1023. |
| **Tab bar (mobile < 768)** | 5 items, icon + label, 64 px plus safe area, `card` with top hairline. Scan is a raised 56 px ink circle in the centre. |
| **Page header** | Overline + H1 + optional one-line description + right-aligned primary action. No marketing taglines. |
| **Buttons** | Primary: ink fill, cream text, 48 px tall, radius 12, optional trailing arrow. Secondary: 1.5 px ink outline. Tertiary: text with underline on hover. Destructive: danger outline (fill only inside a confirm dialog). Disabled: 40 % opacity + `not-allowed`. All ≥ 44×44 px touch target. |
| **Inputs** | 52 px, `paper-deep` fill, radius 12, label above, helper below. Focus: 2 px ink ring with a 2 px paper offset. Error: danger border + icon + message. |
| **Search bar** | 56 px pill, leading magnifier, clear button, trailing ink "Search" button on desktop (icon-only on mobile). Recent searches dropdown. |
| **Chips** | Filter chip: 36 px, outline; selected = `rose-wash` fill + `rose-deep` text + check icon. Count badge inside. Taste chip: same, with a "5 max" counter in the section label. |
| **Segmented control** | Ink track outline; selected segment ink fill. Used for status (4 options), view toggle, and pace/style. |
| **Book card (grid)** | Cover, then title (2 lines max) and author (1 line). Status dot+label below. Hover: lifts 4 px; quick-action button "Change status" appears. Whole card links to Detail. |
| **Book row (list / search result)** | 64×96 cover, title, author, year, "In your library" badge or Save button on the right. |
| **Hero panel** | `forest` surface, radius 24, cover on the right tilted 4°, overline in sage, title in cream Fraunces. |
| **Stats row** | 3–4 cells separated by hairlines: label (small) over value (H3). |
| **Bottom sheet / side drawer** | Mobile: sheet from bottom, radius 24 top, drag handle. Desktop: 440 px right drawer. Used for Reflection and status. |
| **Dialog** | 480 px, card, radius 24. Title, one sentence, actions right-aligned with destructive on the right. |
| **Toast** | Ink background, cream text, bottom-centre (above the tab bar on mobile), 5 s, optional **Undo**. |
| **Stepper** | 3 numbered dots joined by a line; current = ink, done = rose check. Labels below. |
| **Storage indicator** | Small pill: lock icon + "Saved on this device" (public) or "Saved on your computer" (local). Opens a popover explaining in two sentences. |
| **Empty state** | Illustration (≤ 240 px tall), H2, one sentence, one primary action. |
| **Loading** | Skeletons in `paper-deep` with a slow shimmer (disabled under reduced motion). Covers skeleton at 2:3. |
| **Error** | Inline: danger icon + plain sentence + Retry. Page-level: illustration + "Try again". Never show raw status codes. |

### 4.6 Interaction and motion

- **Durations:** 120 ms (hover/press), 200 ms (chips, toggles), 280 ms (sheets, drawers), 400 ms (page transitions, hero). Easing `cubic-bezier(.2,.8,.2,1)`.
- **Hover:** cards lift 4 px with the border darkening to `ink-soft`. Buttons darken 8 %. Links get the underline.
- **Press:** scale to 0.98.
- **Selection:** chips fill with `rose-wash` and the check icon draws in.
- **Save to library:** the button morphs into "Saved ✓", and a small cover thumbnail flies toward the Library tab (desktop sidebar or mobile tab), whose count pulses once.
- **Status change:** optimistic update with a toast. On failure, revert and show an inline error.
- **Remove:** dialog, then a toast with Undo for 5 s.
- **Scan:** a scanning line sweeps the photo while OCR runs. Detected text regions fade in as rose outlines.
- **Reduced motion:** all movement becomes opacity fades and the shimmer stops.
- **Focus:** always visible 2 px ink ring. Never removed.

### 4.7 Responsive rules

| Width | Navigation | Library grid | Detail layout |
|---|---|---|---|
| < 600 | Tab bar | 2 columns | Stacked: cover, then info |
| 600–1023 | Tab bar (≤ 767) / icon rail (≥ 768) | 3–4 columns | Stacked, cover beside title |
| ≥ 1024 | Sidebar | 5–6 columns | Two columns: cover 320 px left, content right |

---

## 5. Open decisions before Phase 5

| # | Decision | My recommendation |
|---|---|---|
| D1 | **Accent colour:** keep raspberry (continuity with your existing brand and Stitch history) or switch to the references' persimmon orange? | **Keep raspberry**, with orange used only as `marigold` in stars and illustrations. |
| D2 | **New screens:** add Home and Book Detail? They need only a new route and existing data, with no backend change. | **Yes, both.** |
| D3 | **Future modules** (bookstore session, Bookstore Mode, recommendations, budget planner): design now, or after their data contracts? | **After.** Designing them now would mean inventing behaviour the app does not have. |
| D4 | **Shelf Scan with tap-on-photo text regions** needs OCR bounding boxes from the API, a small backend change. Design for it now? | **Design the 3-step flow for the current API first**, and include the tap-on-photo version as a marked "next" variant. |
| D5 | **Dark mode** in Phase 5? | Light first. Dark variants for Home, Library and Detail at the end of Phase 5. |

Once these are settled, Phase 5 begins with **Module 0 (design system + app shell)** as the first Stitch prompt, so every later screen inherits it. Then Phase 6 image prompts follow module by module.
