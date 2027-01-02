# Putting a storybook on the Tales tab

How a story is set up in the game, as 1A2 (the little buffalo) does it. 2B2 (paper theatre) has its own player: see the end of this page. Making the story itself (words and pictures) is covered by the skill (saved instructions) in `.claude/skills/new-storybook/`.

## Where things are

| What | Where |
|---|---|
| Words, cast, warm-up, how words sound | `data/tales.js` |
| Shelf, ways of reading, who is speaking (names) | `src/76-tales.js` |
| The book: pictures, movement, words and faces on the page | `src/77-tale-player.js` |
| Practise panel | `src/78-tale-practice.js` |
| AI feedback and MP3 | `src/79-tale-reading.js` |
| Warm-up before a story | `src/80-tale-warmup.js` |
| Pictures | `game/art/books/<id>/` (cut-outs on two sheets: see [below](#pictures-go-in-on-sheets)) |
| Tests | `tests/tales.js` |

**Each story has its own pictures and movement.** `src/77-tale-player.js` belongs to 1A2. A story with a player of its own sets `paper:true` in `data/tales.js`, and the shelf, ways of reading, warm-up, Practise panel and reading modes work with it unchanged.

## Pictures go in on sheets

**Every story goes into the game this way** (the owner’s rule, 2 January 2027). An artifact holds 512 files at most, so a story’s cut-outs are packed on two sheets instead of one file each. 1A2 went from 35 files to 16, and opens about as fast as before. Nothing changes while a story is being tried out on its own page: this is done when it goes into the game.

1. **Keep one picture per file in the source folder** (`trials/storybook/<id>/art/`; 1A2’s is `trials/storybook/art/`). Change a picture there, never on a sheet.
2. **Add the story to `STORIES` in `tools/story-sheets.py`**: its source folder; the pictures shown on their own outside the book (speakers’ faces and warm-up pictures); and the ones the opening page draws.
3. Run `python3 tools/story-sheets.py && ./build.sh`. It writes `sheet-cover.webp` (the opening page’s pictures) and `sheet.webp` (the rest). Commit what it writes.
4. **In the player**, load with `tlPictures(book.art, names, A)` and draw with `tlDraw(…)`, both in `src/76c-tale-sheets.js`. Draw straight from the sheet. Don’t cut pictures back out into canvases: that made 1A2 open many times slower on a slowed machine, and small pictures jagged. A canvas’s own `drawImage` can’t take a picture that is on a sheet.
5. Compare screenshots of every page with the ones from before, and time the opening.

The backgrounds and the cover stay as files of their own. A story with a player of its own that already joins its pictures into one file, as 2B2 does (`art.js`), needs no sheets: the rule it keeps is the same, a handful of files and not one for each piece. `tests/tales.js` fails if the game passes 512 files.

## The ending

On the last page a card comes up: **จบแล้ว** (`Jòb láew`, The End) and a **Back to Tales** button that closes the book. It is the same for every story and needs nothing added. The words are `MORE.tales.end` in `data/tales.js` (a book may give its own `end`), the card is `tlEndCard` in `src/76-tales.js`, and `src/77-tale-player.js` decides when it shows: a couple of seconds after the last line, or at once if the reader tries to go on. It sits near the top right, so keep that part of a last page calm.

## On the shelf

Each story in `MORE.tales.shelf` says who it is for (`c` children, `a` adults) and has one or more topics from `TL_TOPICS` in `src/76-tales.js`. The reader filters by both. Tag a new story when you add it. The first tags (1 January 2027) came from the briefs: the briefs' "read with a child" stories are for children, "adult life" stories for adults, and each folk tale was judged on its content.

## The words

A book's line is `[Thai, romanised, English, its Thai words split by spaces]`, one Thai word for each romanised word. Add meanings for any new words, and a sound-alike for every word (`MORE.tales.sounds`). New Thai needs a Thai speaker's check.

## Thai above the words

For a reader who knows some symbols but not yet whole words: each word's Thai sits over its romanised form, with known letters and marks picked out (`thaiAbove` and `thaiPic` in `src/77-tale-player.js`). A word the reader can fully read shows in Thai alone, as before. A button in the book turns it off and on, and Menu, Settings removes it altogether. A new story needs nothing extra, only its Thai words in each line. Leave room: the lines sit further apart while it's on.

## Showing who is speaking

The owner chose **faces beside the lines** (1 January 2027) over speech bubbles, words placed by their speaker, and a moving speaker: it works the same on every page, keeps the reading order, and needs no hand-placing of text.

- `cast`: for each speaker, a name, a colour, the picture the face is cut from and where the face is in it. Colours must read on cream and differ from each other. The face is the main cue; colour only helps.
- `who`: for each page, one entry a line.
- A face shows beside a speaker's first line, and again only when the speaker changes.
- **One speaker per line.** Split a line that mixes narration and speech.

| Case | What to do | Built? |
|---|---|---|
| Narrator, including a third-person narrator who knows everything | `''`: plain black text, no face. Reported speech is narration too | Yes |
| A voice the reader mustn't know yet | A cast entry with no picture: a "?" face and a colour that gives nothing away (1A2's page 7) | Yes |
| A narrator who is a person in the story | Put them in the cast | Yes |
| Two or more speaking together | Overlapped faces | Not yet |
| Narration and speech on one row, such as "…," said the duck | Two pieces on one row | Not yet |
| A thought, not said aloud | Their face, faded | Not yet |
| The same person much older or disguised | A second cast entry with the same colour | Yes |

Check each face by eye after adding it: screenshot every page.

## The warm-up

Every new story has one. The lines are written to the reader’s level so that the warm-up’s 5 to 10 words are the only new ones ([the rule](new-storybook-skill.md#language-for-the-level)). `warm` holds a hook, a few words and the steps. **Teach the words this reader is likely to stumble on in this story**, not ones their level already knows (the owner’s request for 2B2: giant, crystal ball, lightning, thunder). **It must not give the story away:** a word may come from later on, but use no picture from later on, build only lines that don’t tell what happens, and say nothing in the hook that the blurb doesn't. Meet a word, recall it later with others between, then build a line from words already met. The reasoning is in the owner's two documents on the learning loop.

## A tale with its own player (2B2)

2B2 was built outside the app (`trials/storybook/2B2/`, left as it was). The app has its own copy, changed to fit.

| What | Where |
|---|---|
| The book: puppets, pop-up, scenes, thunder, words on the page | `src/tales/2b2/` (`build.sh` joins it into `game/art/books/2b2/player.js`) |
| Puppet pictures | `trials/storybook/2B2/art.js` and `pieces.js`, built into `game/art/books/2b2/art.js` |
| Cover and speakers' faces | `game/art/books/2b2/*.webp` |
| Fetching it, and wiring it to the app's buttons | `src/81-tale-paper.js` |
| Page styles, all kept inside `.tale-view` | `css/76b-tale-paper.css` |
| Words, cast, warm-up | `data/tales.js` |

The two files are fetched only when the book is opened, about 4 MB. The player is handed what it needs from the app (how to split and show a line, Thai above words, sentence English), because it loads after the app and can't see the app's functions.

**The words now live in `data/tales.js`.** Change a line there, not in `trials/storybook/2B2/book.js` or `words.md`, which are the record of the page as it was first built.

Still to check: a real iPhone (speed and memory), the sound, and recording while the book is open.
