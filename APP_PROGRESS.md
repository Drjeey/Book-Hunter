# Book Hunter — shared development progress

**Purpose:** This is the shared handoff log for Codex, Claude, and future coding sessions. Read it together with `git status` before changing the app. Append a dated entry after each meaningful implementation. Keep completed work, checks, open issues, and the next step explicit. Do not replace another assistant's entry or claim a feature is verified because it merely compiles.

**Project root:** `C:\Users\hp\Documents\PROJECTS\BOOK HUNTER`  
**Deployment preference:** Finish and check changes locally before spending Netlify deployment builds. A Git push can trigger a Netlify build. Do not push as part of routine local development.  
**Earlier detailed audit:** [HANDOFF.md](HANDOFF.md). It describes the state as of 18 November 2026 and may become stale; this log records later changes.

## Current state — 22 November 2026

- Local app: React frontend, Node API, PostgreSQL for library and taste; Open Library catalog search. Public Netlify build uses IndexedDB for the library and taste, and a Netlify function for catalog search.
- Design source: [docs/designs/README.md](docs/designs/README.md), [redesign-direction.md](docs/designs/redesign-direction.md), and the Module 0 Stitch exports. The new design is named **Marginalia**. Raspberry pink remains the accent.
- Implemented in React this session: Module 0 color/type tokens and responsive navigation shell; a data-backed Home page; a storage explanation that reflects local versus public storage. Existing Discover, Shelf Scan, Library, and Profile workflows remain in place.
- Design status: the Module 0 Stitch reference still has a few noted fixes. Module 1 now has 13 labeled Stitch exports and five labeled image pairs, awaiting full quality review and React implementation. Home, Discover, Library, Shelf Scan, and Profile have not all received screen-specific redesigns. Avoid treating Stitch sample people, books, statistics, or features as real app data.
- Repository status at the start of this session: `main` was one commit ahead of `origin/main`; the user had staged design-archive renames and an unstaged ZIP change, plus untracked design files. Preserve those changes. This session adds source changes locally and does not push.

## 2026-11-22 — Codex: Marginalia foundation in React

**Changed**

- `frontend/src/App.tsx`: replaced the website header/footer with a desktop sidebar, tablet icon rail, mobile top bar and five-item tab bar. Added `#home` as the default route, live profile chip, live library count, and a storage information popover. Existing feature screens are still routed without changes to their API contracts.
- `frontend/src/HomePage.tsx`: added a Home page based on the owner's actual saved books. It shows a currently-reading hero when available, counts, recent covers, and a useful empty state. It does not invent books or reading goals.
- `frontend/src/Marginalia.css` and `frontend/src/index.css`: added the Module 0 layout, responsive rules, and cream/ink/raspberry/forest tokens. `frontend/index.html` loads Fraunces, Instrument Sans, and Caveat with fallbacks; `frontend/vite.config.ts` updates the PWA theme colors.
- `frontend/src/ProfilePage.tsx`: emits `bookhunt:profile-updated` after save, so the shell name/avatar refreshes.
- `README.md`: points the next developer to this progress log.

**Verified**

- `cd frontend; npm.cmd run build` passed TypeScript and Vite/PWA generation on 22 November 2026.
- `cd frontend; $env:VITE_PUBLIC_SITE='true'; npm.cmd run build` passed the public-mode build.
- `cd frontend; npm.cmd test` passed 2/2 existing tests. `cd backend; npm.cmd test` passed 4/4, and `npm.cmd run check` passed. These tests do not cover the new shell or Home page.
- The Vite development server started at `http://127.0.0.1:5173/` in public mode. Browser automation could not reach the loopback address (`net::ERR_CONNECTION_TIMED_OUT`), so rendered UI behavior remains unverified.

**Still to check**

