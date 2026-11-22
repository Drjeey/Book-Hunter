# Book Hunter — development handoff

**Repository:** `C:\Users\hp\Documents\PROJECTS\BOOK HUNTER`  
**Audit date:** 18 November 2026

This report distinguishes **run-verified** results from **code inspection** and **earlier development-log observations**. The audit did not push to GitHub or trigger a Netlify deployment.

## 1. PROJECT OVERVIEW

Book Hunter is a private, single-reader app for finding books, keeping a reading library, recording reading preferences, and scanning shelf photographs for text that can be used to find catalog matches. Its intended user is currently one owner; there are no accounts or multi-user flows. See [README.md](README.md).

| Area | Current implementation |
|---|---|
| Frontend | React 19, TypeScript, Vite 8, Tailwind CSS 4, pink and cream styling, and a PWA plugin. See [frontend/package.json](frontend/package.json) and [frontend/vite.config.ts](frontend/vite.config.ts). |
| Local backend | Node.js JavaScript using the built-in HTTP server; `pg` for PostgreSQL and Tesseract.js for OCR. **No Python or FastAPI.** See [backend/package.json](backend/package.json) and [backend/src/server.js](backend/src/server.js). |
| Database | Local PostgreSQL for catalog records, library entries, ratings, notes, and reading preferences. |
| External catalog | Open Library Search API, called by the backend locally or a Netlify function online. See [backend/src/books/search.js](backend/src/books/search.js). |
| Public hosting | Netlify builds the frontend and deploys **only the catalog-search API function**. Public library and preference data live in that browser's IndexedDB, not PostgreSQL. See [netlify.toml](netlify.toml) and [docs/deploy-netlify.md](docs/deploy-netlify.md). |

### Install and run locally

Use Node.js 22, npm, and a running PostgreSQL server. Create a database named `book_hunt_dev`. Both npm projects have lockfiles.

```powershell
cd "C:\Users\hp\Documents\PROJECTS\BOOK HUNTER\backend"
npm.cmd ci
Copy-Item .env.example .env
# Set DATABASE_URL in .env for your own PostgreSQL instance.
npm.cmd run migrate
npm.cmd start
```

In another PowerShell window:

```powershell
cd "C:\Users\hp\Documents\PROJECTS\BOOK HUNTER\frontend"
npm.cmd ci
npm.cmd run dev
```

Open the URL printed by Vite, normally `http://127.0.0.1:5173`. The backend health URL is `http://127.0.0.1:8000/api/v1/health`. Vite proxies `/api` to port 8000 in [frontend/vite.config.ts](frontend/vite.config.ts). The migration command is defined in [backend/package.json](backend/package.json) and implemented in [backend/src/db/migrate.js](backend/src/db/migrate.js).

**Environment variable names:** `DATABASE_URL` is required for local database operations; `PORT` and `SHELF_IMAGE_DIR` are optional backend settings. `VITE_PUBLIC_SITE` is a frontend build flag and is set to `true` by [netlify.toml](netlify.toml). There is a local ignored `backend/.env` file on the audited machine; only its existence was checked, not its values. If changing `PORT`, also change Vite's fixed proxy target.

## 2. ARCHITECTURE

| Path | Responsibility |
|---|---|
| [frontend/src](frontend/src) | React screens and storage clients. [App.tsx](frontend/src/App.tsx) uses hash navigation for Discover, Shelf Scan, My Library, and Reader Profile. |
| [frontend/src/BookSearch.tsx](frontend/src/BookSearch.tsx) | Catalog-search UI. |
| [frontend/src/BookLibrary.tsx](frontend/src/BookLibrary.tsx) | Saved books, status, rating, note, and removal UI. |
| [ShelfScan.tsx](frontend/src/ShelfScan.tsx), [OcrReview.tsx](frontend/src/OcrReview.tsx), [OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx) | Image selection, OCR text review, manual catalog matching, and explicit save. |
| [libraryClient.ts](frontend/src/libraryClient.ts), [tasteClient.ts](frontend/src/tasteClient.ts), [profileStorage.ts](frontend/src/profileStorage.ts) | Choose local API or browser IndexedDB storage. Display name and avatar always use IndexedDB. |
| [frontend/netlify/functions/books.mjs](frontend/netlify/functions/books.mjs) | Public `GET /api/v1/books` function; imports the shared search module. |
| [backend/src/server.js](backend/src/server.js) | Local HTTP routes and error responses. It binds to `127.0.0.1`. |
| [backend/src/books](backend/src/books) | Open Library search and PostgreSQL library operations. |
| [backend/src/shelves](backend/src/shelves) | Local image validation/storage and queued English Tesseract OCR. |
| [backend/src/taste/profile.js](backend/src/taste/profile.js) | Reading-preference validation and persistence. |
| [database/migrations](database/migrations) | Versioned PostgreSQL schema. |
| [docs](docs) | Design, decisions, setup, deployment, and development history. |
| [backend/test](backend/test) and [frontend/test](frontend/test) | Current automated tests. |

