# How to add to Yak Rian

The game used to be called Naa Dee. Saved progress still sits under `naa-dee-v1`, and recordings on a device under `bai-nai-voices`, from a later working name. Players never see either, and neither may ever be renamed: people would lose what they have saved. In the story, Naa Dee is the name of the farm.

Read this before writing anything. The player is an adult in Bangkok whose spoken Thai is quite good, whose vocabulary is limited, and who barely reads Thai script. A few friends, some of them beginners, play too. They use an iPhone and a laptop trackpad.

## Where things go

| Folder | What | Becomes |
|---|---|---|
| `src/NN-name.js` | Behaviour. All pieces share one scope and are joined in number order. New activities use 20 to 89. | `game/app.js` |
| `css/NN-name.css` | Styling, one file per activity | `game/style.css` |
| `data/name.js` | Content for extra activities: `MORE.name=…`. No behaviour | `game/more.js`, fetched after the home screen is up |
| `art/thumbs/t-place-look.webp` | The small pictures of places (`art/thumbs.py` makes them). Most are packed a few to a file by `tools/thumb-packs.js`, to keep the game under 512 files. Show one with `thumbOf(id)` | `game/art/th-*.js` and `game/art/t-*.webp` |
| `game/words.js`, `game/common.js`, `game/trip.js` and other files in `game/` | Content needed from the start | loaded as they are |

Run `./build.sh` after every change. Never edit `game/app.js`, `game/style.css` or `game/more.js` by hand. **Do not commit these three built files from a branch**; the main session rebuilds them when it combines work.

## The version number

The foot of the Menu, and every fault report from Something’s wrong, shows a version such as `2027-01-02 · a262`. Nobody edits it: `build.sh` writes it into `game/app.js` each time it runs.

- The four characters come from the code and words the game loads, so any change to those gives a new one. The date (Bangkok) moves only when they do.
- It changes only when `build.sh` is run. After editing a file in `game/` by hand, run it too.
- Changing pictures or sounds alone doesn’t change it.
- If two branches clash on the `BUILT` line in `game/app.js`, take either and run `build.sh`.

## An activity

`src/06a-features.js` explains `feature({...})`. `src/06b-drill.js` is a ready-made run of tap-the-answer questions: use it unless you have a good reason not to. `src/20-progress-check.js` is a complete small example. Useful helpers: `esc()` (escape all text), `sheet(name,title,html)`, `spk(thai,big)` (speaker button), `say(thai)`, `tapLine({th,rom,en})` (a romanised line whose words can be tapped), `hy(word)`, `BY[id]`/`word(id)`, `known(id)`, `knows(symbol)`, `readable(word)`, `shuffle`, `others(pool,f,right,n)` (wrong answers), `placeAt(id)`, `PLACES`, `PEOPLE`, `FACE(personId)` (portrait), `keep(key)`/`setKeep(key,obj)` (your own saved facts), `unsure({th,rom,en})` (the "Not checked yet" mark), `gets(name)` (what this speaking level gets, from the table in `src/05b-levels.js`: never check the level itself), `me()` (how the player speaks), `asShe(th,rom)` (turns a phǒm/khráb line into the chǎn/khâ version: use it for every line the player would say, when `S.set.me==='f'`).

