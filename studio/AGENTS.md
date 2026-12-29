# Working in Studio

For course production and review, read [EDITORIAL.md](EDITORIAL.md) and [READING.md](READING.md) first. [MUSIC.md](MUSIC.md) covers the project owner's music scope and attribution. Use the [visual guide](VISUAL_CONSTITUTION.md) for drawing and the [Studio README](README.md) for commands.

## Choose the existing entry point

- **Recorded lectures.** Use the lecture's continuous timeline, transcript and board map. Follow actual word and pen times. The [MIT reader](../mit6041/frame.cjs) imports `core/` directly. Do not rebuild a recording through `studio clock` or `web-import`. Those paths can insert gaps and move every subsequent cue.
- **Projects under `projects/<slug>/`.** Preserve the project's source, manifest, bilingual segments, word timings and cut files together. Use the CLI gates below for that format. Existing locked editions keep their own clocks.
- **Engine benchmarks.** Follow the fixture's source, prompt and rubric. Synthetic time, paper plates and timed question holds in fixtures do not set classroom pacing.

## Validate what changed

- For `core/` changes, run the Studio regression tests and type check. Render examples from the affected course, including both sides of transitions. Confirm text, alignment and colour in decoded frames. Recheck other consumers of shared drawing code.
- For CLI production projects, run `check` and `preview` and inspect every preview. An independent read-only reviewer must check subtitle boundaries against 50 ms WAV levels, word and board timing, 1080p images, and type sharpness and encoding. Record only the reviewer's actual result. A blocked or missing review stays open.
- Verify `signoff` before `render`. Changes to the act files, narration, word timings or `core/draw.ts` invalidate the stored hashes. Refresh previews and obtain a fresh review when needed. Never use a benchmark exemption for a course.
- Run `qa` and watch and listen to the encoded result. Check both soundtracks, both subtitle presentations and the final words. Identify any test you could not run and any unresolved issue.
