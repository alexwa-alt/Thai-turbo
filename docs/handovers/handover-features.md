# Yak Rian handover: feature recommendations

Written 31 December 2026.

## Start here

The work, in order: surface hidden features, add the easy missing ones, then replace one non-commercial sound file. These are recommendations from a comparison with Rosetta Stone's feature list. **The owner has not yet approved any of them for building.**

- **Repository:** `alexwa-alt/Thai-turbo` (public). The app is Yak Rian.
- **Base branch:** work from `main`. The GitHub default branch is an older one.
- **Read first:** `README.md` and `CONTRIBUTING.md`, including the rules on saved progress, new Thai and tests.
- **Audience:** adults in Bangkok with fair spoken Thai, limited vocabulary and little reading.
- **Moodle:** out of scope. Yak Rian will never be part of it.
- **Owner:** new to web development, so explain technical terms on first use.
- **Basis:** the code on `main` was read and the main screens screenshotted. Not every activity was played.
- **Thai quality:** `data/checked.js` lists no lines as checked by a Thai speaker. Mark new Thai with `unsure(line)`.
- **A gap to fix:** `unsure` in `src/06a-features.js` hides the "Not checked yet" mark at gentle levels, where learners are least able to spot errors.

## Already there but hard to find

The three speaking tools are the first priority: they exist, and a learner is unlikely to come across them.

| Feature | Where it is now | Recommendation | Code |
| --- | --- | --- | --- |
| Pronunciation check ("Can it hear your Thai?", three words) | Menu, Sound and voices | Add an entry under Learn, Speak | `src/71-check-heard.js`, `soundCheck` in `src/15-menu-and-shop.js` |
| Tone line (draws the pitch of your voice) | Inside Hearing tones and the pronunciation check | Give it a "See your tones" button under Speak | `pmOpen` in `src/23b-pitch.js` |
| Record and replay yourself | A small row in a few activities | Offer it wherever the learner is asked to say a line | `hearMine(line)` in `src/61c-hear-yourself.js` |
| Your own situation | Learn, Speak | Also offer it on the Today page | `src/55-own-situation.js` |
| Teacher report and tutor list | Low on My Thai | Mention the report after a few chats | `src/56-teacher-report.js`, `minePage` in `src/07b-learn.js` |

The Learn page's four doors are defined in `DOORS` in `src/07b-learn.js`.

## Easiest features to add

Start with the phrasebook. All four reuse parts the app already has; the ratings are judgements from reading the code, not tested estimates.

1. **Phrasebook.** Put content in a new `data/` file and register a screen with `feature({...})`.
2. **Topic browser.** Reuse the word groups in `COMMON_SETS` (`game/common.js`, `game/common2.js`), with a copy or print button.
3. **Read a story aloud.** Add the `hearMine` row to the reader in `src/29-reader.js`, without scoring.
4. **"Make this easier".** Paste a Thai message and get a simpler version. This is the largest of the four.

Follow `CONTRIBUTING.md`: screens must work on phone and laptop, and each new activity needs a test.

## Missing Rosetta Stone features not rated challenging

Two features are wholly missing and three are partly missing.

**Phrasebook (missing).** Rosetta Stone offers everyday phrases by situation. Yak Rian has only two "when you're stuck" phrases. A version could group survival phrases (taxi, clinic, food), play each one, and let the learner save lines from conversations.

**Record yourself reading a story (missing).** Rosetta Stone's Stories let learners listen, read, then record and be scored. Yak Rian has "Stories to read" with audio, but no recording there. Record and replay is enough; scoring would be challenging.

**Browse words by topic (partly).** Rosetta Stone has 500+ themed flashcard sets with picture and sound. Yak Rian groups words into topics and reviews them on a schedule, but its Word book offers search only.

**Adapted text and other material makers (partly).** Rosetta Stone's Sapphire Studio makes reading guides, simplified texts, vocabulary lists, flashcards, matching games and email drafts. "Your own situation" covers practice conversations only. "Make this easier" would fill the most useful gap. It sends the pasted text to Claude, so warn learners not to paste private messages.

**Learning with no English (partly).** Rosetta Stone teaches through pictures and audio without translation. Yak Rian has picture find-it games, but explains in English. This was rated as not suiting the app, so build nothing.

## Replacing the non-commercial audio file

**Recommendation: replace it with a better synthetic (computer-generated) voice, chosen by a Thai speaker's ear.** The file is `game/snd/lesson-1.mp3`. Its Thai voice is from Meta's Massively Multilingual Speech, licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), which bars commercial use. Its tones are often wrong.

| Option | For | Against |
| --- | --- | --- |
| Cloud voice from Google or Microsoft (recommended) | No real person's voice to publish; lesson 1 needs only about a dozen Thai lines | Paid, needs an API key, commercial terms unchecked |
| Record a Thai speaker | Natural tones, no licence limit once they agree in writing | Puts a real person's voice in a public repository |
| Device's built-in Thai voice (already in the app) | Free, no file to host | Speaks live only; quality varies; loses the locked-phone test |
| Open-source model run yourself | Free | No Thai model found yet whose licence and tones are confirmed |
| Delete the file | Quickest; lessons still speak with the live voice | Loses the locked-phone test |

**Candidate cloud voices**, seen in search results only and not heard: [Google's Thai voices](https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types) include newer "Chirp3-HD" ones, and [Microsoft's](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support) include Premwadee and Niwat. Check each provider's terms for commercial use before publishing any audio.

**How to try it**

1. Generate three or four lines from each provider and let a Thai speaker pick, judging tones above all.
2. An API key is a private password that lets code use a service. Request it through a secure form, never in chat, and never commit it to the repository.
3. Generate each lesson line once, then follow the steps below.

Keep the app's "computer voice" notice for a synthetic voice. The tool treats supplied files like recordings, so it won't add the spoken notice itself.

**If recording a person, decide first with the owner:** `tests/voices.js` and the README keep recordings of people out of the public code. A recording named `lesson-1.mp3` would pass the test but break that promise. Get the speaker's written consent to public release, or host the file privately.

**Steps to make the lesson file**

1. Run `python3 tools/lesson-audio.py list 1` to get the lines and file names.
2. Record or generate the Thai lines, and ideally the English ones, in one folder.
3. Run `python3 tools/lesson-audio.py make 1 --lines FOLDER`, adding `--english-model FOLDER` if the English isn't recorded. The tool's help lists what it needs installed.
4. In `data/lessons.js`, update the size in `MORE.lessonFile`. Remove `trial:1` only for a recording of a person.
5. Update the README's recording section. For a recording of a person, also update the tests that expect the computer-voice notice (`tests/lessons.js`, `tests/voices.js`).
6. Run `./build.sh && tests/run.sh`.

**If deleting instead:** remove the file and its `MORE.lessonFile` entry, then update `tests/lessons.js`, which expects both. The old file stays in the Git history.
