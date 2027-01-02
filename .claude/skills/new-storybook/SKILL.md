---
name: new-storybook
description: Make a new illustrated, animated Thai read-aloud storybook for Yak Rian, from story brief to a finished artifact, including its page transitions and animations. Use when the owner asks for a new story or storybook, the next story, a transition or animation effect, or changes to how stories are made.
---

# Make a new storybook

For paper theatre, read [docs/stories/paper-theatre-guide.md](../../../docs/stories/paper-theatre-guide.md) as well, and for watercolour or ink wash [watercolour-ink-guide.md](../../../docs/stories/watercolour-ink-guide.md). Every tale: start with "How to make an effective tale" in [lessons.md](lessons.md).

The standard to match is story 1A2, "Little buffalo looks for Mum" (`trials/storybook/play.html`), which the owner called perfect. Match its **quality**, not its look: every story should feel like its own book.

## Read first

1. `docs/stories/story-briefs.md`: the story and the writing rules. Its META section binds.
2. `docs/stories/story-register.md`: the styles, transitions and devices already used.
3. `story-assets/README.md`: the shared picture library and its rules.
4. [lessons.md](lessons.md): what has worked and what has failed with this owner and these tools.
5. [pictures.md](pictures.md) before making any picture; [motion.md](motion.md) and [wonder.md](wonder.md) before writing any animation.
6. `docs/stories/storybook-in-the-app.md` when the story is going into the game: who is speaking, the warm-up and where each part lives.
7. The art document, fresh each time because the owner keeps improving it: https://claude.ai/artifact/Hw1ENWq9jAJUhJ3TCd7599 (ask for the link if it will not open).

## Talking to the owner

The owner is new to web development: explain each technical term the first time. Report what was not tested (real phone, sound, Thai) in plain words.

## Always declare reuse

