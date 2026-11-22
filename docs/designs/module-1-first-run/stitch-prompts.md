# Module 1 — First run: Welcome and reading-taste setup

**Follows:** [Module 0](../module-0-foundations/stitch-prompts.md) (design system + app shell) and [redesign-direction.md](../redesign-direction.md).
**Image prompts:** in a separate file, [image-prompts.md](image-prompts.md). The Welcome screen reuses the approved `reader-corner` illustration from Module 0.

## What this module covers

A short first-run flow shown **once**, when the app has no reader name saved yet. It collects only data the app already stores:

| Step | Collects | Where it's saved today |
|---|---|---|
| Welcome | nothing | — |
| Your name | display name (required, max 60 characters) and an optional photo (PNG or JPEG, max 2 MB) | browser storage on this device (`profileStorage.ts`) |
| Step 1 — What you love | up to 5 genres and up to 5 themes | `PUT /api/v1/taste-profile` (or this browser on the public site) |
| Step 2 — How you like to read | pace, writing style, interest in twists (1–5), interest in psychological depth (1–5); all optional | same |
| Step 3 — Not for you | up to 5 traits to avoid | same |
| Done | nothing; links into the app | — |

**The exact choices** (use only these):
- **Genres (10):** Mystery, Thriller, Fantasy, Science fiction, Literary fiction, Romance, Historical fiction, Horror, Biography, Nonfiction.
- **Themes (8):** Identity, Family, Power, Survival, Justice, Love, Grief, Discovery.
- **Avoid (6):** Graphic violence, Explicit content, Slow openings, Ambiguous endings, Heavy romance, Complex prose.
- **Pace:** No preference, Slow and reflective, Balanced, Fast-moving.
- **Writing style:** No preference, Direct and clear, Lyrical and descriptive.

**Rules for the flow:**
- **Only the name is required.** Steps 1–3 can be skipped with "Skip for now"; the owner can finish them later in Profile.
- **Choices are saved once, at the end of Step 3.** If saving fails, the choices stay on screen with a "Try again" button.
- **The app's sidebar and tab bar are hidden during setup.** It is a focused flow with its own Back / Continue footer.

## How to work through this file

- Stay in the **same Stitch project** as Module 0, so the Marginalia design system carries over.
- Paste **one box at a time**, in order. After each, do the **Check**; if it fails, paste the **Fix**.
- Parts A–F are **Mobile** mode (the flow is designed phone-first). Parts G–H switch to **Web**.
- "Amara" is mockup content only.

| Part | Pastes | Screens |
|---|---|---|
| A. Welcome | 1 | Welcome |
| B. Your name | 2–3 | Name: empty, filled, error, photo chosen |
| C. Step 1 — What you love | 4–5 | Genres and themes; limit reached |
| D. Step 2 — How you like to read | 6 | Pace, style, twists, depth |
| E. Step 3 — Not for you | 7–8 | Avoid; saving; save failed |
| F. Done | 9 | All set |
| G. Desktop | 10–12 | Welcome, setup step and done on desktop |
| H. Tablet | 13 | Setup step on tablet |

---

## Part A — Welcome

**Purpose:** greet a first-time owner and explain in one line what Book Hunter does. One action forward.

### Paste 1 — Welcome (mobile)

```text
Using the Book Hunter "Marginalia" design system in this project, design the first-run WELCOME screen for a 390 × 844 phone. No tab bar and no top bar on this screen; this is shown once, before the app.

- Background #FAF5EC with the subtle paper grain.
- Top 55% of the screen: a large illustration placeholder (a soft frame labelled "reader-corner illustration") of a reader with books floating around them. Leave it as a placeholder; the real image will be dropped in.
- Below it, left-aligned with 24 px side margins:
  - Display headline in Fraunces 600, 40/44: "Every shelf has a story."
  - Directly under it, a Caveat 600 note in #B8325A, 26 px, with a loose hand-drawn underline: "yours starts here".
  - One sentence in Instrument Sans 16/24, ink-soft #5A5048: "Find books, scan a shelf, and keep a private record of what you read and what you think of it."
- Bottom, above the safe area: a full-width ink #1C1A17 primary button, 52 px tall, radius 12, cream text "Let's begin →".
- Under the button, a small lock icon and 13 px ink-soft text: "Private to you. Nothing is shared."
```

**Check:** one button only; the headline is the strongest text; no tab bar.
**Fix:** `Remove any second button, tab bar or top bar; keep only "Let's begin →".`

---

## Part B — Your name

