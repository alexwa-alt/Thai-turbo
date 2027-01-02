# What’s in `docs/`

An index of the project’s plans and notes. All paths start at the top of the repository.

## Top level

| File | What it is |
|---|---|
| [`docs/README.md`](README.md) | This index |
| [`docs/to-do.md`](to-do.md) | Ideas and promises that aren’t built yet. It stays here, at the top level |

**Making a new storybook?** The instructions Claude follows are the [`new-storybook` skill](../.claude/skills/new-storybook/SKILL.md). It stays in `.claude/skills/`, outside `docs/`, because Claude only finds skills automatically there. There is also a [one-page copy for reading](stories/new-storybook-skill.md).

## `docs/learning/`: what the game teaches

| File | What it is |
|---|---|
| [`grammar-checklist.md`](learning/grammar-checklist.md) | Every topic in *Thai Reference Grammar*, and whether and where the game teaches it. Update it in the same commit as any change to the grammar taught. `node tools/grammar-page.js` makes a clickable page from it |
| [`recurrence-report.md`](learning/recurrence-report.md) | Words taught in one conversation that hardly come back in later ones, as a level 1 player meets them. Made by a script: don’t edit it by hand. To remake it: `./build.sh && OUT=docs/learning/recurrence-report.md node tools/recurrence.js` |
| [`word-frequency.md`](learning/word-frequency.md) | Where to find how common Thai words are, and the rank of every word the conversations teach |
| [`word-plan.md`](learning/word-plan.md) | For each conversation, in play order: the words it teaches and the older everyday words to bring back, so that each is needed in three conversations. Edited by hand as lessons are rewritten; `tests/recur.js` checks the finished ones |
| [`grammar-quests-research.md`](learning/grammar-quests-research.md) | Research, stories and first-draft Thai for Grammar Quests 10 to 22. The quests themselves are in `data/grammar-quests5.js` and `data/grammar-quests6-*.js` |
| [`new-lessons-plan.md`](learning/new-lessons-plan.md) | The plan for giving every conversation the new-style lesson, in batches. Batches 4 to 7 are still to do |
| [`new-lessons-research.md`](learning/new-lessons-research.md) | The research, the comparison with other apps and the design behind the new-style lessons |

## `docs/features/`: plans for things not built yet

| File | What it is |
|---|---|
| [`pet-cat-or-dog.md`](features/pet-cat-or-dog.md) | Draft Thai and open questions for a pet in your condo |

## `docs/stories/`: the read-aloud storybooks on the Tales tab

| File | What it is |
|---|---|
| [`story-briefs.md`](stories/story-briefs.md) | The plot, cast, level and look of each chosen story, and the writing rules |
| [`story-register.md`](stories/story-register.md) | What each finished story used, so the next one can be different |
| [`tales-art-costs.md`](stories/tales-art-costs.md) | Tests of cheaper ways to make story pictures, and the recipe now in use |
| [`story-style-guide.md`](stories/story-style-guide.md) | Art styles and their short codes, for making pictures with Gemini (Google’s AI) |
| [`paper-theatre-guide.md`](stories/paper-theatre-guide.md) | How to work with the paper theatre template (jointed card puppets, pop-up book), from building 2B2 |
| [`watercolour-ink-guide.md`](stories/watercolour-ink-guide.md) | What to put in a picture request for watercolour or ink wash tales, and what had to be redone on 4C1 |
| [`storybook-in-the-app.md`](stories/storybook-in-the-app.md) | How a story is set up inside the game: files, speakers, warm-up, and the checklist for importing a standalone tale |
| [`new-storybook-skill.md`](stories/new-storybook-skill.md) | A readable copy of the skill (saved instructions) Claude follows to make a storybook. Made by a script: don’t edit it by hand. To remake it after changing the skill: `python3 tools/export-skill.py` |
| [`read-aloud-plan.md`](stories/read-aloud-plan.md) | The early draft plan for the storybooks, with what was decided and what is still open |

## `docs/guides/`: how to do a kind of work

| File | What it is |
|---|---|
| [`making-demos.md`](guides/making-demos.md) | Where to find everything for building a trial transition, animation or look |
| [`undoing-a-bad-update.md`](guides/undoing-a-bad-update.md) | How Claude puts the live game back to the version before a bad update |

## `docs/app-store/`: for a future phone app

| File | What it is |
|---|---|
| [`store-privacy-answers.md`](app-store/store-privacy-answers.md) | Draft privacy and age-rating answers for the Apple and Google app stores. Change it whenever the game saves, sends or records something new |

## `docs/handovers/`: notes from one piece of work to the next

These are dated snapshots. Check what they say against the code before relying on them.

| File | What it is |
|---|---|
| [`handover-features.md`](handovers/handover-features.md) | Suggested features, from a comparison with Rosetta Stone. Not approved for building |
| [`handover-lesson-writing.md`](handovers/handover-lesson-writing.md) | How to write an essential, story or short-form lesson: files, fields, checks, and how several writers can work at once |
| [`handover-buffalo-story.md`](handovers/handover-buffalo-story.md) | How the first story, the little buffalo, was to be put into the game. That is now done |

## Where to put a new document

1. **Add to a document that already covers the subject** before starting a new one.
2. Otherwise, put the new file in the folder that fits:

   | If it is about | Put it in |
   |---|---|
   | What the player learns: grammar, words, coverage reports | `docs/learning/` |
   | A plan for a new feature of the game | `docs/features/` |
   | Story plots, story art, the Tales tab | `docs/stories/` |
   | How to carry out a kind of work that isn’t only about stories | `docs/guides/` |
   | App stores, packaging the phone app | `docs/app-store/` |
   | A note for whoever picks up a particular piece of work | `docs/handovers/`, named `handover-<subject>.md`, with the date written inside |

3. Ideas that aren’t built yet don’t get a new file: add them to `docs/to-do.md` (the rule is in [`CLAUDE.md`](../CLAUDE.md)).
4. If nothing fits, make a new subfolder with a short lower-case name, words joined by hyphens. Keep only this index and the to-do list at the top level.
5. **In the same commit,** add a row to this index. If you move or rename a file, also change every mention of its old path (`git grep` the file name finds them).

Working instructions for AI agents are not kept here: they are in [`CLAUDE.md`](../CLAUDE.md), [`CONTRIBUTING.md`](../CONTRIBUTING.md) and `.claude/skills/`.

This repository is public, so keep personal details and other people’s pictures out of these files.
