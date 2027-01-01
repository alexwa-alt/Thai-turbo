# Writing a new-style lesson

Written on 1 January 2027, when the first everyday essential (“Help a rider find you”) was built. Check it against the code before relying on it.

Copy the worked example: [`data/new-lessons-delivery.js`](../../data/new-lessons-delivery.js), with its pictures in [`src/61j-pictures-delivery.js`](../../src/61j-pictures-delivery.js). Every field is described at the top of [`data/loops.js`](../../data/loops.js).

## The three sorts of lesson

| | Essential | Story | Short form |
|---|---|---|---|
| For | The six on the everyday path | Conversations in the village, trip, family and café stories | Everything else |
| Order | Learn, activity, hand action, talk, last part | The same | Talk, then learn only the words that were missing |
| Activity and hand action | Yes | Yes | No |
| What starts it | The card on Today and in the Menu (`src/61i-essentials.js`) | Steps in the story | The conversation itself |
| Extra work | None, if it’s one of the six ids below | Story steps (below) | `short:1` |

All three start with “After this you can …” and why it matters, and end with “You can now …”. That comes from two fields, `can` and `why`, and a test fails without them.

## Your own files

Give your batch a one-word name, such as `taxi` or `cafe-story`. Everything new goes in files with that name, so nobody else edits them.

| File | What goes in it |
|---|---|
| `data/new-lessons-<batch>.js` | The lessons (`MORE.loops.x`), hand actions (`MORE.hands.x`), the level 1 and 2 conversations (`MORE.begin.x`, `MORE.easy.x`), and meanings for tapped words (`(MORE.gloss??=[]).push(…)`) |
| `src/61j-pictures-<batch>.js` | Pictures: `Object.assign(LOOPPIC,{…})`, and places and things for the hand action (`HDPLACE`, `HDTHING`) |
| `css/61j-<batch>.css` | Only if you need it. Try to do without |

- **Put `batch:'<batch>'` in every lesson.** The tests find your lessons by it, and run as `node loops.js <batch>`. You don’t add anything to `tests/loops.js` or `tests/run.sh`.
- **Keep the `new-lessons-` part of the name.** Data files are joined in alphabetical order, and `loops.js` starts `MORE.loops` afresh. A file called `loops-taxi.js` would come first and be wiped.
- **All of `src/` shares one set of names.** Start the names of your helpers with your batch, or wrap the file in `{ }`. The same goes for keys in `LOOPPIC`: check yours isn’t taken (`grep -n " yourkey:" src/61*.js`). Wrap the data file in `{ }` too.

**Words that come back in the housewarming** are in `data/loops4.js`: extra goes in the last part of its 17 lessons, at levels 1 and 2. A new word in one is explained there by the lesson’s `also`.

### Files that several writers need

Make small edits, on your own lines, and expect to merge them:

**`game/city.js` is made by a script.** Edit its source, `art/city_quests.js`, then run `cd art && python3 city.py`, and commit both. A test (`r_tools.js`) fails if they differ. The other files in `game/` are edited directly.

| File | When |
|---|---|
| `game/quests.js`, `game/city.js`, `game/trip.js`, `game/family.js`, `game/cafe.js` | To change a conversation’s words, goal or first line, or a story’s steps |
| `game/roles.js` | To change what the player is told about their part |
| `docs/learning/grammar-checklist.md` | If the grammar taught changes |

**A safe split is one writer for each of these files:** essentials with `city.js`, the village with `quests.js`, then the trip, the family and the café. The short-form conversations are also in `city.js` and `trip.js`, so give the ones in `trip.js` to the trip’s writer, or start them after the essentials are merged.

Nobody should commit `game/app.js`, `game/style.css`, `game/more.js` or `game/areas.js` from a branch: they’re built. Remake `docs/learning/recurrence-report.md` once, after merging (the command is in `docs/README.md`).

## Choosing the words

1. Open [`word-frequency.md`](../learning/word-frequency.md). Everyday words have a rank of 3,000 or better. Obvious compounds count too.
2. Change a rare word for a commoner one the game already teaches, if the story loses nothing. Write down every swap for the owner.
3. An everyday word has to be needed in at least three conversations: the one that teaches it and two later ones. Review cards don’t count.
4. **The words are in three places, and they must agree:** `words` in the conversation (`TALKS`), `words` in the lesson (one list each for levels 1, 2, and 3 and up), and `learn` in `MORE.begin.x`. The level 3 list should match the conversation’s own.
5. A word written as `{th, rom, en}` in a lesson has no review card. Use a real word id wherever there is one.

## An essential

The ids are fixed, in this order: `hdoor`, `taxi`, `cafe`, `food`, `super`, `condo`. Each is an existing conversation, so check that it suits the subject. The card, the list and “Next” pick up a lesson as soon as its id has one. To change a title, a line of description or the conversation used, edit its row in `ESSENTIALS`.

An essential can’t rely on anything being taught before it, apart from the essentials ahead of it. The test starts that path from no Thai at all, so small words, numbers and question words must be in `also` (meanings shown as “New here”, three at a time at most) or in a tip.

