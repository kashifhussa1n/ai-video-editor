# AI Video Editor

A full editing style written down for Claude: captions, motion graphics, B-roll placement, pacing. Hand it a talking-head recording and it builds the edit **in code with Remotion**.

## See what you get

<img src="media/demo.gif" width="270" alt="A short edited with this skill">

<img src="media/frames.jpg" width="900" alt="More frames edited with this skill">

<sub>Samples are from a test project.</sub>

## What's inside
- `skills/editing-style`: premium house style with exact animation specs
- `skills/collage-hyperedit`: a fast collage style for Shorts and Reels
- `remotion-reference/`: Remotion source from a real edit, for Claude to build from (footage and transcripts not included)

## What it runs on
- **Renders in code: Remotion (React + TypeScript)**
- Node.js 18+
- Whisper for word timings
- FFmpeg for cutting and audio

## How to use it

1. Download this repo (**Code > Download ZIP**, or `git clone`).
2. Open the folder in [Claude Code](https://claude.com/claude-code), or copy it into `.claude/skills/ai-video-editor/` in your own project.
3. Run the setup:
```bash
cd remotion-reference
npm install
```
4. Ask Claude something like:
> Edit this talking-head video into a 45 second Short using the editing-style skill.

It's a whole kit and not a single prompt file: the code, rules and lessons ship together, so your Claude starts from a pipeline that has already made videos.

## License

Code and docs are [MIT](LICENSE). Sample media, reference frames and third-party assets belong to their respective owners and are not covered by it.