- Run the app in a browser at desktop, tablet, and mobile widths; check all five routes and navigation, Home with empty and populated libraries, profile avatar updates, storage popover, and keyboard focus. The build passing is not a browser test. Browser automation in this session could not reach localhost.
- Check local mode with PostgreSQL running and public mode with `VITE_PUBLIC_SITE=true`; make sure each storage explanation matches its actual data location.
- Continue the per-screen redesign module by module. The Module 0 exports include sample-only details and pending Stitch fixes listed in [review.md](docs/designs/module-0-foundations/review.md). The current feature screens still contain some earlier styling and hardcoded colors.
- Consider adding focused UI tests once the shell and Home are visually confirmed. No new tests were added for this reversible UI increment.

**Next recommended step:** Start the local backend and frontend, visually inspect the new shell and Home at several viewport widths, fix any layout or route issue, then proceed to Module 1 when its designs are finalized. Do not deploy yet.

## 2026-12-22 — Claude: remaining screens and product features built

**Changed**
- Screens (Marginalia, built from the direction doc and Module 4 prompts, not from Stitch exports): Home, Discover, guided Shelf Scan (Photo → Read → Match), My Library (shelf/list, chips, sort), new Book Detail (`#book/<id>`, rating and note drawer, remove with Undo), Profile with a Reading taste tab (`#profile/taste`).
- New features: "For you" suggestions (`src/logic/recommend.ts`), Store Visit with budget, basket and Bookstore Mode (`#store`), backup download and restore (`src/backup.ts`).
- Backend: migration `004_store_visits.sql`, `GET /api/v1/visits`, `PUT`/`DELETE /api/v1/visits/:id`, catalog results now include `subjects`.
- Styles: `BookHunt.css` replaced by `base.css` and `features.css`. Page components moved to `src/pages/`.
- Removal is delayed 6 seconds for Undo; closing the app inside that window keeps the book.

**Verified**
- `frontend`: `npm test` 9/9, `npm run build` passed. `backend`: `npm run check`, `npm test` 6/6, `npm run migrate` applied 004 to the local database.
- Browser, public mode: search, suggestions, save, status change and Undo, rating and note, remove and Undo, store visit and finish, scan of a generated three-title image through to matches, backup download and restore, phone width with no sideways scroll on Home, Profile and Library.
- Local mode: visit routes by curl, server OCR route, Home and Store render against PostgreSQL. The owner's library was only read.

**Unverified or not done**
- A real shelf photo. Only a clean generated image was read.
- Keyboard-only pass, tablet width, installed/offline PWA, onboarding photo upload.
- Dark mode, and drawing detected text regions on the photo (both marked "later" in the direction doc).
- A hosted private backend with sign-in. The Node API still binds to 127.0.0.1 only.
- Logic tests import `.ts` files directly, which needs Node 22.18 or newer.

**Next step:** try Shelf Scan on a real shelf photo.
**Git/deployment:** uncommitted on `main`; not pushed or deployed.

## Entry template for the next session

### YYYY-MM-DD — Assistant/person: short description

**Changed:** Files and observable behavior.  
**Verified:** Exact commands or manual flows, and their outcomes.  
**Unverified or blocked:** What remains uncertain and why.  
**Next step:** One concrete action.  
**Git/deployment:** Whether changes are committed, pushed, or published.

## 2026-11-22 — Codex: labeled Module 1 designs

**Changed:** Matched five supplied Gemini illustrations to Module 1 image prompts 1–5, copied the original JPEGs to `docs/designs/module-1-first-run/image-originals/` and transparent PNG cutouts to `frontend/src/assets/illustrations/`, and extracted 13 corresponding Stitch `code.html`/`screen.png` pairs into numbered `stitch-export/` folders. Added [the mapping](docs/designs/module-1-first-run/README.md) and updated [the design index](docs/designs/README.md). One extra open-book illustration from the ZIP is labeled `extra-unassigned-line-art`; it has no matching prompt.

