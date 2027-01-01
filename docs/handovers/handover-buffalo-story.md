# Handover: putting "Little buffalo looks for Mum" into Yak Rian

**Done:** the story is in the game. For how it is set up now, see [storybook-in-the-app.md](../stories/storybook-in-the-app.md). What follows is the original note.

For the agent doing the port. Written 31 December 2026 by the agent that made the story.

The story (id 1A2, level "Just starting") is finished as a stand-alone trial page. The owner approved its look and movement ("it looks perfect"). **Do not restyle it or redraw it.** Port it so it looks and behaves the same inside the app.

## Before you start

1. Read `CLAUDE.md` and `CONTRIBUTING.md`. They bind.
2. Ask the owner what is in scope. This story was built as **pictures, words and movement only**. The wider feature (reading aloud, recording, AI feedback) is planned in `docs/stories/read-aloud-plan.md` but **not built**.

## Files

| File | What it is |
|---|---|
| `trials/storybook/play.html` | the page: layout, buttons, styles, fonts |
| `trials/storybook/play.js` | the player: page layout, painting-in, idle movement, transitions, taps |
| `trials/storybook/story.js` | all the words, `STORY={title,pages:[{art,lines:[[romanised,Thai,English]]}]}` |
| `trials/storybook/art/*.webp` | the pictures, about 3.7 MB in all. `*-line.webp` are outlines used for the sketch-in |
| `trials/storybook/art/seeds.js` | the order in which each outlined picture paints itself (made by `cut.py`) |
| `docs/stories/story-briefs.md` | the brief (search `1A2 |`) and the writing rules (`META`) |
| `docs/stories/story-register.md` | the style and devices used, so later stories differ |
| `.claude/skills/new-storybook/` | how stories are made; read `lessons.md` before changing anything visual |

Also in `trials/storybook/`, but **not part of the finished book**: `index.html`, `book.*`, `live.*`, `page*.js`, `mural.js`, `puppet.js`, `watercolour.js`, `cast.js`, `brush.js` (earlier experiments) and `transitions/` (demos for other stories: see [making-demos.md](../guides/making-demos.md)).

To run the trial, serve the `trials/storybook` folder over a local web server and open `play.html`. The owner's private copy is at https://claude.ai/artifact/Dmq6hczigh9DoWPN1NYPdH. It predates the two spelling fixes below.

## The Thai

### How it was made

An AI (Claude) wrote it directly from the story brief: everyday spoken Thai, one repeated question and answer, short lines. The romanisation was written by hand to the `SPELLING` rules in `game/words.js`, working tones out from the Thai spelling. No dictionary service, transliteration tool or translator was used. **No Thai speaker has read any of it.** Gemini made pictures only, not words.

### What has been checked

On 31 December 2026 each word was searched for in the app's existing data, and the lines were reread against `SPELLING`. That found two errors, now fixed in `story.js`:

| Was | Now | Why |
|---|---|---|
| `Mooh` (มอ, two pages) | `Moh` | long ออ is written `oh`; `oo` is never used |
| `kít-tǔeng` (คิดถึง) | `kíd-tǔeng` | a final stop is written `d`; the app already spells it this way |

A word being found in the app shows only that the spelling occurs somewhere, not that it is the same word or that it is right. This was not a full independent check.

### How sure I am

These are my judgements, not measurements.

| Part | Confidence | Notes |
|---|---|---|
| Everyday words (แม่, เห็น, ไหม, ดู, น้ำ, บ้าน, ถนน, เย็น, อยู่) | high | common words, standard spellings |
| Sentence patterns (พี่…เห็นแม่ไหม, ไม่เห็น ดู…สิ, ลองเรียกแม่สิ) | fairly high | natural to me; a Thai speaker may prefer extra softening words such as จ๊ะ |
| Romanised tones | fairly high | rule-based; check any word the app does not already have |
| Animal sounds (ก้าบ, อ๊บ, โฮ่ง, กุ๊ก, มอ) | moderate | the usual written forms as I know them; มอ is what cattle say, so ask whether it suits a buffalo |
| Words for the sounds and story (`gâab`, `ób`, `gúg`, `moh`, `jǎa`, `gòb`, `klohn`) | moderate | no matching spelling found in the app, so nothing to compare with |

