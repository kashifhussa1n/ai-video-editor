---
name: editing-style
description: The user's video-editing style (house grammar, animation specs, channel looks), distilled from 5 reference edits. Use this whenever editing a video, planning or building animations/motion graphics/overlays/captions, choosing B-roll, or deciding where and when a visual goes, INSTEAD of re-watching or re-analysing the References folder.
---

# Editing style — use this, not the references

Everything needed to edit in the user's style is in this skill. **Do not re-open `References/` or `analysis/review/` sheets** to re-learn the style. Load only the reference file you need:

| Need | Read |
|---|---|
| Exact spec to build an animation (size, position, timing, easing, colours) | `references/animations.md` (one section per type, so read just that section) |
| Palette, fonts, objects for a channel look | `references/looks.md` (one section per look) |
| To *see* an example (only if a spec is ambiguous) | `references/examples.md` → open ONE clip or frame sheet |

Frame = 1920×1080. Timing is in frames @25 fps unless noted. At 24 fps use the same frame counts. At 30 fps multiply by 1.2.

## 1. Workflow for a new video
1. Transcribe with word timestamps: `python transcribe.py` pattern (Whisper `turbo`, `word_timestamps=True`, fp16, CUDA). Python: `python`.
2. **Pick the look.** Ask the user which client or look, or match one in `looks.md`. For a new client, build a look from their brand using the same slots: bg, accent, text, positive, negative, fonts, callback object.
3. **Tag the transcript** with the triggers in §2. Output an edit decision list: `word_time | trigger type | animation type | text/asset | duration`.
4. Build the hook first (first 30–60 s = an event every 2–3 s), then the body.
5. Place every element using the §3 timing rules. Compose with §4.
6. QC with the §6 checklist.

## 2. Trigger → visual (the core rule: when it's said, it's shown, a beat early)
| Spoken trigger | Animation type (see animations.md) |
|---|---|
| Number / stat / money / % | `counter` (or `caps-stat` text beside the speaker) |
| List "X, Y and Z" | `list-build` (one item per spoken item; earlier items stay) or `icon-badges` |
| Named person / brand / tool / app | `logo-pop` · `source-clip` + `lower-third` · `channel-page` |
| Definition / key sentence / thesis | `text-card` (typing or line reveal) |
| Rhetorical question | `question-card` (question words in the accent) |
| Quote / famous saying | `quote-card` (line 2 in the accent + grey attribution) |
| System / framework / process | `diagram-build` (node per named part) |
| Personal story / anecdote | `archival-photo` → `illustration` / literal `b-roll` per story beat |
| News / research / claim | `article-highlight` |
| Software step / "click here" | `screen-rec` + `highlight-box` / `circle` + `pip` |
| Chapter change ("that brings us to…", "number 3", "stage 2") | the look's `chapter-device`, same template every time |
| "Link in the description" / "try free" | `cta-lowerthird` (EVERY time) |
| "Subscribe" | `subscribe-mock` |
| Punchline / emotional line | `punch-in` (cut to 1.25–1.4× crop) ± `caps-caption` |
| Contrast (A vs B, do / don't) | `contrast-pair` (positive vs negative colour) |
| Opinion, argument, emotional story | **nothing.** Plain A-roll, with angle changes or punch-ins only |

Visuals are literal and specific to the word. Never use generic "mood" stock. When unsure, show the noun.

## 3. Timing rules (measured)
- **Pop-ins land 2–6 frames before the trigger word** (never after). Scale 0→105→100 % over 4 frames, ease-out (back).
- State or colour change: 3-frame cross-fade, landing on the word.
- Typing card: each word appears dim (35 % white) ~8 frames before it's spoken, then goes full white over 5 frames as it's said.
- Line-reveal card: hard cut in on the sentence's first word. Each line fades 0→100 % over 10 frames on its first word. Attribution follows 10 frames after the line ends.
- Ghost list: an item appears at 40 % opacity on its trigger word, then rises to 100 % over 15 frames.
- Hard cuts between A-roll and full-screen cards fall on word boundaries (±1 frame). No dissolves (except the look's own transition).
- Hold: until the thought ends (2–6 s). A list holds about 1 s after its last item. Exits are a 4–6 frame fade or scale-down, or simply the next cut.

## 4. Composition rules
- **Never cover the face.** Lists and checklists go top-left (x≈4 %, y≈7 %). Shift or crop the speaker right by ~15 % when a list is up. Badges and pills go beside the head. Captions go lower-left or lower-centre.
- **No speaker PiP by default (user preference):** full-screen motion graphics are pure graphics. Add a PiP (shape per look) only rarely, where her reaction matters.
- Screenshots and sites are never flat full-frame. Show them as a rounded card (radius ≈ 24 px) with a soft shadow on the look's bg, with a slow push-in of 100→106 % across the shot.
- One idea per frame. Diagrams build one node at a time.
- Outro: keep the top-right clear for the end-screen. The CTA goes lower-centre.
- A-roll cut rhythm: punchy looks every ~3 s, calm looks every 5–7 s. Hide jump cuts by alternating wide, medium and tight (punch-in) crops.

## 5. Text rules
- Bold geometric sans (Poppins / Montserrat SemiBold–Bold) by default. Condensed caps (Bebas Neue / Anton) for stat headlines. Serif (Recoleta / Fraunces) only for calm/intellectual looks.
- **Two-tone emphasis:** base text in white, key phrase in the accent colour (or a pill). On two-line cards, line 1 is the setup (white) and line 2 is the payoff (accent).
- Sentence case for narration. CAPS for labels ("WEALTHY PEOPLE:") and punchlines.
- On-screen text = a keyword, a paraphrased label, or the one key sentence. Not full subtitles, unless the look uses word-by-word captions (V1 navy).

## 6. Pacing and QC checklist
- Hook (0–60 s): an event every 2–3 s, with title, proof (stats, logos, faces, channel page), payoff preview and CTA.
- Body: average one event per 6–8 s, in bursts on lists, frameworks and stats. Plain stretches of 30 s–3 min are OK for opinion or story.
- One **callback object** per video (roadmap, running checklist, stage card + board, index cards) that returns at every chapter and grows.
- QC: every list item appears on its word · every name has a visual or lower-third · every CTA has the graphic · no overlay on the face · no PiP unless it earns its place · chapter device is identical each time · end-screen area is clear.

## Source material (only if truly needed)
Full style guide: `analysis/STYLE_GUIDE.md`. Per-video logs: `analysis/notes/v1..v5_log.md`. Clips: `analysis/animations/`. Frame sheets: `analysis/frames/`.