**Verified:** All 13 numbered export folders contain both files. Each cutout is 1024 × 1024 with transparent corner pixels. The supplied Downloads files remain in place. This is asset labeling; the screens have not been fully quality-reviewed or built in React. A spot check found illustration placeholders in Welcome/All set and an overclaim about adding several books at once in All set; details are in the Module 1 mapping.

**Next step:** Review Module 1 screens against each prompt's Check/Fix notes, then implement the first-run flow in React when approved. Keep the earlier request to finish locally before deployment.

## 2026-11-22 — Codex: Module 1 first-run flow in React

**Changed:** Added `frontend/src/FirstRun.tsx` and `FirstRun.css` for Welcome, required display name with optional PNG/JPEG avatar (2 MB limit), three optional taste steps, retryable preference save, and Done. The flow uses the labeled Module 1 illustrations and existing `profileStorage.ts`/`tasteClient.ts`. `App.tsx` loads the saved profile before choosing between onboarding and the normal shell; an existing display name skips onboarding. `tasteClient.ts` exports its existing options and empty profile for the setup form. Fixed the Done text so Shelf Scan does not claim it adds several books at once. No backend contract changed.

**Verified:** `cd frontend; npm.cmd run build` passed TypeScript and the Vite/PWA build. `cd frontend; $env:VITE_PUBLIC_SITE='true'; npm.cmd run build` passed the public-mode build. `cd frontend; npm.cmd test` passed 2/2 existing Netlify search tests. These tests do not exercise the onboarding UI.

**Unverified:** Browser interaction, responsive layouts, IndexedDB photo/name persistence, local PostgreSQL preference saving, and failure/retry UI need manual checks. The previous local browser automation attempt could not reach localhost. `git status` in this sandbox reports dubious ownership; use `git -c safe.directory='C:/Users/hp/Documents/PROJECTS/BOOK HUNTER' ...` to inspect without changing global Git config.

**Next step:** Start the frontend (and backend/PostgreSQL for local mode), clear only the browser's `book-hunt` profile store in a test browser, and walk Welcome → Name → Love → Read → Avoid → Done at mobile and desktop widths. Verify the saved name suppresses onboarding on reload, then test public mode. Keep work local until the owner chooses to deploy.

**Git/deployment:** Source changes remain local and uncommitted; no push or Netlify deployment was made.

## 2026-11-22 — Codex: local public-mode book search

**Changed:** `frontend/vite.config.ts` now serves `/api/v1/books` through the existing `backend/src/books/search.js` during local Vite development when `VITE_PUBLIC_SITE=true`. The same search logic already powers the Node backend and Netlify function. Local non-public mode still proxies `/api` to port 8000. This fixes the `ECONNREFUSED 127.0.0.1:8000` error when searching in the frontend-only local preview.

**Verified:** Public frontend build passed; frontend tests passed 2/2. Vite started with `VITE_PUBLIC_SITE=true` on port 5190 and loaded the new config. An HTTP probe to local loopback did not return in this sandbox, so a successful live search response remains unverified here.

**Next step:** Restart the owner's Vite process with `Ctrl+C` then `npm.cmd run dev`, and repeat the search. In public mode, search needs internet access to Open Library but no local Node backend or PostgreSQL. Do not deploy yet.

## 2026-11-22 — Claude: handoff verification and first browser walkthrough

**Changed:** No app source changed. `.claude/launch.json` gained a `frontend-public` entry that starts Vite in public mode on `http://127.0.0.1:5190` (it runs `set VITE_PUBLIC_SITE=true&& npm.cmd run dev -- --host 127.0.0.1 --port 5190 --strictPort` in `frontend/`). This entry was used for the browser check below.

**Verified against the code:** `main` and `origin/main` both point to `f70c571`, according to the local tracking ref (no fetch was run). The working tree was clean at the start. The commit contains the shell (`App.tsx`, `Marginalia.css`), `HomePage.tsx`, `FirstRun.tsx`/`FirstRun.css`, the `tasteClient.ts` exports, the Vite public-mode search middleware, and the design assets, as the earlier entries describe.

