# Animation specs

1920×1080. Frames are @25 fps. Sizes are approximate, measured off the references. Colour tokens (`BG`, `ACCENT`, `TEXT`, `POS`, `NEG`, `FONT`, `PIP`) come from the chosen look in `looks.md`. Each section has **When**, **Build**, **Timing**. Read only the section you need.

---
## text-card (typing) — full screen
**When:** a definition or the key sentence of a section. **Build:** full-screen `BG` card (V1 adds a blueprint grid: 1 px dashed lines at 10 % white, crosshair "+" marks at the corners). Text is left-aligned in a block starting x≈18 %, y≈40 %, `FONT` SemiBold 34–40 px, max ~45 characters per line, 1–3 lines. The keyword is in Bold or in an `ACCENT` pill. **Timing:** hard cut in on the first word. Each word appears dim (35 % white) ~8 f before it's spoken and goes to 100 % over 5 f as it's said. Hold 15 f after the last word, then hard cut out.

## question-card / quote-card — full screen
**When:** a rhetorical question, a famous saying, or "the truth is…". **Build:** `BG` gradient (V4: #250911 at bottom-left → #0D0D0D at top-right, with a subtle radial lift). Text is centred or left block at y≈40 %, `FONT` Bold 38 px. Line 1 is `TEXT` white. Line 2 (the payoff, or the question words) is `ACCENT`. Quote attribution is right-aligned under the text, italic 22 px, 50 % grey, humorous ("- A wise person", "- A very clever person"). Variant: a single-word card ("So") on black for a dramatic pause. **Timing:** hard cut in on the first word. Line 1 fades in over 10 f. Line 2 fades in over 8 f on its first word. Attribution fades 10 f after line 2. Hold 10–15 f, then cut. A question card may type word-by-word instead (V4 9:36).

## caps-stat — over A-roll
**When:** a striking number or phrase ("TWO FULL BUSINESS DAYS"). **Build:** condensed CAPS (Bebas/Anton) 110–140 px, white, stacked 2–3 lines on the empty side of the speaker (speaker shifted right). Optional `ACCENT` on the number. **Timing:** each line slams in (scale 120→100 % + motion blur, 3 f) on its word, 2 f early. Hold to the end of the sentence.

## caps-caption (two-register captions, V3)
**When:** a rule or punchline. **Build:** centred lower-third. Line 1 is white CAPS Bold 54 px. Line 2 is CAPS with a gold→orange vertical gradient (#F5D36B→#E58A1F). Narration register: sentence case white 40 px with key words Bold `ACCENT`. **Timing:** words pop per word (2 f scale-up), 2 f early.

## wordbyword-caption (V1 only)
**Build:** lower-left at x≈6 %, y≈80 %, white SemiBold 40 px, 2 lines max. The active and spoken words are 100 % white, upcoming words 40 %. Keywords get an `ACCENT` pill (blue #0753C5, radius 8, white text) or a colour (green = good outcome). **Timing:** each word brightens exactly on its timestamp. The line block changes at a sentence or clause break.

## list-build — over A-roll, top-left
**When:** any spoken list. **Build:** speaker reframed right (crop 110 %, shift +15 % x). Block at x≈4 %, y≈7 %. Optional title line in `ACCENT` (V4 "Proven Pathways:" yellow Bold 40 px; V1 blue pill title). Items are `FONT` SemiBold 30 px, line height 1.5, each with a bullet: V4 green ✓ (#39C24A), V1 yellow dot + grey sub-line, V2 red ▶. Numbered variant: "1. Spend it all / 2. Reinvest" in `ACCENT` Bold 44 px. Comparison variant: two titled groups in CAPS (`WEALTHY PEOPLE:` / `POOR PEOPLE:`). **Timing:** "ghost" mode (V4) puts each item at 40 % opacity ON its trigger word, then 100 % over 15 f. "Pop" mode (V1/V2) slides each item in from x-20 px + fades over 5 f, 3 f early. Items are paraphrased labels, not verbatim. Hold ~1 s after the last item, then fade out over 6 f or cut.

## icon-badges — around the head (V1)
**Build:** circles 90 px in `ACCENT` yellow (#F5D90A) with a black line icon. White label 22 px below. Placed in an arc around the head (left, right, below), never on the face. **Timing:** each badge scales 0→108→100 % over 5 f, landing 5 f before its word. The label fades in 2 f later. All stay until the list ends.

## pill-labels — beside the head (V5)
**Build:** white rounded rect (radius 12, padding 14×24 px), black serif (Recoleta) 30 px, soft shadow (0 4 12 rgba(0,0,0,.25)), at y≈27 % on the left and right of the head. States: white (neutral) → `POS` green #C9EFD6 → `NEG` pink #F4A8A8. **Timing:** pop in 2–3 f before the word (3 f, slight overshoot). State change is a 3 f cross-fade on the word. Hold until the idea ends.

## logo-pop
**When:** a brand, tool or app is named. **Build:** logo on a white rounded tile (or the logo alone with a drop shadow), 120–200 px, beside the head or lower-left; several logos sit in a row. V5: logo inside a white rounded box, lower-centre. **Timing:** scale pop over 4 f, 3 f early. Hold for the sentence. Fade out over 4 f.

## lower-third (person / creator / source)
**Build:** V1 is a white Bold name over a grey role line, lower-left, with a thin `ACCENT` bar. V5 is a white serif name 34 px plus a small 16 px "418K Subscribers", lower-left, no box. **Timing:** fades or slides up 8 px over 6 f at the first frame of the clip. Hold 2–3 s.

## counter
**Build:** big numerals (thin or Bold, 160–220 px) centred, often with a logo or icon and a unit label below. V1 sits on a glowing planet-arc with avatar bubbles. V3 sits on light grey with motion blur on the rolling digits. **Timing:** counts from ~85 % of the target to the target over 20–30 f, ease-out, finishing on the spoken number.

## diagram-build
**When:** a framework, system, funnel, tree or flow. **Build:** nodes are `ACCENT`-filled rounded pills (radius 999) or glass cards with white Bold text. Connectors are dashed 2 px lines in 50 % white that draw on. The active node is filled and the rest are outlined. Flow variant (V2): logos with arrows (Fathom → n8n → Vault). Slide variant (V2): white slide, condensed title, numbered cards 01/02/03, the active card dark-filled. **Timing:** each node pops (4 f) when named. Its connector draws over 6 f just before the next node. The camera may push slowly (100→108 %) across the whole build.

## chapter-device (per look; keep it identical every time)
- **V1 roadmap:** a glowing blue squiggly path with numbered node circles on navy. The camera flies along the path (2 s, ease-in-out) to the node and the chapter title "01 Redefine The Scoreboard" types on beside it. Other nodes are dim.
- **V3 chapter card:** black/copper card, gold neon icon in a frosted-glass tile, title in gold types on with a blinking cursor, white subtitle in brackets. About 3–4 s.
- **V4 stage card + board:** pure black with slowly drifting grey topographic lines, white Bold "Stage 4 of 5" centred, 2 s, on "That brings us on to…". Then cut to the top-down physical board where a hand places a round sticker icon for the stage as it's named ("…is called acceleration").
- **V5 card:** a new handwritten index card is written on the desk-cam.

## punch-in
Cut (not zoom) to a 1.25–1.4× crop centred on the face for a punchline or emotional line. Return to wide on the next sentence. Optionally alternate between two A-roll angles.

## pip (speaker over full-screen inserts)
- V4: circle Ø≈300 px, bottom-right (margin 40 px), 4 px white ring, shadow.
- V2: rounded rect ≈420×236, radius 16, bottom-right, shadow.
- V5 desk-cam: rounded rect ≈300×360 (tight crop), radius 20, thin light border, top-left. On web cards it sits on the right.
Always on while an insert is full-screen.

## screen-rec / ui-card
Recording or website as a rounded card (radius 24) on `BG` (teal, cream, dark grid, navy) with a shadow and PiP. Zoom to the element being discussed (scale 140–200 %, 12 f ease-in-out). **highlight-box:** red (#E02424) rounded rect stroke 4 px drawing on over 6 f around the element. **circle:** a cyan hand-drawn ellipse that draws on over 8 f. **Text selection sweep:** a blue highlight moving left→right over 10 f. UI mocks (YouTube page, tweet, calendar, ChatGPT, DM chat) slide up 40 px + fade over 8 f.

## article-highlight
News or article screenshot as a card. A yellow (#FFE34D at 70 %, multiply) highlighter sweeps left→right across the key line over 10–12 f, landing as the claim is said. Slow push-in. PiP on.

## archival-photo / illustration
Story beats: a real photo (tilted ±4°, white border, shadow, on dark bg; several photos fly in one by one, 6 f each). Then a flat-vector illustration of the same scene (match-cut: photo → identically posed cartoon). Split-screen panels (2–3) separated by `ACCENT` bars sliding in when the speaker lists several activities. Labels on illustrations are sticker-style (red/white, slight rotation).

## b-roll (literal)
One literal stock shot per concrete noun (a scale for "weight", a calendar for "month 5"), 1.5–3 s each. A caption can continue over the B-roll.

## cta-lowerthird
**When:** "link in the description", "try it for free". **Build:** V4 is "TRY FOR FREE" (`ACCENT` yellow CAPS Black 56 px) over "LINK IN DESCRIPTION" (white CAPS Bold 44 px), centred at y≈82 %, with two hand-drawn curved white arrows from the text ends pointing down. V5 is a white pill "Link in description" (black serif 28 px), lower-centre. **Timing:** pops 3 f before "link". Arrows draw on over 8 f. Hold 2–3 s. Use EVERY time a link is mentioned.

## subscribe-mock
White rounded bar, lower-centre: channel avatar, channel name, red SUBSCRIBE button. A cursor moves in (10 f) and clicks: the button turns grey "SUBSCRIBED" and the bell rings. Synced to "subscribe".

## contrast-pair
Two items side by side or stacked, coloured `POS` vs `NEG` (V5 green vs pink pills; V4 numbered options; V3 toggle flipping red→green on "turn it on").

## transitions
Default is a hard cut. Look-specific: V2 white light-leak flash (8 f) between sections; V1 camera move along the roadmap; V4 hand-wipe gag (a sponge wipes the text) used once per video at most.

## sound
A pop or whoosh on every pop-in, a soft click on UI and subscribe, a typing tick on typing cards. Music bed ducked −18 dB under speech.
