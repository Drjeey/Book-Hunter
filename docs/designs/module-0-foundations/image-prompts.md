# Module 0 — Image prompts: style anchors

**Goes with:** [stitch-prompts.md](stitch-prompts.md) (the Stitch pastes). The two files are independent: you can generate these images in your image tool while working through Stitch.
**Tool:** Midjourney v7, Ideogram 3, GPT-image or Imagen. Paste one image prompt at a time.

## How to work through this file

- Generate **Image 1 first**. It is the master style reference for every illustration in the app.
- For every later image (here and in later modules), attach Image 1 as the **style reference** (Midjourney `--sref`, or the reference-image option in the other tools).
- After each image, do the **Check**. If it fails, use the **Fix** and regenerate.
- Save the finished files in `frontend/src/assets/illustrations/` with the names given under each image.


**Purpose:** these images set the picture style for the whole app. Do Image 1 first, then use its result as the **style reference** (Midjourney `--sref`, or attach it as the reference image in Ideogram / GPT-image / Imagen) for Images 2–3 and every later module. Export at 2× size.

### Image 1 — Master illustration "The reader's corner"

- **Used in:** the Welcome screen hero (Module 1), and as the style reference for all illustrations.
- **Save as:** `reader-corner.png` (cream) and `reader-corner-cutout.png` (transparent).
- **Background:** keep the cream version as the master. Also make a cut-out with a transparent background for the Welcome screen.

```text
Flat editorial illustration with a gouache texture, of an adult woman with a messy bun, warm brown skin and small round glasses, sitting cross-legged on a low cushion, holding an open hardback book close to her face so only her eyes show over the top, absorbed. Around her head, five closed books float at gentle angles like thoughts, with blank untitled covers in muted raspberry pink, forest green, sage, cream and one marigold yellow; one has a tiny line-drawn crescent moon, one a small leaf, one a simple sun. Bold black ink contour lines of varied weight, slightly imperfect hand-drawn edges, visible paper grain and dry-brush texture in the fills. Limited palette only: cream paper #FAF5EC background, near-black ink #1C1A17, raspberry #B8325A, deep forest green #1F3B2E, sage #9BB09A, marigold #E3A33B. Small hand-drawn spark marks (three short strokes) near two of the books. Soft, even, flat lighting, no gradients, no cast shadows except a small flat shadow under the cushion. Figure centred horizontally in the upper 60% of the frame; the lower 40% is plain cream paper, kept completely empty for interface text. Portrait 4:5, 1600 × 2000 px. Calm, private, warm, grown-up, contemporary, like a literary magazine illustration.
Avoid: any text, letters or titles on the books; logos; photorealism; 3D rendering; glossy gradients; anime or children's-book styling; extra people; busy backgrounds; orange-dominant colour; blurred edges.
```

**Check:** no lettering on the books; the bottom 40% is empty.
**Fix:** regenerate with `no text anywhere, blank book covers` added at the start.

### Image 2 — Paper-grain texture

- **Used in:** the cream background and forest-green panels, very faintly (2–3 % opacity).
- **Save as:** `paper-grain.png`.
- **Background:** not transparent. The flat grey is fine; the code blends it in.
- **Optional:** you can skip this image entirely. The same grain can be drawn in code (a CSS noise filter) when the redesign is built, and that version never shows seams. Generate it only if you want a hand-picked paper look.

Image generators handle this best when it is described as a simple close-up photo. Paste this:

```text
A close-up photo of a plain sheet of light grey drawing paper, seen from directly above. The paper fills the whole picture. You can see fine paper fibres and tiny specks. Soft, even light, no shadows. Nothing else in the picture: no objects, no folds, no stains, no text. Square image.
```

**Check:** the picture is only paper, edge to edge, with no objects, shadows or dark corners.
**Fix:** if it shows a desk, a pen, a curled edge or a dark vignette, paste this shorter version: `Flat light grey paper texture, fills the whole frame, top-down, evenly lit, nothing else.`
**Making it repeat (no seams):** this step is not done in the image generator. Run the picture through a free "seamless texture" tool, such as the Make Seamless filter in Photopea (Filter → Other → Offset, then blur over the join), or leave it for the developer to handle in code.

### Images 3–8 — Hand-drawn marks (one at a time)

Six small marks, one image each. Generate them **one at a time, in this order**, and attach **Image 3** as the style reference for Images 4–8, so all six look like they came from the same pen.

**For all six:**
- **Background:** the generators can't make transparent backgrounds reliably, so they're asked for plain white. Afterwards, remove the white (Photopea: Magic Wand on the white → Delete), or better, trace the mark to a vector (Figma or Illustrator → Image Trace) so it stays sharp and its colour can be changed in code.
- **Fix if it adds extra things** (text, paper, a pen, shadows): regenerate with `Only the mark on plain white. Nothing else.` added at the start.