**Data flow:** Discover sends a search query to `/api/v1/books`; [search.js](backend/src/books/search.js) validates it, calls Open Library, normalizes results, and briefly caches search pages. Saving a chosen book locally sends it to the Node API, which writes a catalog row and owner-library relation in a transaction. On Netlify, the same action writes to browser IndexedDB. Shelf Scan locally stores an image and runs OCR through Node; on Netlify it runs Tesseract in the browser without uploading the image. After OCR, the user selects or edits a text line, searches the catalog, checks a result, and explicitly saves it. See [backend/src/books/library.js](backend/src/books/library.js) and [frontend/src/OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx).

**Database schema:** [001_initial_catalog_library.sql](database/migrations/001_initial_catalog_library.sql) creates `users`, `books`, and `user_books`, including four reading statuses and one seeded owner row. [002_library_reflections.sql](database/migrations/002_library_reflections.sql) adds a 1–5 rating and note of at most 2,000 characters. [003_taste_preferences.sql](database/migrations/003_taste_preferences.sql) adds one preference row per user. The runner records applied files in `schema_migrations`. There is no authentication identity tied to `users`; the API selects the first user as owner in [backend/src/db/pool.js](backend/src/db/pool.js).

**Local API routes** in [backend/src/server.js](backend/src/server.js):

- `GET /api/v1/health`; `GET /api/v1/books?query=...&page=...`
- `POST /api/v1/shelf-images`; `GET /api/v1/shelf-images/:id`; `POST /api/v1/shelf-images/:id/ocr`
- `GET`/`PUT /api/v1/taste-profile`
- `GET`/`POST /api/v1/library`; `PATCH`/`DELETE /api/v1/library/:id`; `PATCH /api/v1/library/:id/reflection`

The **Netlify function provides only `GET /api/v1/books`**, as configured in [frontend/netlify/functions/books.mjs](frontend/netlify/functions/books.mjs).

## 3. WHAT HAS BEEN DONE

### Verification performed during the audit

| Check | Result | What it establishes |
|---|---|---|
| `backend: npm.cmd run check` | Passed | Syntax of listed backend modules. |
| `backend: npm.cmd test` | **4 passed, 0 failed** | Image byte/type validation, size limit, storage/retrieval, and invalid IDs in [shelf-images.test.js](backend/test/shelf-images.test.js). |
| `frontend: npm.cmd test` | **2 passed, 0 failed** | Netlify search handler validation and normalized results with a mocked catalog in [books-function.test.mjs](frontend/test/books-function.test.mjs). |
| `frontend: npm.cmd run build` | Passed | Local TypeScript and Vite build. |
| `frontend: $env:VITE_PUBLIC_SITE='true'; npm.cmd run build` | Passed | Public-mode TypeScript and Vite build. |

The source implements catalog search, library management, reading preferences, profile name/avatar, image selection, raw OCR review, and reviewed OCR catalog matching. **Passing builds and the six focused tests do not prove every UI flow works.** The [development log](docs/development-log.md) records earlier manual checks: a local “The Hobbit” API search and reachable library route; browser library and preference persistence on a Netlify preview; and browser OCR recognizing a generated “THE HOBBIT” image. Those browser, database, and live-site checks were **not** repeated during the audit.

**Partially implemented:** OCR matching currently offers up to eight distinct OCR lines, accepts a corrected query, shows the first six catalog results, and requires an explicit save. It does not identify titles/authors automatically, score confidence, or rank candidates beyond the Open Library response. See [frontend/src/OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx). A complete browser OCR → catalog result → save journey remains unverified; [docs/development-log.md](docs/development-log.md) says automation stopped at local file selection.