**Checks run (all passed):**
- `cd frontend; npm.cmd run build`
- `cd frontend; $env:VITE_PUBLIC_SITE='true'; npm.cmd run build`
- `cd frontend; npm.cmd test` (2/2)
- `cd backend; npm.cmd run check`
- `cd backend; npm.cmd test` (4/4)

Local Node is v26.5.0; Netlify targets Node 22.

**Browser walkthrough, public mode (built-in browser pane, fresh `localhost:5190` storage):**
- **Mobile 390 × 844:** Welcome → Name ("Test Reader") → Love → Read → Avoid → Save → Done all work. Continue stays disabled until a name is entered. The five-genre limit disables the other chips and shows the hint.
- **Persistence:** after a full reload, onboarding is skipped and Home greets "Good afternoon, Test". The storage pill reads "Saved on this device". Profile shows all saved taste choices: 5 genres, Love, Balanced, twists 4 of 5, and the two avoid traits.
- **Desktop 1440 × 900:**
  - `GET /api/v1/books?query=Piranesi` through the Vite middleware returned 200 with 20 Open Library results, and the covers loaded.
  - "Add to My Library" saved the book, and the sidebar count updated to 1.
  - Changing its status to Reading made Home show the forest "Currently reading" panel, the counts (1/1/0) and the "Recently added" row.

The test data exists only in the preview pane's own storage for `localhost:5190`, not in the owner's browser.

**Bugs found (not yet fixed):**
1. **Grey background.** `Marginalia.css` sets the opaque grey `paper-grain.png` directly as the `.site-workspace` background, so every app page looks grey instead of cream. The grain should be a faint overlay (for example a pseudo-element at about 3% opacity), or be removed. The 630 KB image is also heavy for a background.
2. **Welcome text clipped on mobile.** The intro sentence is cut off behind the footer at 390 × 844 ("…keep a private" is the last visible text).
3. **Text symbols instead of icons.** Onboarding uses text glyphs: "♧" for the privacy lock, "▤" for the logo and "▣" for the photo picker. They should be the real SVG icons used elsewhere.
4. **Steps open mid-scroll.** Moving to the next onboarding step keeps the previous scroll position, so a new step can open partly scrolled. It should scroll to the top on each step change.
5. **Two quick taste taps can lose one.** Two chip taps in the same instant lose the first one, because `ChoiceGroup` builds from a stale `values` closure. A functional state update would fix it. This is unlikely by hand but cheap to fix.
6. **Duplicate primary button.** Home's empty state shows two primary "find" buttons ("Find a book" in the header and "Discover books" in the card).

**Still unverified:**
- Local mode with PostgreSQL and the Node API.
- Shelf Scan OCR.
- Photo upload in onboarding.
- The failed-save → "Try again" path.
- Tablet width (768–1023).
- Desktop layout of onboarding.
- Keyboard focus order.
- The storage pop-over.
- Removing a book.

**Next step:** fix bugs 1–6 above as one small, reversible UI increment, re-run the five checks and the same browser walkthrough, then check local mode with PostgreSQL.

**Git/deployment:** Nothing committed, pushed or deployed in this session.

## 2026-11-22 — Claude: fixes for the six UI bugs from the walkthrough

**Changed:**
1. **Background:** `Marginalia.css` lays the paper grain over the cream background as a `::before` layer at 6% opacity (multiply), instead of using the opaque grey image as the background. `FirstRun.css` does the same for the onboarding art panel, which also fixes the desktop Welcome/Done forest panels that the grey image was covering.
2. **Welcome fits on phones:** the mobile Welcome and Done illustrations are smaller and sit higher, and their footer is no longer sticky, so the intro sentence is fully visible at 390 × 844.
3. **Real icons:** new `frontend/src/icons.tsx` holds the shared `BookHuntMark`, `LockIcon` and `CameraIcon`. Onboarding uses them in place of the "▤", "♧" and "▣" text symbols. `App.tsx` now imports the logo and lock from there instead of defining its own copies.
4. **Steps open at the top:** `FirstRun.tsx` scrolls to the top whenever the step changes.
5. **Quick taps:** taste chips now toggle from the latest state (`toggleChoice`), so two quick taps no longer overwrite each other. The 5-item limit is also enforced inside the update.
6. **One primary button:** `HomePage.tsx` shows the header "Find a book" button only when the library has books. The empty state keeps its single "Discover books" action.

