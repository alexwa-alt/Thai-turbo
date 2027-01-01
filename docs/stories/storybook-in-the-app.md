# Putting a storybook on the Tales tab

How a story is set up in the game, as 1A2 (the little buffalo) does it. Making the story itself (words and pictures) is covered by the skill (saved instructions) in `.claude/skills/new-storybook/`.

## Where things are

| What | Where |
|---|---|
| Words, cast, warm-up, how words sound | `data/tales.js` |
| Shelf, ways of reading, who is speaking (names) | `src/76-tales.js` |
| The book: pictures, movement, words and faces on the page | `src/77-tale-player.js` |
| Practise panel | `src/78-tale-practice.js` |
| AI feedback and MP3 | `src/79-tale-reading.js` |
| Warm-up before a story | `src/80-tale-warmup.js` |
| Pictures | `game/art/books/<id>/` |
| Tests | `tests/tales.js` |

**Before a second story:** the page staging in `src/77-tale-player.js` (`PAGES`, `PIECES`, `LINED`) belongs to 1A2 and must move beside that story's words.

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

`warm` holds a hook, a few words and the steps. **It must not give the story away:** teach only what the first pages open with, use no picture or line from later on, and say nothing in the hook that the blurb doesn't. Meet a word, recall it later with others between, then build a line from words already met. The reasoning is in the owner's two documents on the learning loop.

## Bringing in a tale built on its own page (2B2)

2B2 was built outside the app, as one page (`trials/storybook/2B2/`). It does not yet fit the way 1A2 is set up. To do when it moves:

| Item | Now | Needed |
|---|---|---|
| Back to Tales | Restarts the book | Close the book and return to the shelf |
| Lines | `L(who, Thai, romanised, English)` in `book.js` | `data/tales.js`, with Thai split into words, meanings and sound-alikes |
| Thai above words, hear it, practise, recording | Not there | Decide which the tale gets |
| Pictures | Built into `art.js` and `pieces.js` as text (the page is about 4 MB) | Files under `game/art/books/2B2/` |
| Fonts | Copied into the page | Use the game’s own |
| Page styles and names | Styles the whole `body`, and uses global names | Keep inside the book’s own box, so neither breaks the game |
| Turning an upright phone | Turns `body` | Use the app’s own way if it has one, and keep taps measured to match |
| Keyboard, screen reader, mute setting | Own mute button only | Follow the app’s settings |

Then screenshot every page on the shapes in the [paper theatre guide](paper-theatre-guide.md#scenes-and-screens), and try it on a real phone.