**Purpose:** the only required step. The name is used in the Home greeting ("Good evening, Amara").
**Behaviour:** "Continue" is disabled until the name has at least one non-space character. The photo is optional: PNG or JPEG, max 2 MB. Both are saved on this device only.

### Paste 2 — Name step (mobile)

```text
Design the next first-run screen for a 390 × 844 phone: "What should we call you?". Same Marginalia style, no tab bar.

- Top bar, 56 px: a back-arrow icon button (44 × 44) on the left. No title.
- A small 140 px square illustration placeholder labelled "name illustration", left-aligned, 24 px margins.
- H1 in Fraunces 600, 30/36: "What should we call you?"
- Sentence, Instrument Sans 16/24, ink-soft: "Your name appears only on this device, in your greeting."
- A 96 px round photo picker: a dashed #E4D9C6 circle on #F1E8D8 with a camera icon, and under it a tertiary text button "Add a photo (optional)".
- Text field: label "Display name", 52 px tall, #F1E8D8 fill, radius 12, placeholder "Your first name", helper "Up to 60 characters".
- Sticky footer with a 1 px #E4D9C6 top border: full-width ink primary button "Continue →", shown DISABLED (40% opacity) because the field is empty.

Then show a second frame beside it: the same screen with "Amara" typed in the field (focus ring: 2 px ink with a 2 px paper gap) and "Continue →" enabled.
```

**Check:** two frames, empty and filled; Continue disabled only in the empty one.
**Fix:** `Show the empty frame with Continue disabled at 40% opacity and the filled frame with it enabled.`

### Paste 3 — Name error and photo chosen

```text
Add two more frames of the same name screen:
1. ERROR: the owner typed only spaces and pressed Continue. The field has a #B3261E border, a small danger icon, and the message under it "Enter a display name to continue." Continue stays enabled so they can try again.
2. PHOTO CHOSEN: the round picker now shows a photo (a soft placeholder portrait circle in sage #9BB09A with initials "AN"), with two text buttons under it, "Change" and "Remove". The name field shows "Amara". A second error example under the picker in small danger text: "Choose a PNG or JPEG under 2 MB."
```

**Check:** errors are in words plus an icon, not just red colour.

---

## Part C — Step 1: What you love

**Purpose:** genres and themes. Up to 5 of each.
**Behaviour:** tapping a chip selects or deselects it. When 5 are chosen in a group, the other chips in that group are disabled and a note explains why. Continue is always enabled (choosing nothing is allowed).

### Paste 4 — Genres and themes (mobile)

```text
Design first-run setup STEP 1 for a 390 × 844 phone: "What do you love to read?". Marginalia style, no tab bar.

- Top bar, 56 px: back-arrow icon button on the left; in the centre a 3-step stepper (three dots joined by a line, labels "Love", "Read", "Avoid"; step 1 current = ink dot, others = #E4D9C6); on the right a tertiary text button "Skip for now".
- 120 px illustration placeholder labelled "genres illustration", then H1 Fraunces 600 30/36 "What do you love to read?", then the sentence "Pick up to five of each. You can change these any time in Profile." in ink-soft.
- Section "Genres" with a counter on the right "2 of 5" (Instrument Sans 600 13 px, ink-soft). Wrapping chips, 40 px tall, radius full, 1 px #E4D9C6 border, Instrument Sans 500 15 px: Mystery, Thriller, Fantasy, Science fiction, Literary fiction (selected), Romance, Historical fiction (selected), Horror, Biography, Nonfiction. Selected chips: #F6DDE2 fill, #8E1840 text, a check icon before the label.
- Section "Themes" with counter "1 of 5": Identity, Family, Power, Survival, Justice, Love (selected), Grief, Discovery.
- Sticky footer with top hairline: tertiary "Back" on the left, ink primary "Continue →" on the right.
```

**Check:** exactly these 10 genres and 8 themes; selected chips have a check icon.
**Fix:** `Use only the listed genre and theme names, and give every selected chip a check icon.`

### Paste 5 — Limit reached

```text
Add a second frame of Step 1 where five genres are selected: Mystery, Thriller, Literary fiction, Historical fiction, Biography. The counter reads "5 of 5". The five unselected genre chips are disabled (40% opacity, not-allowed). Under the genre chips, a small info line in ink-soft with an info icon: "That's five. Remove one to choose another."
```

**Check:** the unselected chips are clearly unavailable but still readable.

---

## Part D — Step 2: How you like to read