No API, storage or data contract changed.

**Checks run (all passed):**
- `cd frontend; npm.cmd run build`
- `cd frontend; $env:VITE_PUBLIC_SITE='true'; npm.cmd run build`
- `cd frontend; npm.cmd test` (2/2)
- `cd backend; npm.cmd run check`
- `cd backend; npm.cmd test` (4/4)

**Browser re-check, public mode (built-in browser pane, `frontend-public` on port 5190):** I first deleted only my own test databases from the preview pane's storage for `localhost:5190`.
- **Welcome at 390 × 844:** the whole sentence is visible, and the logo and lock are SVG icons.
- **Name step:** shows the camera icon.
- **Quick taps:** two chip clicks in the same instant leave both Mystery and Thriller selected.
- **Step scroll:** scrolled to 500 px on Step 2 at 390 × 600, then Continue → Step 3 opened at the top.
- **Save:** Save and finish → Done → Go to Home all work.
- **Background:** Home's workspace is cream `rgb(250, 245, 236)` with the 0.06 grain layer.
- **Empty state:** there is only one primary button ("Discover books").
- **Layout:** no sideways overflow at 390 px. The tablet rail renders cream at the pane's own width.

**Still unverified:**
- Local mode with PostgreSQL.
- Shelf Scan OCR.
- Photo upload.
- The failed-save path.
- Keyboard focus order.
- Removing a book.
- Desktop onboarding at a full 1440 px.

The 630 KB grain image is still loaded; it could be made smaller later.

**Next step:** check local mode with PostgreSQL running (save, change status, rate, note, remove, and taste saved through the API), then begin the next screen module.

**Git/deployment:** Committed on branch `fix/marginalia-browser-check` and fast-forwarded into local `main`. Local `main` is one commit ahead of `origin/main` (`f70c571`). Not pushed and not deployed.

## 2026-11-22 — Claude: local mode (PostgreSQL + Node API) verified

**Changed:**
- `frontend/src/Marginalia.css`: the desktop storage pop-over is anchored to the left edge of its pill (`left: 0`) instead of the right. It was 280 px wide in a ~200 px column and spilled 57 px off the left of the screen. It now sits at x 24–304.
- `.claude/launch.json`: added `backend` (port 8000) and `frontend-local` (Vite on port 5191, proxying `/api` to 8000) entries.

**Setup observed:** the Windows service `postgresql-x64-18` is running. `backend/.env` defines `DATABASE_URL` (value not read). `cd backend; npm.cmd run migrate` reported 001–003 already applied.

**API checks (curl against `http://127.0.0.1:8000/api/v1`):**
- Health returned 200.
- Library:
  - save → 201; saving the same book again → 409
  - status → reading → 200; invalid status → 400
  - rating 4 + note → 200; rating 6 → 400; 2,001-character note → 400
  - `?status=reading` filter → 200
  - malformed JSON → 400
  - remove → 200; removing again → 404
- Taste profile:
  - save and read back → 200
  - six genres → 400; unknown genre → 400; invalid pace → 400
- Shelf images:
  - PNG upload → 201; GIF → 415
  - local OCR on `backend/.local/shelf-scan-reference.png` → 200 in about 3 s. That fixture is a screenshot of a design board, not real book spines, so OCR quality is still unmeasured.
  - I deleted the test image I uploaded.

