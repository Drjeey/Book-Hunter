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
