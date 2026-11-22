# Module 1 — labeled design assets

**Source:** `C:\Users\hp\Downloads\stitch_book_hunter_design_system.zip` and the ten Gemini image files supplied on 22 November 2026. Source files in Downloads were left intact. Labels below match the [Stitch prompts](stitch-prompts.md) and [image prompts](image-prompts.md); this is an identification pass, not a screen-quality approval.

## Illustrations

Each JPEG is the cream-background original in [image-originals](image-originals). Each PNG is the transparent cutout in [frontend/src/assets/illustrations](../../../frontend/src/assets/illustrations). The PNGs have transparent corner pixels. The Welcome screen reuses Module 0's `reader-corner-cutout.png`.

| Image prompt | Screen | Gemini source ID | Labeled original | Labeled cutout |
|---|---|---|---|---|
| 1 — bookplate | Your name; Stitch pastes 2–3 | `nsfkp8nsfkp8nsfk` | [first-run-name-original.jpg](image-originals/first-run-name-original.jpg) | [first-run-name.png](../../../frontend/src/assets/illustrations/first-run-name.png) |
| 2 — choosing a book | What you love; pastes 4–5 | `dxszoxdxszoxdxsz` | [first-run-love-original.jpg](image-originals/first-run-love-original.jpg) | [first-run-love.png](../../../frontend/src/assets/illustrations/first-run-love.png) |
| 3 — snail and hare | How you like to read; paste 6 | `oxbu09oxbu09oxbu` | [first-run-pace-original.jpg](image-originals/first-run-pace-original.jpg) | [first-run-pace.png](../../../frontend/src/assets/illustrations/first-run-pace.png) |
| 4 — book set aside | Not for you; pastes 7–8 | `7hnmlb7hnmlb7hnm` | [first-run-avoid-original.jpg](image-originals/first-run-avoid-original.jpg) | [first-run-avoid.png](../../../frontend/src/assets/illustrations/first-run-avoid.png) |
| 5 — shelf ready to fill | All set; pastes 9 and 12 | `j2bc9jj2bc9jj2bc` | [first-run-done-original.jpg](image-originals/first-run-done-original.jpg) | [first-run-done.png](../../../frontend/src/assets/illustrations/first-run-done.png) |

## Stitch exports

Every numbered directory below contains both `code.html` and `screen.png`. These are design references, not React implementation.

| Stitch paste | Labeled export | Subject |
|---|---|---|
| 1 | [01-mobile-welcome](stitch-export/01-mobile-welcome) | Mobile Welcome |
| 2 | [02-mobile-name](stitch-export/02-mobile-name) | Mobile name entry |
| 3 | [03-mobile-name-states](stitch-export/03-mobile-name-states) | Name error and photo states |
| 4 | [04-mobile-genres-themes](stitch-export/04-mobile-genres-themes) | What you love |
| 5 | [05-mobile-selection-limit](stitch-export/05-mobile-selection-limit) | Selection limit |
| 6 | [06-mobile-pace-style](stitch-export/06-mobile-pace-style) | Pace and style |
| 7 | [07-mobile-avoid](stitch-export/07-mobile-avoid) | Traits to avoid |
| 8 | [08-mobile-saving-error](stitch-export/08-mobile-saving-error) | Saving and save failure |
| 9 | [09-mobile-all-set](stitch-export/09-mobile-all-set) | Mobile completion |
| 10 | [10-desktop-welcome](stitch-export/10-desktop-welcome) | Desktop Welcome |
| 11 | [11-desktop-setup](stitch-export/11-desktop-setup) | Desktop setup |
| 12 | [12-desktop-all-set](stitch-export/12-desktop-all-set) | Desktop completion |
| 13 | [13-tablet-setup](stitch-export/13-tablet-setup) | Tablet setup |

The ZIP also contained [extra-unassigned-line-art/screen.png](stitch-export/extra-unassigned-line-art/screen.png), an open book with a bookmark and leaves. It has no `code.html` and does not match any of the five requested image prompts. Keep it as a reference only unless a later design explicitly uses it.

**Spot check, not a full design review:** The mobile Welcome and All set screenshots still show illustration placeholders; replace those with the labeled cutouts during implementation. The All set screenshot says Shelf Scan can add several books at once, but the current app reviews one catalog search and save at a time. Correct that copy before implementing it.

## Next step

Review the exported screens against the checks in [stitch-prompts.md](stitch-prompts.md), then record any fixes in a Module 1 review file. The first-run flow is **not yet implemented in React**. Do not treat placeholder names, books, or other sample content in Stitch as application data.
