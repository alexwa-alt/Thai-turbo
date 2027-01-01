# Yak Rian

Yak Rian (อยากเรียน, “want to learn”) is a game for learning everyday Thai: visit places around Bangkok, a village, a home and the hills upcountry, talk to the people there, and review the words you meet. It replaces the earlier Thai Turbo alphabet trainer, which is [still in the history](https://github.com/alexwa-alt/Thai-turbo/tree/d5b7cacaf957512de9fe305053e1b3cff26c67b2).

## What's here

| Folder | Holds |
|---|---|
| `game/` | The live game: plain HTML, CSS and JavaScript |
| `src/`, `css/`, `data/` | The pieces that `build.sh` joins into the game: behaviour, look, and content for the extra activities |
| `scenes/` | The four area pictures (Around Bangkok, My home, Out in the village, Upcountry): what is in each, and what draws and moves it. `build.sh` joins them into `game/areas.js` |
| `trials/` | Trial versions of bigger ideas, separate from the game |
| `art/` | The scripts and word list that generate the pictures and the generated files listed below |
| `docs/` | [An index of everything here](docs/README.md). [The to-do list](docs/to-do.md): what’s agreed but not built yet. [The grammar checklist](docs/learning/grammar-checklist.md): which points of Thai grammar the game teaches so far, and where. [Making demos](docs/guides/making-demos.md): where to find everything for building a trial animation or look. [Draft answers for the app stores](docs/app-store/store-privacy-answers.md) |
| `store/` | For the App Store and Google Play: the privacy policy as a page to put on a website, and an example of the details to fill in |
| `tests/` | Automatic play-throughs on phone and laptop sizes |
| `tools/` | Short scripts for combining and checking changes, and `lesson-audio.py`, which plans the say-it-first lessons and turns recorded lines into sound files |

The game runs as a Claude artifact. Conversations and online saving need Claude, so they don't work if you open `game/index.html` elsewhere. Reviews, lessons and stories keep progress in the browser.

## What you can do in it

- **Three storylines:** a housewarming that keeps going wrong, a road trip upcountry, then a neighbour’s new café, which opens in three parts a few days apart (or straight away, if you like).
- **A side quest, whenever you like:** meeting your partner’s family over Saturday lunch. You type your partner’s name and choose a man, a woman or neither, and the story follows.
- **Nine Grammar Quests:** short stories that each teach one way of building a sentence, such as asking “where” or saying how many. They have a suggested order, and you can open any of them at any time.
- **Tales:** illustrated stories to read aloud, where any word on the page can be tapped for its meaning, with practice for each line: hear it, read how each word sounds beside English, record yourself, see which words came through, and see your tones. You first choose how you’re reading: with AI feedback (it reads a speech-to-text transcript, and can’t hear you), into an MP3 for a friend (not in the app version), just practising (with an optional warm-up that teaches a few of the story’s words without giving it away), or to a friend in the room. One story is ready, and the rest are shown as coming soon (`data/tales.js`).
- **31 places** to visit, with words to meet, people to talk to and small jobs to do.
- **Thai script, one symbol at a time:** 65 symbols, the last eleven only to recognise. Words turn into Thai in the subtitles once you know their symbols.
- **With friends, if you want:** one weekly goal between you, counted in days, and voice notes to listen to and guess.
- **Where are my gaps?** A five-minute check that finds which common words you’re missing, and decides which ones come next. Subtitles can then show only the hard ones.
- **The area pictures:** drag to look around, or tap a shop, a room or a stop to go in. Each scene in `scenes/` lists its own under `doors`, and how far you can look under `ends`. Past the end the picture gives a little, and the painting carries on as a mirror image so no bare edge shows. The small pictures on the cards are photographs of the places themselves: after changing a place, run `cd art && node thumbs.js <place> && python3 thumbs.py`
- **The time in Bangkok:** the outdoor pictures show morning, afternoon, sunset or night to match the clock there, and the page is dark at night. Buttons at the top of the Menu change the time of day, bring rain or start a festival. Rooms are lit to match, with sun through the window by day and lamps at night. Drag an area’s picture to look around it.
- **Extra practice:** 565 everyday words, words that go together, everyday against formal speech, reading drills, counting words, word families, fast speech, tones, a hands-free round, ten say-it-first lessons for a walk, signs, an eight-chapter mystery, what to call people, small words such as ná, telling a story three times, and a weekly real-life mission.

Each extra activity can be switched off in the Menu.

Before the first visit, everybody says whether they are 18 or over. Before anything goes to the AI, they are asked to agree, and nothing is sent if they don't. The Menu also has the privacy policy, a switch for the AI, a way to delete everything, and credits (`src/74-safety.js`, `src/74b-privacy.js`).

## The app version

The same code makes a second version, for the App Store and Google Play:

```bash
./build.sh app
```

It goes in `build/app/`, which git leaves out, with the privacy policy to host beside it in `build/privacy-policy.html`. **One switch tells the two apart: `APP_VERSION` in `src/01a-services.js`.** It stays false in the code, and the build turns it on in the copy. Use it like this:

- `APP_VERSION?a:b` for something that works differently, and `wd('words on claude.ai','words in the app')` for words.
- The app has no friends online, no Check the Thai page, no recordings of friends, no list of activities to turn off, no lesson recording, no Claude voice, no listening by the web view and no online saving.
- **It has no server yet.** `src/01a-services.js` says exactly what the app has to provide, under PLACEHOLDER. Until then conversations say that the AI isn't connected, and reports can only be copied.
- **Your own details:** copy `store/details.example.json` to `store/details.json` and fill it in. Git leaves that file out, because this repo is public. The build says which gaps are left.
- **On Android,** a web view has no voices of its own, so the app must pass Thai lines to the phone's voice through `YAK_APP.tts`. This hasn't been tried on a phone.

## What friends share

Two activities share something between people (`src/49-friends.js`). Everything else is private to each player. When you publish, the artifact has to declare this:

```json
{"db": {"rules": [
  {"path": "goal", "read": "view", "write": "admin"},
  {"path": "goal/{self}", "read": "view", "write": "interact"},
  {"path": "notes", "read": "view", "write": "admin"},
  {"path": "notes/{self}", "read": "view", "write": "interact"}]},
 "user": {"scopes": ["profile"]}, "microphone": {}}
```

| Saved at | What it holds | Who can change it |
|---|---|---|
| `goal/<id>` | The week, the number of days practised in it (5 at most), and the goal that person would choose. It exists only while they are in the group | That person; the owner and editors |
| `notes/<id>` | One voice note of up to 20 seconds, its one-line description, and when it was made | That person; the owner and editors |

- **Anyone who can open the game can read both.** The screen shows only the group's progress, but someone technical could look up the number of days behind it. The game says so before anyone joins.
- **Contributors and above can join and share.** Viewers, commenters and people invited from outside the organisation can't save anything. They can listen, and share their week with a message and a code instead.
- **Names are never saved,** only the account's id. Names are looked up each time.
- **A quiet week stays private on screen.** With fewer than three people there is only a rough step, never a number. If the others have practised on fewer than 3 days between them, the screen looks the same whether that was 0, 1 or 2. A code a friend sent you is a number you already know, so it is never used to work out anyone else’s. `tests/friends.js` checks every combination for groups of two to five.
- **Voice notes disappear from view after 14 days.** The recording itself is deleted the next time its owner opens the voice notes. Any editor can remove a note.

Changing `frGroup` or these rules changes what people were promised, so change the words on screen with them.

## Recordings of real people

A Thai friend can read thirty lines aloud, and Fast ears then plays them instead of the computer voice. There are two ways in:

- **In the game, for one device:** Menu, then "Add a recording". The player chooses the sound file, says that the reader has agreed, then listens to each line and keeps the good ones. The sound stays in that browser (IndexedDB, a store for bigger things) and is never sent anywhere. The full recording is deleted at the end, and a person can be deleted at any time. See `src/47b-add-recording.js`.
- **For everybody who plays:** `tools/voices.py` cuts recordings up and puts them in `game/voices/`, which is never part of the public code.

## The phrasebook

`data/phrases.js` lists the everyday situations. It holds no Thai of its own: each entry points at a line that is already in a lesson or a conversation, so correcting that line corrects the phrasebook too.

## Checking a change

You need Node.js and Playwright. This joins the pieces, then runs every test, eight at a time (put `SLOTS=4` in front for fewer on a slower computer). It ends with an error if any fail:

```bash
./build.sh && tests/run.sh
```

While you work, this is quicker. It runs only the tests your change touches, going by a record in `tests/which.json` of which lines each test uses. Run the full set before the game is updated:

```bash
./build.sh && tools/near.sh
```

GitHub runs every test by itself for each pull request, on up to ten machines at once. That takes a few minutes, much less than a full run on one computer, so use it for the full run before the game is updated. You can also push to a branch with one of these names, then look on the Actions page:

- `quick/anything` runs only what your change touches.
- `check/anything` runs every test. Do this before the live game is updated. If something fails, fix it and push again: as long as the game itself is the same, only what failed or changed is repeated.

`tools/plan.js` does the choosing. It shares the work out by how long each test takes (`tests/times.txt`).

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to add an activity or new Thai.

## Rules for changes

- One change per commit, so each can be undone alone.
- Never rename or delete anything in saved progress.
- `city.js`, `skin.css`, `scene.js`, `sprites.js`, `sprites2.js`, `sprites3.js`, `sprites4.js`, `areas.js`, `small.js` and `live-data.js` are generated. Change their sources in `art/`.
- New Thai carries a “Not checked yet” mark until a Thai speaker has checked it. The tutor’s answers come from the “Check the Thai” page under My Thai as a block of text: `python3 tools/checked.py answers.txt --apply` puts them in.

## Credits

Review timing uses [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT License; the full text is at the top of `game/fsrs.js`).

The fonts travel with the game in `game/fonts/`: Mali, Charm and Kanit by Cadson Demak, and Noto Sans Thai Looped and Noto Serif Thai by the Noto Project, all under the SIL Open Font License 1.1 (`game/fonts/OFL.txt`). `tools/fonts.py` fetches them and cuts them down to the letters the game uses. The same licences are on the Credits page, from `data/licences.js`.

The pictures are drawn by the scripts in `art/`. `days.js`, `days.py` and `riverside.js` paint the outdoor ones for each time of day. The light in the rooms (`src/65-rooms.js`) works from each room’s daytime painting and an outline of its furniture and windows: after repainting a room, run `node split.js <folder> && python3 roomcut.py <folder>`. The area pictures are painted in layers by `art/areas/`: `render.js` paints, `togame.py` packs them into the game and `posters.js` makes the still versions. A Claude artifact holds at most 512 files, so small pictures travel together in the `sprites` files (`art/bundle.py`). The reading figures in `trials/` were counted from the Thai National Corpus word list.

The fisherman who rows down the river on the home picture is painted by `rower.js`. He moves from right to left because the river does (`src/62b-fisherman.js`).

### The trial lesson recording

`game/snd/lesson-1.mp3` was made with computer voices. It is there only to find out whether a locked phone keeps playing a lesson. Its Thai tones are often wrong, so it isn’t a model to copy.

- **Thai:** the Thai voice of [Massively Multilingual Speech](https://github.com/facebookresearch/fairseq/tree/main/examples/mms) by Meta AI, under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The lines were cut to length, brought to one loudness and joined together. **That licence doesn’t allow commercial use, so this file must be replaced before the game is sold or earns money in any way.** The app version leaves it out.
- **English:** the Piper voice [“cori”](https://brycebeattie.com/files/tts/) by Bryce Beattie, made from public domain LibriVox recordings.

Both were run with [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache License 2.0). Neither voice is part of the game. To replace the file, record the lines that `python3 tools/lesson-audio.py list 1` names, then see `python3 tools/lesson-audio.py --help`. Once it’s a real voice, take `trial:1` out of `MORE.lessonFile` in `data/lessons.js`.