### Image 3 — Single underline

- **Used in:** under the handwritten notes on every screen (for example under "two books on the go" on Home).
- **Shape:** Landscape image, wide and short.
- **Save as:** `mark-underline.png`, then traced to `mark-underline.svg`.

```text
One loose underline stroke drawn quickly with a brush pen, in deep raspberry pink (#B8325A), on a plain white background. The line is long and almost straight, and curls up slightly at the right end. Slightly dry, uneven brush edges, like a quick mark in the margin of a book. Only the one line, nothing else. No text. Wide landscape image.
```

**Check:** one line only, not two; nothing else in the picture.

### Image 4 — Double underline

- **Used in:** under a single important phrase, used rarely (for example on the Welcome screen headline).
- **Shape:** Landscape image, wide and short.
- **Save as:** `mark-double-underline.png`, then traced to `mark-double-underline.svg`.

```text
Two quick underline strokes drawn with a brush pen, one under the other, in deep raspberry pink (#B8325A), on a plain white background. Drawn in one go, so the end of the first line loops back into the second. Slightly dry, uneven brush edges, like a mark in the margin of a book. Only these two lines, nothing else. No text. Wide landscape image.
```

**Check:** two lines joined by a small loop; nothing else.

### Image 5 — Spark

- **Used in:** beside headlines and illustrations, to add a little energy (for example next to the empty-library heading).
- **Shape:** Square image.
- **Save as:** `mark-spark.png`, then traced to `mark-spark.svg`.

```text
Three short brush-pen strokes in deep raspberry pink (#B8325A), fanning out from one point like a small burst of light, on a plain white background. Hand-drawn, quick, slightly uneven. Only the three strokes, nothing else. No text. Square image.
```

**Check:** exactly three short strokes; not a star, not a sun.

### Image 5 — retry (after review)

The first result met the old check, but the strokes joined in the middle and spread all the way round, so it reads as a "Y" or a propeller. This version keeps the strokes apart, on one side only. Attach `mark-underline` as the style reference.

```text
Three short separate brush-pen dashes in deep raspberry pink (#B8325A) on a plain white background, like the little "shine" marks drawn next to something to show it is sparkling. The three dashes point up, up-right and right, like a small fan, with a gap between them; they do NOT touch each other or meet in the middle. Quick, hand-drawn, slightly uneven. Only the three dashes, nothing else. No text. Square image.
```

**Check:** three separate dashes with gaps between them, fanning out on one side only, like the little marks around the floating books in `reader-corner`.
**Fix:** if they still meet in the middle, add `the dashes are separate and do not touch` at the start.

### Image 6 — Loose circle

- **Used in:** drawn around a selected item or a highlighted word (for example around the chosen genre in taste setup).
- **Shape:** Landscape image, slightly wider than tall.
- **Save as:** `mark-circle.png`, then traced to `mark-circle.svg`.

```text
A hand-drawn oval circle made with one quick brush-pen stroke in deep raspberry pink (#B8325A), on a plain white background. The circle is empty inside, and the two ends of the line overlap a little where it closes. Slightly uneven and loose, like circling a word in a book. Only the circle, nothing else. No text. Landscape image.
```

**Check:** the inside of the circle is completely empty.

### Image 7 — Curved arrow

- **Used in:** pointing from a handwritten note to the thing it is about (for example from "your next favourite?" to a book).
- **Shape:** Square image.
- **Save as:** `mark-arrow.png`, then traced to `mark-arrow.svg`.

```text
A small hand-drawn arrow that curves gently and points to the right, drawn with one brush-pen stroke in deep raspberry pink (#B8325A), on a plain white background. Quick and slightly uneven, like a note in the margin of a book. Only the arrow, nothing else. No text. Square image.
```

**Check:** one arrow with a simple open arrowhead; not a straight line.

### Image 8 — Small star doodle

- **Used in:** as a tiny decoration near ratings or a favourite book (never as the rating stars themselves).
- **Shape:** Square image.
- **Save as:** `mark-star.png`, then traced to `mark-star.svg`.

```text
A small five-pointed star doodle drawn quickly with a brush pen in deep raspberry pink (#B8325A), on a plain white background. Hand-drawn and slightly wonky, outline only, not filled in. Only the star, nothing else. No text. Square image.
```

**Check:** outline only, not filled; one star only.

### Not generated by AI

- **Logo / app icon:** keep the existing vector mark ([book-hunt-icon.svg](../../../frontend/public/book-hunt-icon.svg)), redrawn at a 1.75 px stroke.
- **Icons:** use Phosphor (regular) or Lucide.
- **Book covers:** always the real Open Library cover, or the typeset fallback.
