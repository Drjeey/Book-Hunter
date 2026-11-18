# Book Hunter

Book Hunter is a private, single-user bookstore assistant. We are building it in small, understandable increments.

## Current increment

The Node.js backend has health, book-search, personal-library, taste-profile, local shelf-image storage, and raw OCR endpoints. The React frontend has responsive Discover, Shelf Scan, My Library, and Reader Profile screens. Search results come from Open Library through the Node API locally or a Netlify search function online. A user can save a result, update its reading status, add a private rating and note, or remove it from My Library. The Netlify version keeps these records and Reading taste preferences in that browser's IndexedDB; the locally run version uses PostgreSQL. Reader Profile has a Reading taste editor for genres, themes, pace, writing style, and traits to avoid. Shelf Scan reads text from a selected JPEG, PNG, or WebP image in the browser on Netlify; the local version stores the image and reads it with the Node backend. After OCR, the owner can correct a line, search for catalog matches, review the title and author, and explicitly add a selected book to My Library. OCR text alone never saves a book. The image and OCR text are not saved on Netlify. The display name and avatar remain in browser IndexedDB on this device.

## Planned structure

- `frontend/` — React and TypeScript browser app
- `backend/` — JavaScript API server running on Node.js
- `database/` — PostgreSQL schema and migrations, introduced when we learn database design
- `docs/` — architecture and learning notes
- `tests/` — verification added alongside features

See [docs/architecture.md](docs/architecture.md) for how a request moves through the system.

For the Netlify frontend, public catalog-search function, and current private-backend limitation, see [docs/deploy-netlify.md](docs/deploy-netlify.md).

For the new local image storage API, see [docs/shelf-image-upload.md](docs/shelf-image-upload.md). The focused Shelf Scan design prompt is Part 7 of [docs/designs/stitch-prompt-sequence.md](docs/designs/stitch-prompt-sequence.md).

For the OCR endpoint and its first-run language download, see [docs/ocr.md](docs/ocr.md).

The first frontend design prompts are in [docs/designs/stitch-prompt-sequence.md](docs/designs/stitch-prompt-sequence.md). Submit them one at a time in Google Stitch; the design review is recorded in [docs/designs/stitch-review.md](docs/designs/stitch-review.md).

To run the backend locally, open a terminal in `backend/` and run `npm.cmd run migrate` once to apply new database changes, then `npm.cmd start` and visit `http://127.0.0.1:8000/api/v1/health`. To run the frontend, open another terminal in `frontend/`, run `npm.cmd install` once, then `npm.cmd run dev`. The `.cmd` form also works in PowerShell installations that block `npm.ps1`.