Until a Thai speaker has read it, the app should mark it as unchecked (`unsure(line)`, see CONTRIBUTING.md). Ask the owner to have it read, and give them the lines from `story.js` side by side.

## How the book behaves (keep all of this)

- Cover, then 9 pages. Landscape; on a narrow portrait phone the whole view is turned sideways with CSS.
- Each page paints itself in stages, then lives (breathing, blinking, ripples, grass). Words appear line by line.
- Tap goes on. A tap while a page is still arriving finishes it. A tap on the left 22% goes back. A tap in the lower middle makes the characters repeat their action. Swipes and arrow keys also work.
- Buttons: back, next, English, replay page. They fade after 2.5 seconds.
- Transitions: a trot (the world slides past), dusk washing over, a push into the mud, a mud splash.
- With "reduce motion" switched on, pages change by a plain fade.
- Mum is visible in the mud from the first page. That is the point of the story: do not crop or cover her.
- There is **no sound**. The owner accepted this for now.

## Porting traps

- **Names will clash.** `src/*.js` share one scope, and `play.js` declares `W`, `H`, `c`, `x`, `make`, `clamp`, `ease`, `page`, `go`, `words` and more at the top level. Wrap it in one function.
- **It never stops.** It has an endless animation loop, a `setInterval`, and window-wide key listeners. Add a clean shutdown for when the reader leaves the book, and a way out (the trial has no close button).
- **Full screen and rotation** are requested on tap, and `play.html` styles the whole window. Scope these styles to the book and restore on exit.
- **Fonts** (Mali, Sarabun) load from Google's server. The app keeps its own in `game/fonts`, and CONTRIBUTING.md says no new fonts. Ask the owner: the words are drawn on the picture in Mali, so a swap changes the look they approved.
- **Colours and gradients:** the CONTRIBUTING.md rules are for the app's screens. The pictures necessarily use gradients. Keep the artwork as it is and follow the app's rules for any menu or shelf around it.
- **Words are painted on the canvas**, so they cannot be selected or tapped, and `tapLine` does not work on them. A screen reader gets only the romanised lines (`aria-label`).
- **Script setting:** the brief says the app should swap in Thai letters as the reader learns them. The trial shows romanised Thai only.
- **Loading:** all pictures load before the cover shows, from the relative path `art/`. Put them somewhere under `game/` (for example `game/art/books/1a2/`), which is what `tools/app-version.js` copies, and load them only when the book opens, not at app start.
- **Memory:** it keeps several canvases of 2200 × 1228. Release them on exit; older iPhones are the risk.
- `window.claude?.hot` lines at the end of `play.js` belong to the trial page and can go.

## Pictures

Made with Google's `gemini-3-pro-image` (the stilt house with `gemini-3.1-flash-image`), then cut out by `cut.py` and `cut_page1.py`. The **raw pictures are not in the repo**, only the finished cut-outs, so those scripts cannot be rerun as they stand. You should not need to: copy `art/` unchanged. No new pictures or spending are needed for the port. Details: `trials/storybook/api-usage.md`.

## Not tested

- The trial has been checked with screenshots and by the owner looking at it. I don't know which devices they used. Test on a real iPhone.
- Memory use and loading time, especially on mobile data.
- The Thai, by a Thai speaker.
- Nothing has been run inside the app.

## Finishing

- Add tests as CONTRIBUTING.md describes, including opening, leaving part-way and reopening. Run `./build.sh`.
- Words with a meaning: run `node tests/rom.js` and `node tests/gl.js` once the lines are in the app.
- Grammar: the story uses patterns (ไหม, ไม่, สิ, ลอง). Check `docs/learning/grammar-checklist.md` and tell the owner what changed or that nothing needed to.
- If you save anything new (such as which page was reached), follow the saved-progress and privacy rules.