**Decisions:** The [decision record](docs/decisions.md) chooses a Node-only modular monolith and local PostgreSQL for structured reading data. Node's built-in HTTP module keeps routing mechanics visible. The public build uses IndexedDB because the private PostgreSQL API has no hosted authentication. The local server stays on loopback for that reason. The PWA plugin and hash routes allow Netlify static hosting without a catch-all rewrite.

**Recent git history:** `92ce794` (18 Nov) adds reviewed OCR matching locally; `a55f3b2` adds public browser OCR; `76242f3` and `ea383bb` add browser-local preferences and library; `f1c949b` adds the Netlify search function. At audit time, `main` was **one commit ahead of `origin/main`**: the OCR-matching commit was not on GitHub or Netlify. The user also had an **unstaged modification** to [stitch_book_hunt_design_system.zip](stitch_book_hunt_design_system.zip); preserve it. No changes were staged at audit time.

## 4. WHAT IS WRONG

**No application test failed in the audit.** The following are confirmed gaps or risks, with their evidence and limits:

1. **The newest journey lacks end-to-end verification.** [OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx) is build-checked but has no component/browser test. The six tests cover image storage and a mocked Netlify search handler, not OCR → reviewed match → library save. The exact prior outcome was browser automation stopping during local file selection, as recorded in [docs/development-log.md](docs/development-log.md); that is **not evidence of an app error**.
2. **Public data is device and origin specific.** [libraryClient.ts](frontend/src/libraryClient.ts) and [tasteClient.ts](frontend/src/tasteClient.ts) switch to IndexedDB for Netlify. There is no account, sync, export, or backup. Clearing site data loses those records; preview and production domains have separate stores. This is intentional for the current release but blocks durable cross-device use. See [docs/deploy-netlify.md](docs/deploy-netlify.md).
3. **Private routes cannot safely be made public yet.** [server.js](backend/src/server.js) exposes library and preference operations with no authentication or authorization, and [pool.js](backend/src/db/pool.js) assumes the first user owns everything. It currently binds to loopback. Do not deploy that API as a public multi-user service unchanged.
4. **Matching quality is basic.** [OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx) filters OCR lines by length and takes eight, then takes the first six catalog hits. There is no title/author parsing, confidence score, deduplication across different catalog records, or scan-session review. The UI asks the user to verify the match.
5. **Image and OCR limits:** HEIC is unsupported in [ShelfScan.tsx](frontend/src/ShelfScan.tsx). The local upload cap is 8 MB in [images.js](backend/src/shelves/images.js), with content signature checks but no image-decoding or pixel-dimension check. Local images are stored under ignored local storage with no retention or cleanup process. OCR depends on clear English text and may need a first-use language download; [docs/ocr.md](docs/ocr.md) documents this.
6. **Test and documentation debt:** There are no automated tests for database migrations, library/taste API behavior, OCR recognition, frontend storage clients, or browser journeys. [README.md](README.md) and [docs/setup.md](docs/setup.md) still describe a planned root `tests/` directory; actual tests are in `backend/test` and `frontend/test`. [docs/architecture.md](docs/architecture.md) still says deployment configuration is deferred, although [netlify.toml](netlify.toml) exists. Historical “pending” statements in the development log should be read by increment, not as current status. A source search found no `TODO` or `FIXME` markers.
7. **Unverified in the audit:** Migrations were not run, PostgreSQL was not queried, the HTTP server was not started, a real shelf photo was not tested, and the current live Netlify deploy was not inspected. Current live behavior or database contents cannot be certified from the passing unit tests. No bookstore session, recommendation engine, budget optimizer, or AI explanation implementation was found in the current source.

**Environment errors:** A plain `git status` on the audited machine reported `fatal: detected dubious ownership in repository ...` because the `.git` owner differs from the current Windows user. Read-only git inspection worked with `git -c safe.directory='C:/Users/hp/Documents/PROJECTS/BOOK HUNTER' ...`; global Git settings were not changed. The user previously encountered `npm.ps1 cannot be loaded because running scripts is disabled on this system` in PowerShell 5.1. `npm.cmd` worked in the audit. These are environment issues, not failing app tests.

## 5. WHAT NEEDS TO BE DONE

