# Book Hunter

Book Hunter is a private, single-user bookstore assistant. We are building it in small, understandable increments.

For the latest implementation status and cross-session handoff, read [APP_PROGRESS.md](APP_PROGRESS.md) before changing the app.

## What the app does

- **Discover:** search Open Library by title, author or ISBN, with suggestions based on your reading taste and ratings.
- **Shelf Scan:** read book spines from a photo, check the catalog matches and save the ones you choose.
- **My Library and Book Detail:** statuses, ratings, private notes, sorting and removal with Undo.
- **Store Visit:** check whether you already own a book, keep a priced basket against a budget, and use Bookstore Mode.
- **Profile:** name and avatar, reading taste, and backup download or restore.

The Netlify build keeps data in the browser (IndexedDB). The local version uses the Node API and PostgreSQL; run `npm.cmd run migrate` after pulling changes.

## Planned structure

- `frontend/` — React and TypeScript browser app
- `backend/` — JavaScript API server running on Node.js
- `database/` — PostgreSQL schema and migrations, introduced when we learn database design
- `docs/` — architecture and learning notes
- `tests/` — verification added alongside features

See [docs/architecture.md](docs/architecture.md) for how a request moves through the system.

For the Netlify frontend, public catalog-search function, and current private-backend limitation, see [docs/deploy-netlify.md](docs/deploy-netlify.md).

For the new local image storage API, see [docs/shelf-image-upload.md](docs/shelf-image-upload.md). The current UI redesign and all design prompts are organised in [docs/designs/](docs/designs/README.md).

For the OCR endpoint and its first-run language download, see [docs/ocr.md](docs/ocr.md).

The UI redesign ("Marginalia") is documented in [docs/designs/README.md](docs/designs/README.md). The earlier pink-theme Stitch prompts and review are archived in [docs/designs/archive/v1-pink/](docs/designs/archive/v1-pink/).

To run the backend locally, open a terminal in `backend/` and run `npm.cmd run migrate` once to apply new database changes, then `npm.cmd start` and visit `http://127.0.0.1:8000/api/v1/health`. To run the frontend, open another terminal in `frontend/`, run `npm.cmd install` once, then `npm.cmd run dev`. The `.cmd` form also works in PowerShell installations that block `npm.ps1`.

For a frontend-only local preview, set `$env:VITE_PUBLIC_SITE = 'true'` in PowerShell before `npm.cmd run dev`. This uses browser storage and serves catalog search through Vite locally, so PostgreSQL and the Node API are not required. Book search still needs internet access to Open Library.