**Browser walkthrough, local mode (`frontend-local`, desktop 1440 × 900, fresh storage for `localhost:5191`):**
- **Onboarding:** completed on desktop. The choices (Literary fiction, Grief, Slow and reflective, Complex prose) were confirmed in PostgreSQL through `GET /taste-profile`. The desktop Done screen renders on the forest panel.
- **Home:** reads real PostgreSQL data, including the owner's existing book. The pill reads "Saved on this computer", and the pop-over text describes PostgreSQL plus browser-only name and avatar.
- **Library journey:** searched in Discover → Add to My Library → set status to Read → added a 5-star rating and note → reloaded and saw them persist → removed the book.
  - For the remove step, `window.confirm` was answered "OK" by the test script. Its text was "Remove “The Left Hand of Darkness” from your library?".
  - The sidebar count went back to 1.
- **API stopped:** with the API down, Home shows "Your library could not load" with Try again. There's no raw error and no crash.

**Owner data:**
- Before testing I saved a snapshot of the library (1 book: The Hobbit, Want to read) and the taste profile (empty). After testing, both match again.
- Two leftovers:
  - The taste profile now has a saved row with empty values and an `updatedAt` timestamp, where before there was no row at all.
  - The test catalog row for "The Left Hand of Darkness" remains in `books`, because removal intentionally keeps catalog metadata.
- The test name "Local Tester" exists only in the preview pane's storage for `localhost:5191`.

**Checks run (all passed):**
- `cd frontend; npm.cmd run build`
- `cd frontend; $env:VITE_PUBLIC_SITE='true'; npm.cmd run build`
- `cd frontend; npm.cmd test` (2/2)
- `cd backend; npm.cmd run check`
- `cd backend; npm.cmd test` (4/4)

**Gaps noticed, not fixed:**
- The storage pill and pop-over are hidden on tablet and mobile (`.storage-control { display: none }` under 1024 px). Those users have no "where is my data" explanation, so it should move into Profile on small screens.
- In local mode, the library error says only "could not be loaded". The Module 0 design's wording ("Can't reach the Book Hunter server on this computer. Is it running?") would be more helpful.
- Removal still uses the browser's `window.confirm` rather than the designed dialog with Undo.

**Still unverified:**
- OCR on a real shelf photo, and the OCR → match → save journey in the browser (the file picker can't be automated here).
- Photo upload in onboarding.
- Keyboard focus order.
- Tablet width.

**Next step:** start design Module 2 (Home) or Module 4/5 (Library + Book Detail). Library + Book Detail would also replace `window.confirm` and the crowded card editor.

**Git/deployment:** Changes are local and uncommitted on `main` (`main` is already 1 commit ahead of `origin/main`). Not pushed or deployed.

## 2026-11-22 — Claude: design prompts for Library and Book Detail (Modules 4–5)

**Changed:**
- Added `docs/designs/module-4-library-detail/`:
  - `stitch-prompts.md`: 14 numbered Stitch pastes covering
    - the My Library shelf grid, its hover and status menu, and list view
    - empty, filtered-empty, loading and error states
    - the new Book Detail page: full, unrated with a missing cover, and status changed
    - mobile library and sort sheet
    - mobile detail, with the remove dialog and Undo toast
    - not found
    - tablet
  - `image-prompts.md`: four small illustrations (empty library, no match, error, missing book).
  - Empty `stitch-export/` and `image-originals/` folders.
- Updated `docs/designs/README.md`.

The prompts limit every screen to data the app actually has: title, author, year, cover, ISBN, Open Library link, status, rating, note and date added. The file ends with build notes: a `#book/<id>` route from the existing library list, status Undo through the existing `PATCH`, two options for remove Undo, and replacing the inline card editor and `window.confirm`.

**Verified:** documentation only. No app code changed in this entry, so no checks were needed.

**Next step:** the owner runs the 14 pastes in Stitch and generates the four images. Then review them against each prompt's Check lines and build Library + Book Detail in React.

**Git/deployment:** Uncommitted on `main`, together with the earlier local-mode changes. Not pushed or deployed.