The owner judges whether a reused picture suits the story, so never slip one in. Whenever any picture is not newly generated for this story (from the library or another story's folder):

- **Before using it:** show it on a contact sheet beside this story's approved anchor, and list each one with its id, the story it came from, the pages it would appear on, and any change (flip, resize, recolour). Ask for a yes or no on each; a no means generate a new one.
- **In every delivery** (first page and whole book): repeat the list of reused pictures, or say that everything is new.

A swap or a new reuse made later, to fix something, needs declaring too.

## Stages

Asked only for a transition or animation demo? These stages do not apply: see the top of [wonder.md](wonder.md), and `docs/guides/making-demos.md` for where every file is.

Each stage ends with the owner's yes before the next starts. Small, visible steps are what worked.

1. **Ask.** Which story (or propose one from the register), and anything the brief leaves open: page count, sound, anything special. Ask which phone and app it will be read in.
2. **Design.** Propose, in a short table: the look as feature codes (`W -W6 TK2`), a palette, the signature transition, how pages and characters arrive, and one device that belongs to this story's plot. Run `python3 story-assets/assets.py find <family>` and say which library pictures could be reused. Include a short storyboard of the opening and ending. Check each against the register: the look differs from every story sharing its family (W, M, P, N, T) in at least the sub-style, palette and composition; the signature transition and arrival are new. Say what you are borrowing and from where, and open the reference pictures before claiming a likeness.
3. **Words.** First agree the [before ordering list](../../../docs/stories/watercolour-ink-guide.md#before-ordering) (people, places, objects, clues, moving things, time of day on each page); it applies to every look. Page by page: romanised Thai (SPELLING in `game/words.js`), Thai script, English, who says it (one speaker a line; the narrator is blank), and what the picture shows. Write to [the level](#language-for-the-level) from the first draft, never simplify afterwards, and send the warm-up words and the level check with the lines. Check each speaker’s gender and particles. Flag every line as unchecked until a Thai speaker has read it.
4. **Anchors.** Generate only the main characters (each needs a clear face, for the portrait beside its lines) and then, with them attached, one full scene, with the models in [pictures.md](pictures.md#which-model). Offer two options if the style is unproven. Once approved, do not restyle it.
5. **Cost.** Order through the Batch API ([pictures.md](pictures.md#order-through-the-batch-api-the-default)) and quote batch prices. List every picture. **Search the library first** (`assets.py find <family> <word> --sheet …`), compare candidates side by side with the approved anchor, and never cross families. Mark reused and new, and give a price for the new ones before generating. **Ask before spending:** every paid request needs the owner’s yes first, retries included ([pictures.md](pictures.md#when-a-picture-underwhelms)). Quote about a quarter extra for retries so one yes can cover them.
6. **One page.** Build page 1 with its arrival, idle movement and signature transition, to the standard in wonder.md. Publish it. Tune until the owner is happy: this is the standard for the rest.
7. **The book.** Generate the rest, check each on a contact sheet, build all pages and transitions.
8. **Check.** Screenshot every page, line and the middle of every transition, at 844×390 **and** at the reader’s own screen shape (inside the Claude iPhone app, 734×315), and with an upright phone, and the last page with the card that ends the story (see The ending). Look at them all.
9. **Deliver.** A private artifact, the cost, what to judge, what is untested.
10. **Record.** Add new reusable pictures to the library (`assets.py add`), note reuses (`assets.py used`), run `assets.py check`. Update `docs/stories/story-register.md`, add to lessons.md whatever surprised you, run `python3 tools/export-skill.py` (it remakes the readable copy of this skill in `docs/`), commit and push.

If stories ever change what the game itself teaches, update `docs/learning/grammar-checklist.md` (see CLAUDE.md).

## A standalone tale first

The owner iterates a tale as its own one-file artifact, not inside the game, because it is much faster to rebuild (`trials/storybook/4C1/` is the latest example). It goes into the game once they are happy. Say “created” or “updated the artifact”, never “published”, and leave the live game alone.

## Putting a story into the game

Only when the owner asks. Read [storybook-in-the-app.md](../../../docs/stories/storybook-in-the-app.md) first, and work through its [import checklist](../../../docs/stories/storybook-in-the-app.md#importing-a-standalone-tale-the-checklist), adding to it whatever surprises you. **Cut-outs go in on sheets, never one file each** (`tools/story-sheets.py`, [how](../../../docs/stories/storybook-in-the-app.md#pictures-go-in-on-sheets)): an artifact holds 512 files at most. Keep the source pictures one to a file in the story’s own folder, and have the player load and draw them with `tlPictures` and `tlDraw`.

## Language for the level

The owner’s rule for every new story (2 January 2027): dialogue **and** narration fit the intended reader from the first draft.

1. **Fix the level first** (1 to 5, the speaking levels in `src/05b-levels.js`; the brief gives each story one), before writing a line.
2. **Keep new words few.** Pick 5 to 10 words the reader at that level is likely not to know. These are the warm-up. Every other word should be an everyday one that the level can be expected to know. A rare or specialist word that doesn’t fit the warm-up is replaced, or the plot is told without it. Check doubtful words against the lists in `docs/learning/word-frequency.md`.
3. **Teach them before the story opens**, in the warm-up ([how it works](../../../docs/stories/storybook-in-the-app.md#the-warm-up)), in a standalone trial too. It must not give the story away.
4. **Keep lines short.** At most 5, 6, 7, 9 and 14 words a line for levels 1 to 5 (`GETS.words` in `src/05b-levels.js`). Split a longer thought into two lines.
5. **Keep sentences and grammar simple for the level.** One idea a line, patterns used again and again, narration as plain as speech. No document yet says which grammar each level can manage, so name any clause inside a clause, unfamiliar connector or literary phrasing for the owner to judge.
6. **Report the check** with the draft: the warm-up words, the longest line against the limit, and anything left above the level, with why.

## The ending

Every story ends the same way in the app: a card comes up on the last page with **The End in Thai** (จบแล้ว, `Jòb láew`), the English, and a **Back to Tales** button that closes the book onto the Tales tab. The player does this by itself, so a new story gets it without any code. It comes up a couple of seconds after the last line has appeared, or at once if the reader taps or swipes to go on.

When planning and building a story:

- **Write no “The End” page and no ending line.** The last page is the story’s last moment. Don’t paint the words into a picture.
- **Leave the right-hand side of the last page calm.** The card sits there, near the top. Keep faces, words and the thing the reader should look at out of it, and keep the last page’s words on the left.
- **Let the last page settle.** Its words and action should arrive in the first few seconds, so the card doesn’t come up over something still happening.
- **Same words in every story**, unless the owner asks for others. A book can set its own with `end:{th,rom,en}` in `data/tales.js`.
- **Check it** by screenshot at 844×390, on a laptop and on an upright phone, a few seconds after the last page settles. Do this for a trial page too: outside the app there is no player to add the card, so show it in the trial the same way.

## Code to start from (`trials/storybook/`)

| File | Does |
|---|---|
| `gem.py` | one Gemini picture; logs model, tokens and result to `api-usage.csv`. Prefix output names with the story id (`2A2-elephant`) |
| `gen.py`, `cheap.py`, `prompts/` | the 1A2 requests, as worked examples |
| `cut.py`, `cut_page1.py` | cut the magenta away, make outlines and painting order |
| `play.js`, `play.html`, `story.js` | the player |
| `transitions/fx.js` | light, paint, water, particle and camera tools for transitions |
| `transitions/index.html` | six worked transitions the owner called stunningly beautiful |
| `transitions/shots.js` | contact sheets at chosen moments, errors and draw time |

`play.js` is written around 1A2. **Before the second story**, split it into a shared player (painting, drawing, words, taps, rotation) and a per-story file (pages, positions, transitions), and check 1A2 still looks the same. Put each new story in its own folder.

## Not yet tested

The cheap models on styles other than watercolour, and walking frames made by editing. Say so when a story depends on one of them.