**By ear:** `ear:1` makes everything before the last part a phone call. Their words are hidden behind “Show the words”. With no sound on the device, they’re shown. In the last part you meet the person and can see what they say. Nothing else is needed, but pictures mustn’t give the answer away.

## A story lesson

Add `steps` to the story’s part, the way `p_key` does in `game/story.js`. The lesson’s four parts take the place of the old “meet the words” step:

```js
steps:[{t:'loop',id:'x',part:'words',place:'condo'},{t:'loop',id:'x',part:'join',place:'condo'},{t:'talk',id:'x'},{t:'loop',id:'x',part:'twist',place:'condo'}],
```

The farm story has the same kind of steps, in `QUESTS` in `game/quests.js`. It had no lessons when this was written, so play one of its quests all the way through before writing the rest.

- **Somebody may be part-way through.** Saved progress is a part number and a step number. Never add, remove or reorder the parts themselves. If a part’s number of steps changes, check where somebody in the middle of it lands: `tests/loop.js` has an example (“somebody further on in this part keeps their place”).
- No two neighbouring lessons may have the same activity or the same hand action.
- Keep what happens in the story. You can change the words and the Thai lines.

## A short lesson

```js
MORE.loops.gifts={batch:'short',short:1,who:'…',place:'…',can:'…',why:'…',words:[[…],[…],[…]],reply:[…]};
```

- `can`, `why`, `who`, `place` and `words` are needed. `reply` is worth having: the learner says it at the end. `how` is optional: an example for a word (`{say:L(…)}`), shown to somebody who didn’t know it. Put the older words you’re bringing back there and in the two questions.
- The first button is always “Talk to …”. “Learn the words first” is under it.
- Afterwards it offers “Learn what was missing”: each word the player hasn’t met is asked first, and taught only if they don’t know it. If nothing was missing, it goes straight to “You can now …”.
- At levels 1 and 2 the talk is the usual two-question one, so `MORE.begin` and `MORE.easy` still matter.

The mechanism is in `src/61h-short-lessons.js`, and `tests/essentials.js` plays a made-up short lesson at levels 1, 2 and 4. All 19 real ones are in `data/new-lessons-short-town.js`, `-home.js` and `-away.js`.

## Activities and hand actions

- **Activities** (`play.kind`): `say` (choose what to say), `ride` (stay on or get off), `out` (tap what can’t be right), `who` (a voice at the door). What makes `say` feel different from lesson to lesson is its rounds. If you need a new kind, put its code in your own `src/` file.
- **Hand actions** (`MORE.hands.x.kind`): `turn`, `rub`, `pull`, `place`, `pad`, `pour`, `scrape`, `stamp`, `snip`, `rail`, `steer`, `count`, `slide`. `place` takes any background you draw (`HDPLACE.yourset`), so it’s the cheapest way to get something new. A new kind also has to be taught to `tests/hands.js`, in `plan`, `drag` and `wrong`.
- The Thai must decide what’s right. If somebody could get it by looking at the picture, change the picture or the question.
- Every wrong answer needs its own result, and a hint about what to listen for.

## Writing rules that are easy to miss

- `can` finishes two sentences, “After this you can …” and “You can now …”. Start it with a small letter, end it with a full stop, and keep it true at level 1.
- `why` is one or two sentences about real life, not about the lesson.
- On Today, `data-id` means a place. Don’t put it on a new button there (the essentials card uses `data-ess`).
- At least one answer in the last part should be something the player says, so that the ending can show it back to them.
- A tip is shown once for each heading, in the whole game. Use a new heading for a new tip.
- English is plain and British, with curly apostrophes and no exclamation marks. Romanise as in the word lists.
- New Thai shows “Not checked yet” by itself. If you aren’t sure of a line, use a simpler one you are sure of, and list the doubt for the owner.

## Checks

Run these from the repository’s top folder:

```bash
./build.sh
SLOTS=2 tests/run.sh 'loops.js (words|<batch>)$' 'hands.js (tap|drag|keys)' 'content.js' 'rom.js' 'gl.js' essentials
```

| Test | What it catches |
|---|---|
| `loops.js <batch>` | Plays each of your lessons through at levels 1, 2 and 4, getting every question of the activity wrong first |
| `loops.js words` | A word needed before it’s taught, a missing picture or meaning, no `can` or `why`, a lesson with no batch |
| `hands.js tap`, `drag`, `keys` | Every hand action, by tap, by dragging and from the keyboard |
| `content.js`, `rom.js`, `gl.js` | Word ids, spellings, and tapped words with no meaning |
| `essentials.js` | The path, lessons by ear and the short form |
| `easy.js`, `first-steps.js` | The level 1 and 2 conversations |

If you change a conversation in `game/city.js`, add `r_tools`. If you change a story’s steps, add that story’s own tests, such as `story`, `trip`, `inlaws.js` or `cafe.js`. Then look at the lesson yourself at 390 and 1,100 pixels wide, in light and dark. Tests don’t see an ugly picture, or one that gives the answer away.

## Before you commit

- Check [`grammar-checklist.md`](../learning/grammar-checklist.md), and say what changed or that nothing needed to.
- Leave out the built files: `git checkout game/app.js game/style.css game/more.js game/areas.js`.
- Report word swaps, doubts about the Thai, and how long a lesson took.
