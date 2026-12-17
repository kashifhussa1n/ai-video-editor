---
name: collage-hyperedit
description: SEPARATE "collage hyperedit" style for vertical shorts, distilled frame-by-frame from two reference reels (Dec 9, analysis/refs_dec9). Use ONLY when the user asks for a hyperedit in "the reference style" / "collage style" / "this style" pointing at those refs. Never use it for, or mix it into, the house premium style (editing-style skill). Covers layout modes, pacing numbers, captions, collages, headings, stickers, type, colours, the code location and a QC checklist.
---

# Collage hyperedit: a separate style

> **Isolation.** This style sits beside the house style; it never replaces it. 
> - Never edit house-style files (`kit.tsx`, `captions.tsx`, `common.tsx`, `shorts/`, `hyper/`, `premium/`) or the `editing-style` skill to make this style work.
> - Collage code lives only in `src/collage/` of the Remotion project.
> - It may *read* shared data: timing JSON, `aroll_*.mp4`, `public/clips`, `public/assets`.

Source study: `analysis/refs_dec9/REFERENCE_ANALYSIS.md` (contact sheets are in the same folder). Don't re-study the refs; this file is the spec. Canvas is 1080×1920 at 25 fps (refs: 720×1280 at 30 fps, so all sizes below are ×1.5).

## 1. Pacing targets (measured)
- **Something new about every 2 s** (refs: 1.9–2.1 s between visual events). No stretch longer than about 5 s without a new element.
- **Layout or shot change about every 3.5–4 s** (refs: 22–25 hard cuts in 87 s).
- **Captions change on every word** (about 3 per second), so the frame is never still.
- Hook (0–4 s): open on a built collage around her framed video, adding an image every 3–5 frames.

## 2. Motion: hard cuts only
Every element simply **appears** on its trigger frame (refs checked at 10 fps: absent in frame N, present in N+1).
- No pop, scale, slide, blur or easing. No zooms.
- Things leave by the next cut.
- Collages add one image every **3–5 frames**.
- Lists add one item per spoken item, landing on the word (0–2 frames early).

## 3. Four layout modes (rotate them; never the same mode twice in a row for long)
| Mode | Build (1080×1920) |
|---|---|
| **A. Full A-roll** | Her full frame; one-word caption at y ≈ 1150 (chest); optional heading at the top; stickers beside her head |
| **B. Window on accent page** | Solid accent page. Her video in a framed window about 74% wide (≈ 800×880) at y ≈ 300, white 6 px border, small shadow. Stickers or cards around it. The window may jump to another position or size between beats (a hard cut) |
| **C. Window on white page** | The same window on #FEFEFE. Variants: b-roll window on top + her window below (split); her small window top-left + cards or screenshots beside it; heading text above and below the window |
| **D. Full b-roll** | Full-screen clip for 1.5–3 s (celebrity, product, literal action, meme); the one-word caption carries on |
Text-only beat (a sub-mode of B or C): a blank page with one small line or one big word, for 1–1.5 s.

## 4. Type and colour
- **Font:** a plain grotesque. Use **Inter** 600–700 (or Helvetica/Arial), **lowercase**, tight tracking. Never Playfair or any serif here.
- **Colours:** white #FEFEFE pages + **one accent** for pages, headings, pills and borders + raw, ungraded A-roll. Refs accent: magenta #FC01BA. Keep the accent a single constant so the client colour can be swapped. No gradients, glass or blur.
- **One-word caption:** white, about 64 px, faint shadow, centred. On white pages it turns accent-coloured.
- **Chapter heading:** one lowercase word or short phrase, 700 weight, about 72 px, **underlined**, pinned at the top (y ≈ 150). It stays up for the whole chapter while the layouts change under it. White on video or accent pages, accent on white.
- **Labels and pills:** 30–40 px lowercase in small rectangles (accent fill + white text, or white fill + accent text), 4 px radius.
- **Stickers and cards:** rectangular cut-outs (photos, screenshots, notes) with a thin white border and a small shadow, slightly rotated (±3°), overlapping.

## 5. Devices (trigger → device)
| Trigger | Device |
|---|---|
| People / "everyone" / a list of examples | **Collage build**: 3–20 images added one every 3–5 f, overlapping at random offsets |
| Chapter change | **Heading** swaps (an identical template every time) |
| A noun or idea she names | **Label or sticker** beside her head, on the word |
| Contrast or question ("would you rather… or…") | **Pill pair**, the second pill landing on "or" |
| A numbered or listed point | **List build** on a white page, one item per beat, each with a tiny visual |
| Punchline / one-word emphasis | **Text-only page** (one big word) or a giant word over the A-roll |
| Story / anecdote | "storytime:" tag + small arrow notes + a framed b-roll inset |
| Literal noun (product, place, action) | **Full b-roll** (mode D) or a framed b-roll window (mode C) |
| CTA | Pill under her chin ("comment 'x'"), accent on white |

## 6. QC checklist
- [ ] No gap longer than about 5 s without a new element; on average one every ~2 s.
- [ ] Hard cuts only: grep the collage code for `spring`, `interpolate` on opacity or scale, and `blur`. There should be none.
- [ ] Captions are one word at a time from frame 0.
- [ ] Every chapter has a heading, built from the same template.
- [ ] All four layout modes are used, with none held longer than about 6 s.
- [ ] Every collage image or clip has a known source (downloaded with the user's OK, or a free licence). No unsourced memes.
- [ ] No house-style file changed (`git status` / timestamps).

## 7. Code and assets (first build: Short 2 "Delay the ask", 2026-12-09)
- Project: `projects/shorts_training_take2/v2/remotion/`.
  - Kit: `src/collage/ckit.tsx` (Her, Win, Card, Clip, Heading, Pill, Big, OneWord, `ACC`).
  - Edit: `src/collage/Short2Collage.tsx`, a `BEATS` table of `{a, b, bg, head?, cap?, el}` in absolute frames, plus `CHAPTERS`.
  - Composition id `Short2-Collage`.
- Assets: `public/collage/` holds stills (k* Kylie, r* Rock, c* Conor/Proper 12, s* free stock) and raw 9:16 b-roll (`b_*.mp4`). Celebrity clips are reused read-only from `public/clips/`.
- A-roll face is at src (1030, 370) in the 1920×1080 frame. `Her` with `w/h` frames head to hands (`span` 820, `fy` 560).
- Gotchas:
  - Components used inside a module-level beat table must be declared above it (a TDZ crash otherwise).
  - Check b-roll starts: `proper_pour` opens near-black, so use `proper_barrel` for a window.
- Output: `renders/revision1/Short2_Delay_the_ask_COLLAGE_*.mp4`. The premium `Short2_Delay_the_ask_HYPER_*` stays as its own deliverable.