**Purpose:** pace, writing style, and two optional 1–5 interest levels.
**Behaviour:** each control starts on "No preference". The 1–5 scales can be cleared back to "No preference".

### Paste 6 — Pace and style (mobile)

```text
Design first-run setup STEP 2 for a 390 × 844 phone: "How do you like to read?". Same top bar with the stepper (step 2 "Read" current, step 1 shown done with a small rose #B8325A check), "Skip for now" on the right.

- 120 px illustration placeholder labelled "pace illustration", H1 Fraunces 600 30/36 "How do you like to read?", sentence "All optional. Leave anything on No preference." in ink-soft.
- "Pace": four stacked selectable cards, each 56 px tall, radius 12, 1 px #E4D9C6 border, a radio circle on the left: "No preference", "Slow and reflective", "Balanced" (selected: 1.5 px ink border, filled ink radio, #FFFDF8 background), "Fast-moving".
- "Writing style": a three-segment control: "No preference" · "Direct and clear" · "Lyrical and descriptive" (selected = ink fill, cream text). Labels may wrap to two lines; keep each segment at least 44 px tall.
- "Plot twists": a row of five 44 px round buttons labelled 1 to 5, with "Not for me" under 1 and "Love them" under 5 in 12 px ink-soft; 4 is selected (ink fill). A tertiary text button "Clear" on the right of the label.
- "Psychological depth": the same 1–5 control with "Light" and "Deep" end labels, nothing selected, and the helper "No preference".
- Sticky footer: "Back" and ink "Continue →".
```

**Check:** every option has a visible text label; nothing relies on colour alone.
**Fix:** `Add visible text labels to every option and keep tap targets at least 44 px.`

---

## Part E — Step 3: Not for you

**Purpose:** traits to avoid (up to 5), then save all three steps together.
**Behaviour:** "Save and finish" sends the choices once. While saving, the button shows a spinner and the screen can't be changed. If saving fails, everything stays selected and a message offers "Try again".

### Paste 7 — Avoid (mobile)

```text
Design first-run setup STEP 3 for a 390 × 844 phone: "Anything you'd rather avoid?". Stepper with step 3 "Avoid" current and steps 1–2 done, "Skip for now" on the right.

- 120 px illustration placeholder labelled "avoid illustration", H1 Fraunces 600 30/36 "Anything you'd rather avoid?", sentence "We'll keep these in mind when suggesting books. Pick up to five." in ink-soft.
- Section "Not for me" with counter "2 of 5". Chips with the same size as Step 1 but a different selected style so "avoid" never looks like "love": selected = #F1E8D8 fill, 1.5 px ink border, ink text and a small "×" icon before the label. Chips: Graphic violence (selected), Explicit content, Slow openings, Ambiguous endings (selected), Heavy romance, Complex prose.
- A short summary card (#FFFDF8, 1 px #E4D9C6 border, radius 16) titled "Your reading taste" listing in small text: "Loves: Literary fiction, Historical fiction · Love", "Pace: Balanced · Style: No preference", "Avoid: Graphic violence, Ambiguous endings", with a tertiary "Edit" link beside each line.
- Sticky footer: "Back" and ink primary "Save and finish →".
```

**Check:** avoid chips look different from the love chips in Step 1.
**Fix:** `Style selected avoid chips with an ink border and × icon, not the pink fill used for favourites.`

### Paste 8 — Saving and save failed

```text
Add two more frames of Step 3:
1. SAVING: the footer button shows a small cream spinner and the label "Saving…"; chips and Back are disabled (40% opacity).
2. SAVE FAILED: everything is enabled again with the same choices still selected. Above the footer, an inline message on #FFFDF8 with a #B3261E danger icon: "Your choices couldn't be saved. They're still here, so you can try again." The primary button now reads "Try again"; next to it a tertiary text button "Finish without saving".
```

**Check:** the failure message is plain language with no error code; the choices are still visible.

---

## Part F — Done

**Purpose:** confirm setup and hand over to the app with two clear starting points.

### Paste 9 — All set (mobile)

```text
Design the final first-run screen for a 390 × 844 phone: "You're all set, Amara." No stepper, no tab bar.

- Centred 220 px illustration placeholder labelled "done illustration".
- H1 Fraunces 600 32/38, centred: "You're all set, Amara."
- Caveat 600 note in #B8325A, 24 px, centred, with a hand-drawn underline: "happy hunting"
- Sentence centred, ink-soft: "Start by finding a book you've been meaning to read, or scan a shelf to add several at once."
- Two stacked full-width buttons at the bottom: ink primary "Find a book →" and secondary (1.5 px ink outline) "Scan a shelf".
- Under them, tertiary text "Go to Home".
```

