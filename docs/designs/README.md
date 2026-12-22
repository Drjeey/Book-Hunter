# Book Hunter — design folder

Everything for the **Marginalia** UI redesign lives here. Start with the direction, then work module by module.

## Where things are

```
docs/designs/
├── README.md                      ← this guide
├── redesign-direction.md          ← Phases 1–4: references, competitors, audit, design system (approved)
├── module-0-foundations/          ← design system + app shell
│   ├── stitch-prompts.md          ← Stitch pastes 1–20, in order
│   ├── image-prompts.md           ← image prompts (Images 1–8 + spark retry)
│   ├── review.md                  ← review of each Stitch export + fix pastes
│   ├── stitch-export/             ← latest approved Stitch screens, numbered
│   │   ├── 01-design-system-board/ … 12-connection-banners/
│   │   └── mockup-covers/         ← Stitch's sample covers (mockups only, never shipped)
│   └── image-originals/           ← untouched image-tool outputs (+ background-removed cut-outs)
├── module-1-first-run/            ← Welcome, name and 3-step reading-taste setup
│   ├── README.md                  ← labeled image and Stitch export mapping
│   ├── stitch-prompts.md          ← Stitch pastes 1–13
│   ├── image-prompts.md           ← Images 1–5
│   ├── stitch-export/             ← 13 numbered screens + one unassigned reference image
│   └── image-originals/           ← five labeled cream-background JPEGs
├── module-4-library-detail/       ← My Library (Module 4) and the new Book Detail page (Module 5)
│   ├── stitch-prompts.md          ← Stitch pastes 1–14
│   ├── image-prompts.md           ← Images 1–4
│   ├── stitch-export/             ← (empty until you export)
│   └── image-originals/           ← (empty until you generate)
└── archive/
    └── v1-pink/                   ← the earlier pink-theme Stitch prompts, review and export
```

The approved Module 0 illustrations and labeled Module 1 cutouts are in [frontend/src/assets/illustrations/](../../frontend/src/assets/illustrations/). The first-run React flow uses the Module 1 cutouts.

## Viewing everything at once

[gallery.html](gallery.html) shows every Module 0 screen live, plus the approved illustrations. It needs a small local web server started from the project root (the `design-gallery` entry in `.claude/launch.json` does this), then open `http://localhost:8770/docs/designs/gallery.html`. From PowerShell, in the project root, `python -m http.server 8770` works too.

## Viewing a Stitch screen

Each screen folder has `code.html` (Stitch's page; open it in any browser) and, where Stitch exported one, `screen.png`. Screens 02, 04, 05, 06, 08, 09, 10 and 11 came without a `screen.png` in the 18 November export: open their `code.html` to view them.

## Module status

| Module | Stitch | Images | Status |
|---|---|---|---|
| 0 Foundations | 12 screens; 3 small fixes left (Fixes 14–17 in [review.md](module-0-foundations/review.md)) | 8 of 9 approved; spark retry pending | Nearly done |
| 1 First run (Welcome + taste setup) | 13 labeled screen exports; quality review pending | 5 labeled originals and cutouts | Implemented in React; browser review pending |
| 4 Library · 5 Book Detail | Prompts ready: 14 pastes | Prompts ready: 4 images | Built in React from the prompts (no Stitch exports) |
| 2 Home · 3 Discover · 6 Shelf Scan · 7 Profile | — | — | Built in React from the direction doc |

## Conventions

- Each module gets one folder: `module-N-<name>/` with `stitch-prompts.md`, `image-prompts.md`, `review.md`, `stitch-export/` and `image-originals/`.
- Prompts are **numbered single pastes**, each with a Check and a Fix line. Image prompts are kept separate from Stitch prompts.
- Export folders are renamed to `NN-short-name`. Only the latest approved version of each screen is kept; older Stitch versions are not copied in.
- Mockup names and books ("Amara", "Circe") are demo content. The app only ever shows the owner's real data.