| Priority | Task and suggested approach | Files involved |
|---|---|---|
| **P0 — before calling the current local phase complete** | Exercise the full local scan journey with a stable book-spine fixture: upload, OCR, correct text, search, save, and confirm in My Library. Add a browser-level regression test for the result and duplicate-save/error states. Do this locally without publishing. | [ShelfScan.tsx](frontend/src/ShelfScan.tsx), [OcrReview.tsx](frontend/src/OcrReview.tsx), [OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx), frontend tests. |
| **P0 — before a hosted private backend** | Add owner authentication, per-user authorization, secret management, and a durable hosted database/storage plan. Replace “first user” ownership in queries. Plan migration/export of existing browser-local data before promising sync. | [server.js](backend/src/server.js), [pool.js](backend/src/db/pool.js), [library.js](backend/src/books/library.js), migrations, frontend storage clients. |
| **P1** | Build a proper scan review model: separate possible titles/authors, merge duplicate lines, score candidate matches, let the user correct and confirm each book, and show uncertainty. Keep explicit confirmation before saving. | [OcrBookMatcher.tsx](frontend/src/OcrBookMatcher.tsx), [search.js](backend/src/books/search.js), new matching module/tests. |
| **P1** | Implement the next product phases: bookstore session, deterministic recommendations from saved preferences, Bookstore Mode, and budget planning. Define data and API contracts first; add migrations and tests with each increment. | [taste/profile.js](backend/src/taste/profile.js), [server.js](backend/src/server.js), [database/migrations](database/migrations), new screens/modules. |
| **P1** | Add tests for migrations, database library/taste routes, Open Library failures, IndexedDB behavior, and OCR. Test with a disposable database and known fixtures. | [backend/test](backend/test), [frontend/test](frontend/test). |
| **P1** | Decide how local files are retained and cleaned up; verify malformed and very large images are rejected without excessive OCR work. | [images.js](backend/src/shelves/images.js), [ocr.js](backend/src/shelves/ocr.js). |
| **P2** | Refresh stale setup/architecture text; test installable PWA and offline behavior; polish mobile scanning and consider HEIC support. | [README.md](README.md), [docs/setup.md](docs/setup.md), [docs/architecture.md](docs/architecture.md), [vite.config.ts](frontend/vite.config.ts), [ShelfScan.tsx](frontend/src/ShelfScan.tsx). |

**Immediate next step:** run the local end-to-end OCR-to-save journey and capture it in a repeatable browser test. The owner explicitly wants local development finished before further deployment because Netlify build usage is limited.

A production-ready release would additionally need authenticated ownership, durable storage and backup, migration from browser-only records if desired, broader automated tests, operational error monitoring, rate/resource limits for uploads and OCR, and deployment documentation for every hosted service.

## 6. GOTCHAS FOR THE NEXT DEVELOPER

- **Do not push automatically.** At audit time, `92ce794` was local and `main` was one commit ahead of `origin/main`; the user asked to conserve Netlify deployment usage while finishing local development. Preserve the unstaged Stitch ZIP change. Check status with `git -c safe.directory='C:/Users/hp/Documents/PROJECTS/BOOK HUNTER' status --short --branch` if Windows reports dubious ownership.
- **The local and public builds persist data differently.** `VITE_PUBLIC_SITE=true` switches library and taste data to IndexedDB via [deployment.ts](frontend/src/deployment.ts). The default local build uses Node/PostgreSQL for those features. Name/avatar use browser storage in both modes. Data from one mode does not automatically appear in the other.
- **Netlify is not hosting the whole backend.** Its function handles catalog search only. Keep the local Node API on `127.0.0.1` until authentication exists.
- **Run migrations before local library/preference work.** PostgreSQL must be running and `DATABASE_URL` configured. The migration runner applies numbered SQL files once. The backend health/search routes can appear healthy even when database-backed routes cannot connect.
- **Use `npm.cmd` in PowerShell 5.1** if `npm.ps1` is blocked. Netlify targets Node 22. The frontend dev proxy expects the backend on port 8000.
- **OCR output is raw evidence, not a catalog decision.** The newest UI asks the owner to choose or correct a line and confirm a catalog record. Re-running OCR clears old candidate matches. First OCR use may download English language data.
- **Set up personally:** a local PostgreSQL instance and credentials for `DATABASE_URL`; GitHub repository access if future pushes are wanted; Netlify project access to inspect/publish deploys. No Open Library account or API key is configured. Do not put database credentials in frontend build variables.
- **Netlify publication state needs checking before any release claim.** The repository documents that “Auto Publishing Locked” can allow a successful build without changing the live site. The audit did not inspect that current dashboard state.