**Check:** the name from the earlier step is used; two clear starting points.

---

## Part G — Desktop

**Switch Stitch to Web mode.**
**Layout:** a two-column split. The illustration panel is on the left (forest green on Welcome and Done, paper-deep during setup) and the form is on the right in a 520 px column. The app sidebar is still hidden.

### Paste 10 — Welcome (desktop)

```text
Design the Book Hunter first-run WELCOME screen for desktop at 1440 × 900, Marginalia style, no app sidebar.
- Left half: a forest #1F3B2E panel with paper grain, rounded 24 px on the right side, holding a large centred illustration placeholder labelled "reader-corner illustration (cut-out)".
- Right half: content vertically centred in a 520 px column with 64 px padding: the small logo icon and "Book Hunter" wordmark (Fraunces 600, 22 px) at the top; display headline Fraunces 600 56/60 "Every shelf has a story."; Caveat note in #B8325A, 28 px, with underline "yours starts here"; sentence "Find books, scan a shelf, and keep a private record of what you read and what you think of it." in ink-soft 18/28; ink primary button "Let's begin →" (auto width, 52 px); under it a lock icon and "Private to you. Nothing is shared."
```

**Check:** the illustration side and text side are balanced; one button.

### Paste 11 — Setup step (desktop)

```text
Design STEP 1 of first-run setup ("What do you love to read?") for desktop at 1440 × 900.
- Left 40%: a #F1E8D8 panel with a centred illustration placeholder labelled "genres illustration" and, under it, the 3-step stepper shown vertically: "1 What you love" (current, ink), "2 How you like to read", "3 Not for you" (both #5A5048).
- Right 60%: a 560 px column, top-aligned with 64 px padding: a "Skip for now" text button at the top right; H1 Fraunces 600 40/46 "What do you love to read?"; sentence "Pick up to five of each. You can change these any time in Profile."; "Genres · 2 of 5" and "Themes · 1 of 5" chip groups exactly as on mobile (same names and selections); footer row at the bottom of the column with "Back" and ink "Continue →".
```

**Check:** same content and selections as the mobile Step 1.

### Paste 12 — All set (desktop)

```text
Design the final first-run screen for desktop at 1440 × 900, using the same split as the Welcome screen: forest #1F3B2E panel on the left with a centred illustration placeholder labelled "done illustration"; on the right, a 520 px column vertically centred with H1 Fraunces 600 48/54 "You're all set, Amara.", Caveat note "happy hunting" in #B8325A with underline, the sentence "Start by finding a book you've been meaning to read, or scan a shelf to add several at once.", then side by side an ink primary button "Find a book →" and a secondary outline button "Scan a shelf", and under them a text link "Go to Home".
```

**Check:** matches the Welcome screen's layout, so the flow feels like a pair of bookends.

---

## Part H — Tablet

### Paste 13 — Setup step (tablet)

```text
Design STEP 2 of first-run setup ("How do you like to read?") for a tablet at 1024 × 768 in portrait-friendly single-column form: no split panel. Top bar with back arrow, the horizontal 3-step stepper centred and "Skip for now" on the right. Content in a centred 640 px column, with the same controls as the mobile Step 2: the pace cards in a 2 × 2 grid instead of a stack, the writing-style segmented control, and the two 1–5 rows. Sticky footer with "Back" and ink "Continue →", the footer content aligned to the same 640 px column.
```

**Check:** nothing stretches wider than 640 px; no horizontal scroll.

---

## Quality review (Phase 7)

After Part H, check the whole module:

| Area | Question |
|---|---|
| Consistency | Same stepper, footer, chip sizes and top bar on every step? |
| Usability | Is "Skip for now" visible on every setup step, and is only the name required? |
| Functionality | Disabled Continue, limit reached, saving, save failed and photo errors all shown? |
| Hierarchy | One H1 and one primary button per screen? |
| Accessibility | Every chip and scale has a text label; 44 px targets; errors in words and icon? |
| Brand | Caveat used once per screen at most; avoid chips clearly different from love chips? |
| Data honesty | Only the listed genres, themes, traits and labels; no recommendations promised beyond "keep these in mind"? |

## For the build (later)

- Show this flow when `loadReaderProfile()` returns an empty `displayName`; after "Save and finish" or "Skip for now", go on to Done. Profile keeps the full editor for later changes.
- Steps 1–3 map one-to-one onto the existing `TasteProfile` fields; no backend change is needed.