Rules:
- **The game holds 512 files at most** (the limit of an artifact). A story’s pictures go in on sheets, not one file each: see [`storybook-in-the-app.md`](docs/stories/storybook-in-the-app.md#pictures-go-in-on-sheets).
- Saved progress only grows. Never rename or delete saved keys. The one exception is a player who chooses Delete my data. A new key must begin with `naa-dee-`, so that it goes too.
- Ask the AI only through `sample`, never another way: `src/01a-services.js` makes sure the player has agreed first. Put `flagBtn(what, text)` beside anything it wrote, so that it can be reported.
- If something new is saved, sent or recorded, change the privacy policy (`src/74b-privacy.js`) and `docs/app-store/store-privacy-answers.md` in the same commit. If it's sent to the AI, add one to `AI_TERMS` in `src/74-safety.js` too.
- Words that name Claude, the browser or this page need words for the app version as well: `wd('here','in the app')`. `node tests/safety.js app menu` finds the ones you missed.
- **A word you can tap is at least 48px tall on a touch screen**, wrapped lines included. This is the owner’s standing rule for everything new. Show lines with `tapLine()`, which already does it (so does a story chapter’s `.rwords`). Any other kind of tappable word needs 48px of its own under `@media (pointer:coarse)`, with its lines at least 48px apart, and a line in `tests/tapheight.js`, which only checks the kinds listed in it. Words painted into the two tales are the exception for now: see `docs/to-do.md`.
- Every screen works at 390 and 1100 px wide, light and dark, by tap and by keyboard, and with no sound (show the line if `silent()`).
- Show Thai script only where reading is the point. Romanised Thai is the default.
- Where new Thai is shown after an answer or in a list, add `unsure(line)` beside it.
- Colours come from the existing CSS variables (`--paper`, `--board`, `--cloth`…) and classes (`card`, `opts`, `rows`, `ex`, `note`, `hint`, `lead`, `ask`, `go`, `soft wide`, `link`). No new fonts, no emoji, no gradients.
- Reward effort lightly: the drill does this for you. No streaks, timers, lives or lost points.

## Words on screen

Plain British English, short sentences, second person, sentence case, curly apostrophes (’). Say what to do. No linguistics terms ("classifier", "particle", "phoneme"); say "counting word", "small word", "sound". No exclamation marks. Don't mention features, tests or code.

## Writing Thai

- Everyday spoken Bangkok Thai that a real person would say in that situation. Not textbook, not translated English. If you aren't confident that a line is natural and correct, choose a simpler line you are sure of. Fewer good lines beat many doubtful ones.
- The player's own lines are written with ผม and ครับ. Other people use the particles that suit them.
- Romanisation follows `SPELLING` in `game/words.js` exactly. The same Thai word is always spelt the same way: search `game/*.js` for how it's already written before inventing a spelling. Spaces separate words; hyphens join syllables of one word. Vowels carry their tone mark: à low, â falling, á high, ǎ rising, nothing for mid. Work out each tone from the Thai spelling (class, live or dead ending, tone mark), then check it again.
- `node tests/rom.js` and `node tests/gl.js` check the game's lines for mixed spellings and words with no meaning. Every word in a line that can be tapped needs a meaning, either in the word lists or in `game/gloss.js` (row: `romanised|Thai|meaning`). Put new rows in the gloss file named in your task, not in `gloss.js`.
- List anything you are less than sure of in your final report, with the reason.
- Nothing about real private people. No brand names beyond those already used, no politics or monarchy, nothing sexual, no alcohol drills.

## Tests

Write `tests/<name>.js` with `tests/lib.js`, covering phone and laptop: opening, right and wrong answers, finishing, what is saved, and that the page doesn't scroll sideways. Prove it can fail: break the feature on purpose once and see the test go red. Look at your own screenshots and fix what looks wrong. Several agents share this machine, so run only your own test plus `content.js`, `rom.js` and `gl.js`, not the whole suite, and never leave processes running.

Two things keep tests quick and steady. A test that plays through many turns names `QUICK_TAPS` (`tests/pages.js`), which turns off the 0.3 s pause after each turn; leave it on in a test about double taps. A test that imitates a graphics chip passes `{one:true}` to `run` (`tests/lib.js`), which closes each page before the next opens, because pages left drawing can stop the next one loading in time.

## Finishing

If the change adds, removes or alters anything that teaches or practises grammar (a Grammar Quest, a sentence pattern, a small-word question, a lesson or a side quest), check `docs/learning/grammar-checklist.md` and update it in the same commit: the marks, where each point is taught, the “Planned” column, the totals and the date. Follow the rules at the top of that file. If nothing in it needs to change, say so in your report.

Commit on your branch with a clear message ending with the two attribution lines in `.gitmessage`. Don't push, don't touch other branches, don't publish anything. Report briefly: files changed, how it works, test results, doubts about the Thai.

## Side stories

A story in `STORIES` with `side:1` never becomes the main story by itself: it starts from its own card or the Menu, and leaving it puts the main story back as it was. `src/51-family.js` fills in the holes in its text: `{N}` (the partner’s name), `{he}`, `{him}`, `{his}` and `{gender}`. Keep names out of the Thai lines, so a Thai speaker can check every one of them.
